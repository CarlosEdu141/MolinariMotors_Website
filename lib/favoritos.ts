"use client";
import { useSyncExternalStore } from "react";

const CHAVE = "molinari:favoritos";
const EVENTO = "favoritos";
const VAZIO: string[] = [];
let cache: string[] | null = null;

const ler = () => {
  if (cache) return cache;
  try { cache = JSON.parse(localStorage.getItem(CHAVE) ?? "[]"); } catch { cache = []; }
  return cache!;
};
const assinar = (f: () => void) => {
  const mudou = (e: Event) => { if (e.type === EVENTO || (e as StorageEvent).key === CHAVE) { cache = null; f(); } };
  addEventListener(EVENTO, mudou); addEventListener("storage", mudou);
  return () => { removeEventListener(EVENTO, mudou); removeEventListener("storage", mudou); };
};

/** Favoritos ficam no navegador da pessoa, sem login. */
export const useFavoritos = () => useSyncExternalStore(assinar, ler, () => VAZIO);
export const alternaFavorito = (slug: string) => {
  const atual = ler();
  const novo = atual.includes(slug) ? atual.filter((s) => s !== slug) : [...atual, slug];
  localStorage.setItem(CHAVE, JSON.stringify(novo));
  cache = null;
  dispatchEvent(new Event(EVENTO));
};
