import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Selecao from "@/components/Selecao";
import Videos from "@/components/Videos";
import VideoLoja from "@/components/VideoLoja";
import { Seta, Zap } from "@/components/icones";
import { capa, empresa, pintura, marcas, veiculos, whats, type Veiculo } from "@/lib/dados";

const conta = (f: (v: Veiculo) => boolean) => veiculos.filter(f).length;
const carros = (n: number) => `${n} ${n === 1 ? "carro" : "carros"}`;
// Usa a foto do carro preferido; se ele sair do estoque, a do primeiro que se encaixa.
const bloco = (t: string, h: string, f: (v: Veiculo) => boolean, preferido: string) => {
  const v = veiculos.find((x) => x.slug === preferido) ?? veiculos.find(f);
  return { t, h, n: conta(f), img: v && capa(v) };
};
const blocos = [
  bloco("Porsche", "/estoque?marca=Porsche", (v) => v.marca === "Porsche", "porsche-718-boxster-2021"),
  bloco("BMW", "/estoque?marca=BMW", (v) => v.marca === "BMW", "bmw-x6-m-competition-2026"),
  bloco("Até R$ 250 mil", "/estoque?preco=250000", (v) => v.preco <= 250000, "bmw-x1-s20i-x-line-2024"),
  bloco("Híbridos e elétricos", "/estoque?eletrificado=1", (v) => v.eletrificado, "porsche-taycan-turbo-s-2021"),
  bloco("Picapes RAM", "/estoque?marca=RAM", (v) => v.marca === "RAM", "ram-3500-longhorn-2024"),
].filter((b) => b.n > 0);
// Uma faixa por pintura (mesmo nome = mesma faixa), em ordem de família e tom.
const ordem = [...veiculos].sort((a, b) => a.corFamilia.localeCompare(b.corFamilia) || a.corHex.localeCompare(b.corHex));
const porCor = Object.entries(Object.groupBy(ordem, pintura)).map(([cor, lista]) => ({ cor, n: lista!.length, hex: lista![0].corHex, slug: lista![0].slug }));

export default function Home() {
  return (
    <>
      <Hero total={veiculos.length} marcas={marcas} zap={whats("Olá! Vim pelo site da Molinari Motors.")} />
      <Selecao veiculos={veiculos} marcas={marcas} />

      <section className="pagina pt-20 md:pt-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="titulo text-[clamp(2rem,4.5vw,4rem)]">{carros(veiculos.length)} na garagem</h2>
          <Link href="/estoque" className="botao botao-tinta corte">Ver o estoque completo <Seta /></Link>
        </div>
        <div className="mt-8 grid auto-rows-[240px] gap-3 sm:grid-cols-2 md:auto-rows-[minmax(230px,17vw)] md:grid-cols-4">
          {blocos.map((b, i) => (
            <Link key={b.t} href={b.h} className={`cartao corte-g group flex flex-col bg-papel ${i === 0 ? "sm:col-span-2 md:row-span-2" : ""}`}>
              <span className="relative min-h-0 flex-1 overflow-hidden">{b.img && <Image src={b.img} alt="" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover object-[50%_62%]" />}</span>
              <span className="flex flex-wrap items-baseline justify-between gap-x-4 py-3 pl-4 pr-10 transition-colors duration-150 group-hover:bg-azul">
                <span className={`titulo ${i === 0 ? "text-3xl md:text-4xl" : "text-xl"}`}>{b.t}</span><span>{carros(b.n)}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="overflow-hidden pt-20 md:pt-28" aria-labelledby="pintura">
        <div className="pagina">
          <h2 id="pintura" className="titulo text-[clamp(1.75rem,3.2vw,2.75rem)]">Escolha pela pintura</h2>
          <p className="mt-3 max-w-[60ch] text-lg text-apoio">Cada faixa é uma pintura do estoque. Clique para ver os carros dessa cor.</p>
        </div>
        <ul className="trilho mt-8 flex h-64 overflow-x-auto px-9 md:h-80">
          {porCor.map(({ cor, n, hex, slug }) => (
            <li key={cor} className="min-w-12 flex-1 xl:min-w-0">
              <Link href={n > 1 ? `/estoque?pintura=${encodeURIComponent(cor)}` : `/carro/${slug}`} aria-label={n > 1 ? `${cor}: ver os ${n} carros dessa cor` : `${cor}: ver o carro`} className="foco-dentro group relative block h-full -skew-x-12 overflow-hidden border-r border-tinta/20 transition-transform duration-200 ease-saida hover:-translate-y-2" style={{ background: hex }}>
                <span className="largo absolute bottom-3 left-1/2 flex -translate-x-1/2 rotate-180 items-center gap-2 whitespace-nowrap bg-papel max-h-[90%] overflow-hidden px-1 py-2 text-sm font-bold [writing-mode:vertical-rl] transition-colors duration-150 group-hover:bg-azul">{cor}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-20 bg-azul md:mt-28">
        <div className="pagina grid items-center gap-10 py-16 lg:grid-cols-[1fr_1.15fr] lg:gap-16 lg:py-24">
          <div>
            <h2 className="titulo text-[clamp(2rem,4vw,3.5rem)]">Nasceu de um hobby</h2>
            <p className="mt-6 max-w-[58ch] text-lg leading-relaxed">Em 2014, Pedro Molinari criou a página “Exclusivos Goiás” como car spotter. Hoje a Molinari Motors tem sede em Goiânia, atua em nível nacional e realiza a maior parte das vendas on-line, para clientes de fora do estado.</p>
            <Link href="/sobre" className="botao botao-tinta corte mt-8">Conhecer a loja <Seta /></Link>
          </div>
          <VideoLoja className="aspect-video" />
        </div>
      </section>

      <section className="pagina pt-20 md:pt-28">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="titulo text-[clamp(2rem,4vw,3.5rem)]">No canal da Molinari</h2>
          <Link href="/videos" className="botao botao-papel corte">Todos os vídeos <Seta /></Link>
        </div>
        <Videos limite={3} />
      </section>

      <section className="pagina py-20 md:py-28">
        <div className="corte-g grid gap-8 bg-papel p-6 pb-12 sm:p-10 md:grid-cols-[1fr_auto] md:items-center md:p-14">
          <div>
            <h2 className="titulo text-[clamp(1.75rem,3.4vw,3rem)]">Fale direto com um consultor</h2>
            <p className="mt-4 text-lg text-apoio">{empresa.endereco}</p>
            <p className="text-lg text-apoio">Atendimento de segunda a sábado.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={whats("Olá! Vim pelo site da Molinari Motors.")} target="_blank" rel="noopener noreferrer" className="botao botao-azul corte"><Zap /> Chamar no WhatsApp</a>
            <a href={empresa.mapa} target="_blank" rel="noopener noreferrer" className="botao corte bg-piso">Como chegar</a>
          </div>
        </div>
      </section>
    </>
  );
}
