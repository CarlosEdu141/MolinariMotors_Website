"use client";
import { caminho } from "./base";

/** Sem otimizador de imagens no GitHub Pages: usa o arquivo WebP como está, com o prefixo do site. */
export default function imagem({ src, width }: { src: string; width: number }) {
  return `${caminho(src)}?w=${width}`;
}
