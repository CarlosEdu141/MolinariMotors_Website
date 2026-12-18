"use client";
import { caminho } from "@/lib/base";
import { useEffect, useRef } from "react";

/** Vídeo da loja em loop, sem controles. Pausa sozinho quando sai da tela, para economizar bateria. */
export default function VideoLoja({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const o = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.25 });
    o.observe(v);
    return () => o.disconnect();
  }, []);
  return (
    <div className={`corte-g relative overflow-hidden bg-linha ${className}`}>
      <video ref={ref} src={caminho("/marca/loja.mp4")} poster={caminho("/marca/loja-poster.webp")} muted loop playsInline preload="none" aria-hidden className="size-full object-cover" />
    </div>
  );
}
