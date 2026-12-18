import type { MetadataRoute } from "next";
import { veiculos } from "@/lib/dados";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = "https://molinarimotors.com.br";
  return ["", "/estoque", "/videos", "/sobre", "/contato", ...veiculos.map((v) => `/carro/${v.slug}`)].map((p) => ({ url: u + p }));
}
