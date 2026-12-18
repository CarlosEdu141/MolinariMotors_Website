// Fotos da página Sobre. A foto do dono vem de ../midia/sobre (qualquer nome, jpg/png/webp).
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const RAIZ = path.resolve(import.meta.dirname, "..");
const MIDIA = path.resolve(RAIZ, "../midia");
const PUB = path.join(RAIZ, "public/sobre");
fs.mkdirSync(PUB, { recursive: true });

const loja = {
  roda: "WhatsApp_Image_2026-04-28_at_12.20.53_2.jpg",
  boxster: "17-IMG_3088.jpg",
  taycan: "18-IMG_1474.jpg",
  m3: "b384f4a2-633d-4b9d-b1ee-b6b67c62125e.jpg",
  frente: "15-IMG_1479.jpg",
  grade: "8207ba8b-91e5-4228-98ca-7d07f80078e3.jpg",
};
const fotos = {};
// Topo da página: um quadro do vídeo da loja
const video = path.join(MIDIA, "site", fs.readdirSync(path.join(MIDIA, "site")).find((f) => f.endsWith(".mp4")));
const quadro = path.join(PUB, "quadro.jpg");
(await import("node:child_process")).execFileSync("ffmpeg", ["-v", "error", "-y", "-ss", "1", "-i", video, "-frames:v", "1", "-q:v", "2", quadro]);
const q = await sharp(quadro).webp({ quality: 78 }).toFile(path.join(PUB, "fachada.webp"));
fs.rmSync(quadro);
fotos.fachada = { src: "/sobre/fachada.webp", w: q.width, h: q.height };
for (const [nome, f] of Object.entries(loja)) {
  const info = await sharp(path.join(MIDIA, "site", f)).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 76 }).toFile(path.join(PUB, nome + ".webp"));
  fotos[nome] = { src: `/sobre/${nome}.webp`, w: info.width, h: info.height };
}
// Topo da página de contato: o salão da loja (foto da página Sobre do site antigo)
{
  const info = await sharp(path.join(MIDIA, "site", "escritorio.jpg")).rotate().resize({ width: 2400, withoutEnlargement: true }).webp({ quality: 74 }).toFile(path.join(PUB, "salao.webp"));
  fotos.contato = { src: "/sobre/salao.webp", w: info.width, h: info.height };
}
const dono = fs.readdirSync(path.join(MIDIA, "sobre")).find((f) => /\.(jpe?g|png|webp|heic)$/i.test(f));
if (dono) {
  const info = await sharp(path.join(MIDIA, "sobre", dono)).rotate().resize({ width: 1400, withoutEnlargement: true }).webp({ quality: 80 }).toFile(path.join(PUB, "dono.webp"));
  fotos.dono = { src: "/sobre/dono.webp", w: info.width, h: info.height };
}
fs.writeFileSync(path.join(RAIZ, "lib/sobre.json"), JSON.stringify(fotos, null, 1));
console.log("sobre:", Object.keys(fotos).join(", "), dono ? `(dono: ${dono})` : "(sem foto do dono)");
