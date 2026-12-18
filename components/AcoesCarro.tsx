"use client";
import { useState } from "react";
import BotaoZap from "./BotaoZap";
import { Calendario, Compartilhar } from "./icones";

/** Ações secundárias: agendar visita, compartilhar e ir para o formulário de troca. */
export default function AcoesCarro({ titulo, agendar }: { titulo: string; agendar: string }) {
  const [aviso, setAviso] = useState("");
  const compartilhar = async () => {
    const url = location.href.split("?")[0];
    if (navigator.share) { try { await navigator.share({ title: titulo, url }); } catch {} return; }
    try { await navigator.clipboard.writeText(url); setAviso("Link copiado"); } catch { setAviso("Não deu para copiar. Copie o endereço da barra do navegador."); }
    setTimeout(() => setAviso(""), 2500);
  };
  const b = "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-linha decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-azul";
  return (
    <div className="mt-4 flex flex-wrap gap-x-6">
      <BotaoZap texto={agendar} className={b}><Calendario /> Agendar visita</BotaoZap>
      <button onClick={compartilhar} className={b}><Compartilhar /> Compartilhar</button>
      <p aria-live="polite" className="w-full text-sm font-semibold text-azul-fundo empty:hidden">{aviso}</p>
    </div>
  );
}
