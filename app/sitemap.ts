import type { MetadataRoute } from "next";
import { veiculos } from "@/lib/dados";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = "https://molinarimotors.com.br";
  return ["", "/estoque", "/videos", "/sobre", "/contato", ...veiculos.map((v) => `/carro/${v.slug}`)].map((p) => ({ url: u + p }));
}
