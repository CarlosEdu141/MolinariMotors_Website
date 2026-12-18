"use client";
import Image from "next/image";
import { useState } from "react";

/** Capa do card. Com mouse, ao passar por cima mostra outra foto (só carrega na primeira passada). */
export default function FotoCartao({ capa, segunda, alt, prioridade }: { capa: string; segunda: string | null; alt: string; prioridade: boolean }) {
  const [pedir, setPedir] = useState(false);
  const [pronta, setPronta] = useState(false);
  return (
    <div className="foto-cartao relative aspect-[4/3] overflow-hidden bg-linha" data-pronta={pronta || undefined}
      onPointerEnter={(e) => { if (segunda && e.pointerType === "mouse") setPedir(true); }}>
      <Image src={capa} alt={alt} fill sizes="(max-width:640px) 100vw, (max-width:1100px) 50vw, 33vw" className="object-cover" loading={prioridade ? "eager" : "lazy"} />
      {pedir && segunda && <Image src={segunda} alt="" fill sizes="(max-width:1100px) 50vw, 33vw" onLoad={() => setPronta(true)} className="segunda object-cover" />}
    </div>
  );
}
