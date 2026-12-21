"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Marca from "./Marca";

/**
 * Faixa de logos do topo. Quando não cabe na tela (celular), desliza sozinha bem devagar, indo e voltando,
 * e as bordas esmaecem para mostrar que há mais marcas. Ao primeiro toque, para e fica com a pessoa.
 */
export default function FaixaMarcas({ marcas }: { marcas: [string, number][] }) {
  const ref = useRef<HTMLUListElement>(null);
  const [lados, setLados] = useState({ esq: false, dir: false });

  useEffect(() => {
    const ul = ref.current!;
    const mede = () => setLados({ esq: ul.scrollLeft > 4, dir: ul.scrollLeft < ul.scrollWidth - ul.clientWidth - 4 });
    mede();
    ul.addEventListener("scroll", mede, { passive: true });
    addEventListener("resize", mede);

    let quadro = 0, parado = false, pos = ul.scrollLeft, sentido = 1, ultimo = 0, espera = 1200;
    const para = () => { parado = true; cancelAnimationFrame(quadro); };
    const passo = (t: number) => {
      if (parado) return;
      const dt = ultimo ? Math.min(t - ultimo, 50) : 0;
      ultimo = t;
      const max = ul.scrollWidth - ul.clientWidth;
      if (max > 4) {
        if (espera > 0) espera -= dt;
        else {
          pos += sentido * dt * 0.022; // ~22 px por segundo
          if (pos >= max) { pos = max; sentido = -1; espera = 1500; }
          if (pos <= 0) { pos = 0; sentido = 1; espera = 1500; }
          ul.scrollLeft = Math.round(pos);
        }
      }
      quadro = requestAnimationFrame(passo);
    };
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) quadro = requestAnimationFrame(passo);
    const eventos = ["pointerdown", "wheel", "touchstart", "focusin"] as const;
    eventos.forEach((e) => ul.addEventListener(e, para, { passive: true }));
    return () => {
      para();
      ul.removeEventListener("scroll", mede);
      removeEventListener("resize", mede);
      eventos.forEach((e) => ul.removeEventListener(e, para));
    };
  }, []);

  const mascara = `linear-gradient(90deg, ${lados.esq ? "transparent 0, #000 48px" : "#000 0"}, ${lados.dir ? "#000 calc(100% - 64px), transparent 100%" : "#000 100%"})`;
  return (
    <ul ref={ref} className="trilho hero-item flex items-center justify-center-safe overflow-x-auto" aria-label="Marcas no estoque"
      style={{ maskImage: mascara, WebkitMaskImage: mascara }}>
      {marcas.map(([m, n]) => (
        <li key={m} className="shrink-0">
          <Link href={`/estoque?marca=${encodeURIComponent(m)}`} aria-label={`${m}: ${n} ${n === 1 ? "carro" : "carros"}`} title={m}
            className="foco-dentro flex h-18 items-center px-4 text-white/70 transition-colors duration-200 hover:text-white md:px-5 focus-visible:outline-azul">
            <Marca marca={m} altura={m === "Land Rover" ? 26 : 30} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
