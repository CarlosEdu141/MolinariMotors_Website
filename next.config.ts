import type { NextConfig } from "next";

// GITHUB_PAGES=1: gera arquivos estáticos (pasta out/) para o GitHub Pages, servidos em /<repositório>.
const pages = !!process.env.GITHUB_PAGES;
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } } },
  images: pages
    ? { loader: "custom", loaderFile: "./lib/imagem.ts" }
    : { qualities: [75], deviceSizes: [420, 640, 828, 1080, 1280, 1600, 2048, 2400] },
  ...(pages
    ? { output: "export", basePath: base, trailingSlash: true }
    : {
        // Endereços da loja antiga continuam funcionando.
        async redirects() {
          return [
            { source: "/products/:slug", destination: "/carro/:slug", permanent: true },
            { source: "/collections/:c/products/:slug", destination: "/carro/:slug", permanent: true },
            { source: "/collections/:c", destination: "/estoque", permanent: true },
            { source: "/pages/sobre-nos", destination: "/sobre", permanent: true },
            { source: "/pages/youtube", destination: "/videos", permanent: true },
            { source: "/pages/:p(contato|contact)", destination: "/contato", permanent: true },
            { source: "/cart", destination: "/estoque", permanent: false },
          ];
        },
      }),
};

export default nextConfig;
