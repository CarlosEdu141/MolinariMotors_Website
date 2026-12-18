// Gera lib/veiculos.json e as imagens otimizadas a partir de ../dados e ../midia.
// Uso: npm run dados
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import sharp from "sharp";

const RAIZ = path.resolve(import.meta.dirname, "..");
const FONTE = path.resolve(RAIZ, "..");
const PUB = path.join(RAIZ, "public");
const ler = (p) => JSON.parse(fs.readFileSync(path.join(FONTE, "dados", p), "utf8"));

// Correções manuais. Confirmar com o cliente (ver PENDENCIAS.md).
const PRECO = {
  "mercedes-glb200-2020-progressive": { preco: 155000 },
  "bmw-m5-2020": { preco: 550981, fipe: "dezembro de 2026" },
};

const CORES = [
  [/frozen black/i, "Preto", "#2b2d2f"],
  [/voodoo/i, "Azul", "#1f7fe0"], [/algarve/i, "Azul", "#24304d"], [/phytonic/i, "Azul", "#27406f"], [/marina bay/i, "Azul", "#2436b8"],
  [/guard/i, "Vermelho", "#d8121f"], [/cape york/i, "Verde", "#5f8a8c"],
  [/two tone/i, "Branco", "#dedcd4"], [/branco|white/i, "Branco", "#f4f5f3"],
  [/prata/i, "Prata", "#bcc2c5"], [/giz/i, "Cinza", "#b9bab5"], [/brooklyn/i, "Cinza", "#97a2a8"], [/singapore/i, "Cinza", "#85888a"],
  [/mineral/i, "Cinza", "#55585a"], [/granito/i, "Cinza", "#4d4c4b"], [/daytona/i, "Cinza", "#53575c"], [/eiger/i, "Cinza", "#4a4d50"],
  [/cinza|grey|gray/i, "Cinza", "#54575a"], [/preto|black/i, "Preto", "#14171a"],
];
const ELETRIFICADOS = /taycan|i4 |e-hybrid|30e|p400e|p550e|50e/i;

const texto = (s) => s
  .replace(/^Coro /, "Couro ").replace(/EmCouroMerino/, "em couro Merino")
  .replace(/Metalico/g, "Metálico").replace(/Pneumatica/g, "Pneumática").replace(/Eletrico/g, "Elétrico").replace(/Valvula/g, "Válvula")
  .replace(/Nivel/g, "Nível").replace(/Cameras/g, "Câmeras").replace(/Manopola Do Cambio/, "Manopla do câmbio").replace(/Dislpay/, "Display")
  .replace(/Burnmester/, "Burmester").replace(/Panorãmico/, "Panorâmico").replace(/Loghorn/, "Longhorn").replace(/Editon/, "Edition").replace(/Esterçante/i, "Esterçante")
  .replace(/^3 Tela/, "3ª tela").replace(/DIamantadas/, "Diamantadas").replace(/VIas/, "Vias").replace(/Veículo/, "Veículo")
  .replace(/\b(De|Do|Da|Dos|Das|Em|E|C\/|No|Na|Nos|Nas|Com|A)\b(?=\s)/g, (m, _g, i) => (i === 0 ? m : m.toLowerCase()))
  .trim();

const modelo = (t, marca) => t
  .replace(/\b(19|20)\d\d\b/, "").replace(/\s+/g, " ").trim()
  .replace(/^Land Rover (?=Range)/i, "")
  .replace(marca === "Mercedes-Benz" ? /^mercedes /i : new RegExp("^" + marca + " ", "i"), "")
  .replace(/xdrive ?/i, (m) => "xDrive" + (m.endsWith(" ") ? " " : "")).replace(/\bs-?drive ?/i, "sDrive ")
  .replace(/M SPORT/, "M Sport").replace(/(\d)I\b/g, "$1i").replace(/GLB200/, "GLB 200");

const bruto = ler("veiculos.json").filter((v) => v.noEstoque);
const pend = [];
const lista = [];

