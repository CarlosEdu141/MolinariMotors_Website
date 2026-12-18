import Link from "next/link";
import { capa, foto, km, nome, reais, selos, type Veiculo } from "@/lib/dados";
import Favorito from "./Favorito";
import FotoCartao from "./FotoCartao";
import Selos from "./Selos";

export default function Cartao({ v, prioridade = false }: { v: Veiculo; prioridade?: boolean }) {
  return (
    <div className="cartao corte-g relative flex min-w-0 flex-col bg-papel">
      <Link href={`/carro/${v.slug}`} className="foco-dentro flex flex-1 flex-col">
        <FotoCartao capa={capa(v)} segunda={v.fotos >= 3 ? foto(v, 3) : null} alt={`${nome(v)} ${v.ano}, cor ${v.cor}`} prioridade={prioridade} />
        <div className="h-2 border-y border-tinta/10" style={{ background: v.corHex }} />
        <div className="flex flex-1 flex-col p-5">
          <h3 className="titulo break-words pr-2 text-xl">{nome(v)}</h3>
          <p className="mt-2 text-apoio">{v.ano} · {v.km === null ? "km a consultar" : km(v.km)} · {v.cor}</p>
          <p className="largo mt-auto pt-4 text-2xl font-bold">{reais(v.preco)}{v.fipe && <span className="ml-2 text-base font-medium text-apoio">referência FIPE</span>}</p>
        </div>
      </Link>
      <Selos lista={selos(v)} className="pointer-events-none absolute left-3 top-3 right-16" />
      <Favorito slug={v.slug} nome={`${nome(v)} ${v.ano}`} className="absolute right-0 top-0" />
    </div>
  );
}
