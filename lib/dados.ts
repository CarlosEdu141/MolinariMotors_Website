import lista from "./veiculos.json";
import empresaJson from "./empresa.json";

export type Veiculo = {
  slug: string; marca: string; modelo: string; ano: number; preco: number; fipe: string | null; km: number | null;
  cor: string; corFamilia: string; corHex: string; interior: string; eletrificado: boolean; opcionais: string[]; fotos: number;
};

export const veiculos = lista as Veiculo[];
export const empresa = empresaJson;

export const nome = (v: Veiculo) => `${v.marca} ${v.modelo}`;
export const capa = (v: Veiculo) => `/carros/${v.slug}/capa.webp`;
export const foto = (v: Veiculo, n: number) => `/carros/${v.slug}/${String(n).padStart(2, "0")}.webp`;
export const reais = (n: number) => "R$ " + n.toLocaleString("pt-BR");
export const km = (n: number | null) => (n === null ? "Consulte" : n.toLocaleString("pt-BR") + " km");

export const marcas = Object.entries(
  veiculos.reduce<Record<string, number>>((a, v) => ((a[v.marca] = (a[v.marca] ?? 0) + 1), a), {}),
).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));

export const cores = [...new Set(veiculos.map((v) => v.corFamilia))];
/** Nome da pintura para agrupar carros da mesma cor (sem o detalhe entre parênteses; grafias iguais unificadas). */
export const pintura = (v: Veiculo) => v.cor.replace(/ \(.*/, "").replace(/Crystal/i, "Cristal");
/** Tom que representa cada família de cor (filtros e faixas de pintura). */
export const corFamilia: Record<string, string> = { Azul: "#1f7fe0", Branco: "#f4f5f3", Cinza: "#7a7f83", Prata: "#c3c9cc", Preto: "#14171a", Verde: "#5f8a8c", Vermelho: "#d8121f" };

export const whats = (texto: string) => `${empresa.whatsapp}?text=${encodeURIComponent(texto)}`;
export const textoCarro = (v: Veiculo) =>
  (`Olá! Vim pelo site e tenho interesse neste veículo:\n\n${nome(v)} ${v.ano}\n${v.fipe ? "Referência FIPE" : "Preço"}: ${reais(v.preco)}\nQuilometragem: ${km(v.km)}`);
export const whatsCarro = (v: Veiculo) => whats(textoCarro(v));

export type Selo = "Baixa km" | "Híbrido/Elétrico" | "Blindado" | "Edição limitada";
/** Selos tirados dos dados do anúncio. Nada é inventado: cada um vem da km ou dos opcionais. */
export const selos = (v: Veiculo): Selo[] => {
  const o = v.opcionais.join(" ");
  const s: Selo[] = [];
  if (/apenas \d+ unidades/i.test(o)) s.push("Edição limitada");
  if (v.km !== null && v.km < 15000) s.push("Baixa km");
  if (v.eletrificado) s.push("Híbrido/Elétrico");
  if (/blindagem/i.test(o)) s.push("Blindado");
  return s;
};
