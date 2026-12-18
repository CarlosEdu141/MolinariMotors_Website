"use client";
import { caminho } from "@/lib/base";
import { useEffect, useRef, useState } from "react";
import { Fechar, Seta } from "./icones";

const MAX = 4;

/** Foto em tela cheia com zoom: clique/toque duplo, roda do mouse, pinça e arrastar. */
export default function Zoom({ fotos, inicio, nome, aoFechar }: { fotos: string[]; inicio: number; nome: string; aoFechar: (i: number) => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [i, setI] = useState(inicio);
  const [z, setZ] = useState({ s: 1, x: 0, y: 0 });
  const toques = useRef(new Map<number, { x: number; y: number }>());
  const gesto = useRef({ dist: 0, s: 1, moveu: false });

  useEffect(() => { dlg.current?.showModal(); }, []);
  const ir = (n: number) => { setI((n + fotos.length) % fotos.length); setZ({ s: 1, x: 0, y: 0 }); };

  // Mantém a foto dentro da tela ao mover
  const limita = (s: number, x: number, y: number) => {
    const r = img.current?.getBoundingClientRect(), bx = r ? (r.width / z.s) * (s - 1) / 2 : 0, by = r ? (r.height / z.s) * (s - 1) / 2 : 0;
    return { s, x: Math.max(-bx, Math.min(bx, x)), y: Math.max(-by, Math.min(by, y)) };
  };
  // Aproxima mantendo o ponto (cx, cy) da tela parado
  const zoomEm = (s: number, cx: number, cy: number) => {
    s = Math.max(1, Math.min(MAX, s));
    const r = img.current!.getBoundingClientRect();
    const ox = cx - (r.left + r.width / 2), oy = cy - (r.top + r.height / 2);
    setZ(limita(s, z.x + ox - (ox * s) / z.s, z.y + oy - (oy * s) / z.s));
  };

  const down = (e: React.PointerEvent) => {
    (e.target as Element).setPointerCapture(e.pointerId);
    toques.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    gesto.current.moveu = false;
    if (toques.current.size === 2) { const [a, b] = [...toques.current.values()]; gesto.current.dist = Math.hypot(a.x - b.x, a.y - b.y); gesto.current.s = z.s; }
  };
  const move = (e: React.PointerEvent) => {
    const ant = toques.current.get(e.pointerId);
    if (!ant) return;
    toques.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (toques.current.size === 2) {
      const [a, b] = [...toques.current.values()];
      gesto.current.moveu = true;
      zoomEm((gesto.current.s * Math.hypot(a.x - b.x, a.y - b.y)) / gesto.current.dist, (a.x + b.x) / 2, (a.y + b.y) / 2);
    } else if (z.s > 1) {
      const dx = e.clientX - ant.x, dy = e.clientY - ant.y;
      if (Math.abs(dx) + Math.abs(dy) > 2) gesto.current.moveu = true;
      setZ((q) => limita(q.s, q.x + dx, q.y + dy));
    }
  };
  const up = (e: React.PointerEvent) => { toques.current.delete(e.pointerId); };
  const clique = (e: React.MouseEvent) => {
    if (gesto.current.moveu) return;
    if (z.s > 1) setZ({ s: 1, x: 0, y: 0 }); else zoomEm(2.5, e.clientX, e.clientY);
  };

  const btn = "foco-dentro flex size-13 items-center justify-center bg-papel text-tinta transition-colors duration-150 hover:bg-azul";
  return (
    <dialog ref={dlg} aria-label={`${nome}: foto ampliada`} onClose={() => aoFechar(i)}
      onKeyDown={(e) => { if (e.key === "ArrowRight") ir(i + 1); if (e.key === "ArrowLeft") ir(i - 1); }}
      className="zoom m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-[#05090c] p-0 text-white backdrop:bg-black">
      <div className="absolute inset-0 flex touch-none select-none items-center justify-center"
        onWheel={(e) => zoomEm(z.s * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY)}
        onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClick={clique}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img ref={img} key={fotos[i]} src={caminho(fotos[i])} alt={`${nome}, foto ${i + 1} de ${fotos.length}`} draggable={false}
          style={{ transform: `translate(${z.x}px, ${z.y}px) scale(${z.s})`, cursor: z.s > 1 ? "grab" : "zoom-in" }}
          className="max-h-full max-w-full object-contain transition-transform duration-200 ease-saida" />
      </div>
      <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 bg-gradient-to-b from-black/70 pb-8 pl-4 md:pl-6">
        <p className="largo truncate font-semibold" aria-live="polite">{i + 1} de {fotos.length} <span className="ml-2 hidden font-normal text-white/70 sm:inline">{z.s > 1 ? "Arraste para mover. Clique para afastar." : "Clique na foto para aproximar."}</span></p>
        <button autoFocus onClick={() => dlg.current?.close()} aria-label="Fechar" className={btn}><Fechar /></button>
      </div>
      <div className="absolute bottom-0 right-0 flex pb-[env(safe-area-inset-bottom)]">
        <button onClick={() => ir(i - 1)} aria-label="Foto anterior" className={btn}><Seta volta /></button>
        <button onClick={() => ir(i + 1)} aria-label="Próxima foto" className={`${btn} border-l border-linha`}><Seta /></button>
      </div>
    </dialog>
  );
}
