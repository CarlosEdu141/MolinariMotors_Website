"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { capa, km, nome, reais, type Veiculo } from "@/lib/dados";
import { Seta } from "./icones";
import Marca from "./Marca";
import Palco from "./Palco";

export default function Selecao({ veiculos, marcas }: { veiculos: Veiculo[]; marcas: [string, number][] }) {
  const [marca, setMarca] = useState("Todas");
  const [slug, setSlug] = useState(veiculos[0].slug);
  const [animar, setAnimar] = useState(true);
  const trilho = useRef<HTMLDivElement>(null);
  const toque = useRef<{ x: number; y: number } | null>(null);
  const deslizou = useRef(false);
  const lista = marca === "Todas" ? veiculos : veiculos.filter((v) => v.marca === marca);
  const i = Math.max(0, lista.findIndex((v) => v.slug === slug));
  const v = lista[i];

  const ir = (n: number, comMovimento = true) => { setAnimar(comMovimento); setSlug(lista[(n + lista.length) % lista.length].slug); };
  const trocaMarca = (m: string) => {
    setAnimar(true);
    setMarca(m);
    setSlug((m === "Todas" ? veiculos : veiculos.filter((x) => x.marca === m))[0].slug);
  };

  // Centraliza a miniatura sem mexer na rolagem da página
  useEffect(() => {
    const t = trilho.current, el = t?.querySelector<HTMLElement>("[aria-pressed=true]");
    const suave = animar && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (t && el) t.scrollTo({ left: el.offsetLeft - t.clientWidth / 2 + el.clientWidth / 2, behavior: suave ? "smooth" : "auto" });
  }, [slug, marca, animar]);

  const teclas = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    ir(i + (e.key === "ArrowRight" ? 1 : -1), false);
  };
  const seta = "foco-dentro flex size-13 items-center justify-center bg-papel transition-colors duration-150 hover:bg-azul active:bg-azul";

  return (
    <section aria-label="Escolha um carro do estoque" onKeyDown={teclas} className="flex flex-col bg-papel lg:min-h-[max(600px,calc(100svh-4rem))]">
      <h2 className="sr-only">Escolha um carro</h2>
      <div className="palco-grade lg:min-h-0 lg:flex-1">
        <div className="palco-foto relative aspect-[4/3] touch-pan-y lg:aspect-auto"
          onTouchStart={(e) => { deslizou.current = false; toque.current = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }}
          onTouchEnd={(e) => {
            const t = toque.current; toque.current = null;
            if (!t) return;
            const dx = e.changedTouches[0].clientX - t.x, dy = e.changedTouches[0].clientY - t.y;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { deslizou.current = true; ir(i + (dx < 0 ? 1 : -1)); }
          }}>
          <Link href={`/carro/${v.slug}`} aria-label={`Ver ${nome(v)} ${v.ano}`} tabIndex={-1} draggable={false}
            onClick={(e) => { if (deslizou.current) { e.preventDefault(); deslizou.current = false; } }} className="absolute inset-0 block">
            <Palco src={capa(v)} alt={`${nome(v)} ${v.ano}, cor ${v.cor}`} animar={animar} className="!absolute inset-0" />
          </Link>
          <div className="absolute bottom-0 right-0 flex">
            <button onClick={() => ir(i - 1)} aria-label="Carro anterior" className={seta}><Seta volta /></button>
            <button onClick={() => ir(i + 1)} aria-label="Próximo carro" className={`${seta} border-l border-linha`}><Seta /></button>
          </div>
        </div>
        <div className="palco-painel">
          <div aria-live="polite">
            <p className="largo flex items-center gap-3 text-lg font-semibold text-apoio"><Marca marca={v.marca} altura={28} comNome />{v.marca}</p>
            <h3 className="titulo mt-1 break-words text-[clamp(2rem,3.6vw,3.75rem)]"><Link href={`/carro/${v.slug}`} tabIndex={-1} className="transition-colors duration-150 hover:text-azul-fundo">{v.modelo}</Link></h3>
            <p className="mt-4 text-lg text-apoio">{v.ano} · {v.km === null ? "km a consultar" : km(v.km)}</p>
            <p className="mt-1 text-lg text-apoio"><span className="mr-3 inline-block h-4 w-8 -skew-x-12 border border-apoio/50" style={{ background: v.corHex }} />{v.cor}</p>
            <p className="largo mt-5 text-3xl font-bold lg:mt-8 lg:text-4xl">{reais(v.preco)}{v.fipe && <span className="block text-base font-medium text-apoio">referência FIPE</span>}</p>
          </div>
          <Link href={`/carro/${v.slug}`} className="botao botao-azul corte mt-5 self-start lg:mt-6">Ver este carro <Seta /></Link>
        </div>
      </div>
      <div>
        <div className="border-t border-linha">
          <div className="pagina trilho flex overflow-x-auto" role="group" aria-label="Filtrar por marca">
            {[["Todas", veiculos.length] as [string, number], ...marcas].map(([m, n]) => (
              <button key={m} aria-pressed={marca === m} onClick={() => trocaMarca(m)}
                className="largo foco-dentro min-h-11 shrink-0 -skew-x-12 px-4 font-semibold text-apoio transition-colors duration-150 hover:text-tinta aria-pressed:bg-tinta aria-pressed:text-white">
                <span className="flex skew-x-12 items-center gap-2">{m !== "Todas" && <Marca marca={m} altura={18} comNome />}{m} <span className="font-normal">{n}</span></span>
              </button>
            ))}
          </div>
          <div ref={trilho} className="trilho relative flex gap-1 overflow-x-auto bg-piso p-1">
            {lista.map((x) => (
              <button key={x.slug} aria-pressed={x.slug === v.slug} aria-label={`${nome(x)} ${x.ano}, ${x.cor}`} onClick={() => { setAnimar(true); setSlug(x.slug); }} className="miniatura foco-dentro h-18 w-27">
                <Image src={capa(x)} alt="" fill sizes="108px" className="object-cover object-[50%_62%]" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
