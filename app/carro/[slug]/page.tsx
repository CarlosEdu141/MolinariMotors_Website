import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Cartao from "@/components/Cartao";
import AcoesCarro from "@/components/AcoesCarro";
import BotaoZap from "@/components/BotaoZap";
import Troca from "@/components/Troca";
import Galeria from "@/components/Galeria";
import Favorito from "@/components/Favorito";
import Selos from "@/components/Selos";
import { Seta, Zap } from "@/components/icones";
import { capa, foto, km, nome, reais, selos, textoCarro, veiculos } from "@/lib/dados";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => veiculos.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const v = veiculos.find((x) => x.slug === slug);
  if (!v) return {};
  return {
    title: `${nome(v)} ${v.ano}`,
    description: `${nome(v)} ${v.ano}, ${v.cor}${v.km === null ? "" : `, ${km(v.km)}`}. ${v.fipe ? "Consulte o preço" : reais(v.preco)} na Molinari Motors, em Goiânia.`,
    alternates: { canonical: `/carro/${v.slug}` },
    openGraph: { images: [capa(v)] },
  };
}

export default async function Pagina({ params }: P) {
  const { slug } = await params;
  const v = veiculos.find((x) => x.slug === slug);
  if (!v) notFound();
  const distancia = (x: typeof v) => Math.abs(x.preco - v.preco) * (x.marca === v.marca ? 0.4 : 1);
  const parecidos = veiculos.filter((x) => x.slug !== v.slug).sort((a, b) => distancia(a) - distancia(b)).slice(0, 3);
  const ficha = [["Ano", String(v.ano)], ["Quilometragem", km(v.km)], ["Cor", v.cor], ["Interior", v.interior]];
  const ld = {
    "@context": "https://schema.org", "@type": "Car", name: `${nome(v)} ${v.ano}`, brand: v.marca, model: v.modelo, vehicleModelDate: String(v.ano), color: v.cor, image: `https://molinarimotors.com.br${capa(v)}`,
    ...(v.km !== null && { mileageFromOdometer: { "@type": "QuantitativeValue", value: v.km, unitCode: "KMT" } }),
    ...(!v.fipe && { offers: { "@type": "Offer", price: v.preco, priceCurrency: "BRL", availability: "https://schema.org/InStock" } }),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <Galeria key={v.slug} fotos={Array.from({ length: v.fotos }, (_, i) => foto(v, i + 1))} nome={`${nome(v)} ${v.ano}`}>
        <Selos lista={selos(v)} className="mb-4 pl-1" />
        <h1 className="titulo break-words text-[clamp(2rem,3.6vw,3.75rem)]">{nome(v)} {v.ano}</h1>
        <p className="mt-4 text-lg text-apoio">{v.km === null ? "Quilometragem a consultar" : km(v.km)} · {v.cor}</p>
        <p className="largo mt-5 text-3xl font-bold lg:mt-8 lg:text-4xl">{reais(v.preco)}</p>
        {v.fipe && <p className="mt-1 max-w-xs text-apoio">Referência da tabela FIPE de {v.fipe}. Consulte o valor de venda.</p>}
        <div className="mt-6 flex items-stretch gap-2">
        <BotaoZap texto={textoCarro(v)} className="botao botao-azul corte max-sm:flex-1"><Zap /> Tenho interesse</BotaoZap>
        <Favorito slug={v.slug} nome={`${nome(v)} ${v.ano}`} className="!size-auto min-h-12 min-w-12 border border-linha" />
        </div>
        <AcoesCarro titulo={`${nome(v)} ${v.ano}`} agendar={`Olá! Quero agendar uma visita para ver o ${nome(v)} ${v.ano}.`} />
        <Troca />
      </Galeria>
      <div className="h-3 border-y border-tinta/10" style={{ background: v.corHex }} />
      <div className="pagina grid gap-x-16 gap-y-12 py-14 md:py-20 lg:grid-cols-2">
        <section>
          <h2 className="titulo text-2xl md:text-3xl">Ficha do carro</h2>
          <dl className="mt-5">
            {ficha.map(([t, d]) => (
              <div key={t} className="flex items-baseline justify-between gap-6 border-b border-linha py-4 text-lg">
                <dt className="text-apoio">{t}</dt>
                <dd className="text-right font-semibold">{t === "Cor" && <span className="mr-3 inline-block h-4 w-8 -skew-x-12 border border-apoio/50" style={{ background: v.corHex }} />}{d}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="titulo text-2xl md:text-3xl">Opcionais e detalhes</h2>
          {v.opcionais.length ? (
            <ul className="mt-5 flex flex-wrap gap-2">{v.opcionais.map((o) => <li key={o} className="bg-papel px-4 py-3 font-medium">{o}</li>)}</ul>
          ) : (
            <p className="mt-5 max-w-[55ch] text-lg leading-relaxed text-apoio">A lista de opcionais deste carro ainda não foi publicada. Peça a ficha completa pelo WhatsApp.</p>
          )}
        </section>
      </div>
      <section className="pagina pb-20 md:pb-24">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <h2 className="titulo text-2xl md:text-3xl">Na mesma faixa</h2>
          <Link href="/estoque" className="botao botao-papel corte">Ver o estoque <Seta /></Link>
        </div>
        <ul className="trilho -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 lg:grid-cols-3 lg:gap-5">{parecidos.map((x) => <li key={x.slug} className="grid w-[82%] shrink-0 snap-start sm:w-auto"><Cartao v={x} /></li>)}</ul>
      </section>
      <div className="sticky bottom-0 z-30 flex items-center justify-between gap-3 border-t border-linha bg-papel px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <p className="largo text-lg font-bold leading-tight">{reais(v.preco)}{v.fipe && <span className="block text-sm font-medium text-apoio">referência FIPE</span>}</p>
        <BotaoZap texto={textoCarro(v)} className="botao botao-azul corte !px-5"><Zap /> WhatsApp</BotaoZap>
      </div>
    </>
  );
}
