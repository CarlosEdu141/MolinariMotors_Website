"use client";
import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Seta } from "./icones";
import Palco from "./Palco";
import Zoom from "./Zoom";

export default function Galeria({ fotos, nome, children }: { fotos: string[]; nome: string; children: ReactNode }) {
  const [i, setI] = useState(0);
  const [animar, setAnimar] = useState(true);
  const [ampliada, setAmpliada] = useState(false);
  const trilho = useRef<HTMLDivElement>(null);
  const toque = useRef<number | null>(null);
  const ir = (n: number, movimento = true) => { setAnimar(movimento); setI((n + fotos.length) % fotos.length); };
  useEffect(() => {
    const t = trilho.current, el = t?.children[i] as HTMLElement | undefined;
    if (t && el) t.scrollTo({ left: el.offsetLeft - t.clientWidth / 2 + el.clientWidth / 2 });
  }, [i]);
  const seta = "foco-dentro flex size-13 items-center justify-center border-l border-linha transition-colors duration-150 hover:bg-azul active:bg-azul";
  return (
    <section aria-label={`Fotos: ${nome}`} onKeyDown={(e) => { if (e.key === "ArrowRight") ir(i + 1, false); if (e.key === "ArrowLeft") ir(i - 1, false); }} className="bg-papel">
      <div className="palco-grade flex flex-col lg:min-h-[max(520px,calc(100svh-9rem))] lg:grid-rows-[minmax(0,1fr)_auto]">
      <div className="palco-foto relative aspect-[4/3] touch-pan-y lg:aspect-auto"
        onTouchStart={(e) => { toque.current = e.touches.length === 1 ? e.touches[0].clientX : null; }}
        onTouchEnd={(e) => {
          if (toque.current === null) return;
          const d = e.changedTouches[0].clientX - toque.current;
          toque.current = null;
          if (Math.abs(d) > 45) ir(i + (d < 0 ? 1 : -1));
        }}>
        <Palco src={fotos[i]} alt={`${nome}, foto ${i + 1} de ${fotos.length}`} animar={animar} className="!absolute inset-0" />
          <button onClick={() => setAmpliada(true)} aria-label="Ampliar foto" className="foco-dentro absolute inset-0 cursor-zoom-in" />
        <div className="absolute bottom-0 right-0 flex bg-papel">
          <span className="largo flex h-13 items-center px-4 font-semibold" aria-live="polite">{i + 1} de {fotos.length}</span>
          <button onClick={() => ir(i - 1)} aria-label="Foto anterior" className={seta}><Seta volta /></button>
          <button onClick={() => ir(i + 1)} aria-label="Próxima foto" className={seta}><Seta /></button>
        </div>
      </div>
      <div className="palco-painel order-last">{children}</div>
      <div ref={trilho} className="trilho relative flex gap-1 overflow-x-auto bg-papel p-1 lg:order-1 lg:col-span-2">
        {fotos.map((f, n) => (
          <button key={f} aria-label={`Ver foto ${n + 1}`} aria-pressed={n === i} onClick={() => ir(n)} className="miniatura foco-dentro h-18 w-24">
            <Image src={f} alt="" fill sizes="96px" className="object-cover" />
          </button>
        ))}
      </div>
      </div>
      {ampliada && <Zoom fotos={fotos.map((f) => f.replace(/\/(\d+)\.webp$/, "/z$1.webp"))} inicio={i} nome={nome} aoFechar={(n) => { setAmpliada(false); setAnimar(false); setI(n); }} />}
    </section>
  );
}
