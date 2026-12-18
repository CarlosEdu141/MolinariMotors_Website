import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"] } } },
  images: { qualities: [75], deviceSizes: [420, 640, 828, 1080, 1280, 1600, 2048, 2400] },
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
};

export default nextConfig;