for (const v of bruto) {
  const dir = path.join(PUB, "carros", v.slug);
  fs.mkdirSync(dir, { recursive: true });
  const origem = v.imagens.map((i) => path.join(FONTE, i.arquivo));
  const pasta = path.join(FONTE, "midia/veiculos", v.slug);
  const hero = fs.readdirSync(pasta).find((f) => f.startsWith("hero-desktop"));
  let capa = origem[0];
  if (hero) {
    const m = await sharp(path.join(pasta, hero)).metadata();
    if (m.width / m.height > 1.2) capa = path.join(pasta, hero);
  }
  const grava = async (de, nome, w) => {
    const para = path.join(dir, nome);
    if (!fs.existsSync(para)) await sharp(de).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: nome.startsWith("z") ? 72 : 76 }).toFile(para);
  };
  await grava(capa, "capa.webp", 2400);
  await Promise.all(origem.map((o, i) => grava(o, String(i + 1).padStart(2, "0") + ".webp", 1600)));
  // Versão grande, usada só no zoom
  const hd = (o, i) => { const h = path.join(FONTE, "midia/veiculos-hd", v.slug, String(i + 1).padStart(2, "0") + ".jpg"); return fs.existsSync(h) ? h : o; };
  await Promise.all(origem.map((o, i) => grava(hd(o, i), "z" + String(i + 1).padStart(2, "0") + ".webp", 2600)));

  const fixo = PRECO[v.slug];
  const preco = fixo?.preco ?? v.precoPagina ?? v.preco;
  if (fixo?.fipe) pend.push(`- **${v.titulo}**: sem preço no site. Usada a FIPE (R$ ${preco.toLocaleString("pt-BR")}, ${fixo.fipe}).`);
  else if (fixo) pend.push(`- **${v.titulo}**: preço digitado errado no site ("${v.precoExibido}"). Usado R$ ${preco.toLocaleString("pt-BR")}.`);
  else if (v.preco && v.precoPagina && v.preco !== v.precoPagina)
    pend.push(`- **${v.titulo}**: listagem diz R$ ${v.preco.toLocaleString("pt-BR")}, página diz R$ ${v.precoPagina.toLocaleString("pt-BR")}. Usado o da página.`);
  if (v.km === null) pend.push(`- **${v.titulo}**: sem quilometragem.`);
  const anoSlug = v.slug.match(/-(20\d\d)/)?.[1];
  if (anoSlug && +anoSlug !== v.ano) pend.push(`- **${v.titulo}** (${v.slug}): o endereço da página diz ${anoSlug}, o título diz ${v.ano}. Usado o do título.`);

  const cor = texto(v.specs.Cor ?? "");
  const [, familia, hex] = CORES.find(([r]) => r.test(cor)) ?? [null, "Outra", "#8a949a"];
  const interior = texto((v.specs.Interior ?? "").replace(/^Interior (Em )?/i, ""));
  lista.push({
    slug: v.slug, marca: v.marca, modelo: modelo(v.titulo, v.marca), ano: v.ano, preco, fipe: fixo?.fipe ?? null, km: v.km,
    cor, corFamilia: familia, corHex: hex, interior: interior[0]?.toUpperCase() + interior.slice(1),
    eletrificado: ELETRIFICADOS.test(v.titulo + " "),
    opcionais: v.opcionais.filter((o) => !/^Interior Em Couro Gelo$/i.test(o)).map(texto), fotos: origem.length,
  });
}
fs.writeFileSync(path.join(RAIZ, "lib/veiculos.json"), JSON.stringify(lista, null, 1));
pend.push("- **Ford Shelby Cobra 1967**: pelo preço e pela mecânica descrita, parece réplica. Se for, o anúncio precisa dizer isso.");
fs.writeFileSync(path.join(FONTE, "PENDENCIAS.md"), `# Confirmar com o cliente\n\n${pend.join("\n")}\n`);

// Logo: a versão original tem texto branco; gera outra com texto escuro para fundo claro.
const site = path.join(FONTE, "midia/site");
fs.mkdirSync(path.join(PUB, "marca"), { recursive: true });
const { data, info } = await sharp(path.join(site, "1.png")).ensureAlpha().trim().resize({ width: 640 }).raw().toBuffer({ resolveWithObject: true });
await sharp(data, { raw: info }).webp({ lossless: true }).toFile(path.join(PUB, "marca/logo-claro.webp"));
for (let i = 0; i < data.length; i += 4) {
  const [r, , b] = [data[i], data[i + 1], data[i + 2]];
  if (b - r < 60) { data[i] = 11; data[i + 1] = 27; data[i + 2] = 38; }
}
await sharp(data, { raw: info }).webp({ lossless: true }).toFile(path.join(PUB, "marca/logo-escuro.webp"));
console.log("logo", info.width, info.height);
await sharp(path.join(site, "0.png")).trim().resize(256, 256, { fit: "contain", background: "#0000" }).png().toFile(path.join(RAIZ, "app/icon.png"));
await sharp(path.join(site, "WhatsApp_Image_2026-04-28_at_12.20.53_2.jpg")).rotate().resize(1600).webp({ quality: 76 }).toFile(path.join(PUB, "marca/loja.webp"));

const mp4 = path.join(PUB, "marca/loja.mp4");
const origemVideo = path.join(site, fs.readdirSync(site).find((f) => f.endsWith(".mp4")));
if (!fs.existsSync(mp4)) {
  try { execFileSync("ffmpeg", ["-v", "error", "-i", origemVideo, "-an", "-vf", "scale=1280:-2", "-crf", "28", "-preset", "slow", "-movflags", "+faststart", mp4]); }
  catch { fs.copyFileSync(origemVideo, mp4); }
}
await sharp(path.join(site, fs.readdirSync(site).find((f) => f.includes("thumbnail")))).resize(1280).webp({ quality: 74 }).toFile(path.join(PUB, "marca/loja-poster.webp"));

// Miniaturas do YouTube
fs.mkdirSync(path.join(PUB, "videos"), { recursive: true });
for (const { id } of ler("empresa.json").videosYoutube) {
  const para = path.join(PUB, "videos", id + ".webp");
  if (fs.existsSync(para)) continue;
  let r = await fetch(`https://i.ytimg.com/vi/${id}/maxresdefault.jpg`);
  if (!r.ok) r = await fetch(`https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
  await sharp(Buffer.from(await r.arrayBuffer())).resize(960, 540, { fit: "cover" }).webp({ quality: 76 }).toFile(para);
}
fs.copyFileSync(path.join(FONTE, "dados/empresa.json"), path.join(RAIZ, "lib/empresa.json"));
