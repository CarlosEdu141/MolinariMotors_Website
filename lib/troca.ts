"use client";
import { useSyncExternalStore } from "react";

export type CarroTroca = { marca: string; modelo: string; ano: string; km: string; descricao: string };

const CHAVE = "molinari:troca";
const EVENTO = "troca";
let cache: CarroTroca | null | undefined;

const ler = () => {
  if (cache !== undefined) return cache;
  try { cache = JSON.parse(localStorage.getItem(CHAVE) ?? "null"); } catch { cache = null; }
  return cache ?? null;
};
const assinar = (f: () => void) => {
  const mudou = (e: Event) => { if (e.type === EVENTO || (e as StorageEvent).key === CHAVE) { cache = undefined; f(); } };
  addEventListener(EVENTO, mudou); addEventListener("storage", mudou);
  return () => { removeEventListener(EVENTO, mudou); removeEventListener("storage", mudou); };
};

/** O carro da troca fica salvo no navegador e vai junto em toda mensagem de WhatsApp da página do carro. */
export const useTroca = () => useSyncExternalStore(assinar, ler, () => null);
export const salvaTroca = (c: CarroTroca | null) => {
  if (c) localStorage.setItem(CHAVE, JSON.stringify(c)); else localStorage.removeItem(CHAVE);
  cache = undefined;
  dispatchEvent(new Event(EVENTO));
};
export const resumoTroca = (c: CarroTroca) =>
  `${c.marca} ${c.modelo} ${c.ano} · ${Number(c.km.replace(/\D/g, "")).toLocaleString("pt-BR")} km`;
export const textoTroca = (c: CarroTroca | null) => !c ? "" :
  `\n\nTenho um carro para dar na troca:\n• Marca: ${c.marca}\n• Modelo: ${c.modelo}\n• Ano: ${c.ano}\n• Quilometragem: ${Number(c.km.replace(/\D/g, "")).toLocaleString("pt-BR")} km${c.descricao ? `\n• Descrição: ${c.descricao}` : ""}`;
