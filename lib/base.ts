/** Prefixo do site quando ele não está na raiz do domínio (GitHub Pages). Vazio no domínio próprio. */
export const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const caminho = (p: string) => (p.startsWith("/") ? base + p : p);
