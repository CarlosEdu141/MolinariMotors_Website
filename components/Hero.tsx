"use client";
import { caminho } from "@/lib/base";
import Link from "next/link";
import { useEffect, useRef } from "react";
import Marca from "./Marca";
import { Seta, Zap } from "./icones";

type Props = { total: number; marcas: [string, number][]; zap: string };

export default function Hero({ total, marcas, zap }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) ref.current?.play().catch(() => {});
  }, []);
  return (
    <section className="hero relative flex min-h-[620px] flex-col overflow-hidden bg-tinta text-white lg:min-h-[calc(100svh-4rem)]">
      <video ref={ref} muted loop playsInline preload="auto" poster={caminho("/marca/loja-poster.webp")} aria-hidden className="absolute inset-0 size-full scale-105 object-cover">
        <source src={caminho("/marca/loja.mp4")} media="(max-width: 767px)" />
        <source src={caminho("/marca/loja-1920.mp4")} />
      </video>
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b1b26f5_0%,#0b1b26cc_45%,#0b1b2633_75%)] md:bg-[linear-gradient(100deg,#0b1b26e6_0%,#0b1b2699_38%,#0b1b2600_70%),linear-gradient(0deg,#0b1b26f2_0%,#0b1b2600_45%)]" />
      <div className="pagina relative flex flex-1 flex-col justify-end pb-10 pt-24 lg:pb-14">
        <h1 className="hero-item titulo max-w-[13ch] text-[clamp(2.75rem,7vw,6rem)]">Seminovos premium em Goiânia</h1>
        <p className="hero-item mt-5 max-w-[46ch] text-lg text-[#d6e3ea] md:text-xl">{total} carros selecionados por quem é apaixonado por eles. Venda on-line para todo o Brasil.</p>
        <div className="hero-item mt-8 flex flex-wrap gap-3">
          <Link href="/estoque" className="botao botao-azul corte">Ver o estoque <Seta /></Link>
          <a href={zap} target="_blank" rel="noopener noreferrer" className="botao botao-papel corte"><Zap /> Falar no WhatsApp</a>
        </div>
      </div>
      <div className="relative border-t border-white/15 bg-tinta/70 backdrop-blur-md">
        <div className="pagina pt-2 pb-2 md:pt-3 md:pb-3">
          <ul className="trilho hero-item flex items-center justify-center-safe overflow-x-auto" aria-label="Marcas no estoque">
            {marcas.map(([m, n]) => (
              <li key={m} className="shrink-0">
                <Link href={`/estoque?marca=${encodeURIComponent(m)}`} aria-label={`${m}: ${n} ${n === 1 ? "carro" : "carros"}`} title={m}
                  className="foco-dentro flex h-18 items-center px-4 text-white/70 transition-colors duration-200 hover:text-white md:px-5 focus-visible:outline-azul">
                  <Marca marca={m} altura={m === "Land Rover" ? 26 : 30} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
