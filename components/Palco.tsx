"use client";
import Image from "next/image";
import { useState } from "react";

/** Foto em destaque. A nova só entra depois de carregada, por cima da anterior. */
export default function Palco({ src, alt, animar, className = "" }: { src: string; alt: string; animar: boolean; className?: string }) {
  const [base, setBase] = useState(src);
  const [pronta, setPronta] = useState("");
  const trocando = src !== base;
  const aoCarregar = () => {
    if (!animar || matchMedia("(prefers-reduced-motion: reduce)").matches) setBase(src);
    else setPronta(src);
  };
  return (
    <div className={`relative overflow-hidden bg-linha ${className}`}>
      <Image key={base} src={base} alt={trocando ? "" : alt} fill loading="eager" fetchPriority="high" sizes="(max-width:1023px) 100vw, 66vw" className="object-cover object-[50%_62%]" />
      {trocando && (
        <Image key={src} src={src} alt={alt} fill loading="eager" sizes="(max-width:1023px) 100vw, 66vw" onLoad={aoCarregar} onError={() => setBase(src)} onAnimationEnd={() => setBase(src)}
          className={`object-cover object-[50%_62%] ${pronta === src ? "passagem" : "invisible"}`} />
      )}
    </div>
  );
}
