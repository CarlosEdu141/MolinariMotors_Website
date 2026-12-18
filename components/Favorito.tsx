"use client";
import { alternaFavorito, useFavoritos } from "@/lib/favoritos";
import { Coracao } from "./icones";

export default function Favorito({ slug, nome, className = "" }: { slug: string; nome: string; className?: string }) {
  const ativo = useFavoritos().includes(slug);
  return (
    <button onClick={() => alternaFavorito(slug)} aria-pressed={ativo} aria-label={`Salvar ${nome} nos favoritos`} title={ativo ? "Remover dos favoritos" : "Salvar nos favoritos"}
      className={`foco-dentro flex size-12 items-center justify-center bg-papel transition-[color,transform] duration-150 hover:text-[#d8121f] active:scale-90 aria-pressed:text-[#d8121f] ${className}`}>
      <Coracao cheio={ativo} />
    </button>
  );
}
