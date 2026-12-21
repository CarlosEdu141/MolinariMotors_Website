import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Marca from "@/components/Marca";
import VideoLoja from "@/components/VideoLoja";
import { Seta, Zap } from "@/components/icones";
import { empresa, whats } from "@/lib/dados";
import fotosJson from "@/lib/sobre.json";

export const metadata: Metadata = { title: "Sobre", description: empresa.sobre[0] };

type Foto = { src: string; w: number; h: number };
const f = fotosJson as Record<string, Foto>;
const [p1, p2, p3, p4] = empresa.sobre;

const trajetoria = [
  ["2014", "Pedro cria a página “Exclusivos Goiás” e começa como car spotter."],
  ["Goiânia", "Nasce a Molinari Motors, com estoque das marcas mais cobiçadas do mundo."],
  ["Brasil", "A maior parte das vendas é on-line, para clientes de fora de Goiás."],
];
const mosaico: [string, string, string][] = [
  ["boxster", "Porsche 718 Boxster vermelho na loja", "md:col-span-2 md:row-span-2"],
  ["taycan", "Porsche Taycan na loja", ""],
  ["grade", "Frente de um BMW M3 azul", ""],
  ["m3", "BMW M3 azul na loja", ""],
  ["frente", "Frente de um Porsche Taycan cinza", ""],
  ["roda", "Detalhe da roda de um BMW M3 azul", "md:col-span-2"],
];

export default function Pagina() {
  return (
    <>
      <section className="relative flex min-h-[560px] flex-col justify-end overflow-hidden bg-tinta text-white lg:min-h-[calc(88svh-4rem)]">
        <Image src={f.fachada.src} alt="Porsche Macan e Porsche 911 azuis na loja da Molinari Motors" fill priority sizes="100vw" className="hero-foto object-cover" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,#0b1b26f2_0%,#0b1b26a6_40%,#0b1b2600_75%)]" />
        <div className="pagina relative pb-12 pt-32 lg:pb-16">
          <h1 className="hero-item titulo max-w-[14ch] text-[clamp(2.75rem,6.5vw,5.5rem)]">De car spotter a loja premium</h1>
          <p className="hero-item mt-6 max-w-[48ch] text-lg text-[#d6e3ea] md:text-xl">{p1}</p>
        </div>
      </section>

      <section className="pagina grid items-center gap-10 py-20 md:py-28 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-20">
        {f.dono && (
          <div className="corte-g relative aspect-[4/5] overflow-hidden bg-linha lg:max-w-[600px]">
            <Image src={f.dono.src} alt="Pedro Molinari, fundador da Molinari Motors" fill sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
          </div>
        )}
        <div className={f.dono ? "" : "lg:col-span-2 lg:max-w-[70ch]"}>
          <p className="largo text-lg font-semibold text-apoio">Fundador</p>
          <h2 className="titulo mt-1 text-[clamp(2.25rem,4.5vw,4rem)]">Pedro Molinari</h2>
          <p className="mt-6 max-w-[60ch] text-lg leading-relaxed md:text-xl">{p2}</p>
        </div>
      </section>

      <section className="bg-papel" aria-labelledby="trajetoria">
        <div className="pagina py-16 md:py-20">
          <h2 id="trajetoria" className="sr-only">Trajetória</h2>
          <ol className="grid gap-px bg-linha md:grid-cols-3">
            {trajetoria.map(([t, d], n) => (
              <li key={t} className="bg-papel py-6 md:px-8 md:py-2 md:first:pl-0">
                <p className={`titulo text-[clamp(2.5rem,5vw,4.5rem)] ${n === 0 ? "text-azul-fundo" : ""}`}>{t}</p>
                <p className="mt-3 max-w-[34ch] text-lg leading-relaxed text-apoio">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pagina py-20 md:py-28" aria-labelledby="loja">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="loja" className="titulo text-[clamp(2rem,4vw,3.5rem)]">Por dentro da loja</h2>
          <p className="max-w-[44ch] text-lg text-apoio">{empresa.endereco}</p>
        </div>
        <div className="trilho -mx-4 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 sm:mx-0 sm:grid sm:auto-rows-[260px] sm:grid-cols-2 sm:overflow-visible sm:px-0 md:auto-rows-[minmax(220px,18vw)] md:grid-cols-4">
          {mosaico.map(([k, alt, c]) => (
            <div key={k} className={`cartao corte-g relative h-72 w-[82%] shrink-0 snap-start overflow-hidden bg-linha sm:h-auto sm:w-auto ${c}`}>
              <Image src={f[k].src} alt={alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
            </div>
          ))}
          <VideoLoja className="h-72 w-[82%] shrink-0 snap-start sm:h-auto sm:w-auto sm:col-span-2 md:col-span-2" />
        </div>
      </section>

      <section className="bg-tinta text-white">
        <div className="pagina grid gap-12 py-20 md:py-28 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="titulo text-[clamp(2rem,4vw,3.5rem)]">Transparência em cada negociação</h2>
            <ul className="mt-10 flex items-center gap-10" aria-label="Marcas em destaque">
              {["Porsche", "BMW", "Mercedes-Benz"].map((m) => <li key={m} title={m}><Marca marca={m} altura={56} /><span className="sr-only">{m}</span></li>)}
            </ul>
          </div>
          <div className="max-w-[60ch] space-y-6 text-lg leading-relaxed text-[#d6e3ea]">
            <p>{p3}</p>
            <p>{p4}</p>
            <div className="flex flex-wrap gap-3 pt-4">
              <a href={whats("Olá! Vim pelo site da Molinari Motors.")} target="_blank" rel="noopener noreferrer" className="botao botao-azul corte"><Zap /> Falar com um consultor</a>
              <Link href="/estoque" className="botao botao-papel corte">Ver o estoque <Seta /></Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
