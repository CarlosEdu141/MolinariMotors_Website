"use client";
import { empresa } from "@/lib/dados";
import { textoTroca, useTroca } from "@/lib/troca";

/** Link de WhatsApp que acrescenta o carro da troca, se a pessoa tiver salvo um. */
export default function BotaoZap({ texto, className, children }: { texto: string; className?: string; children: React.ReactNode }) {
  const troca = useTroca();
  return <a href={`${empresa.whatsapp}?text=${encodeURIComponent(texto + textoTroca(troca))}`} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}
