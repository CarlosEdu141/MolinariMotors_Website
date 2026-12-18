import type { Metadata } from "next";
import Videos from "@/components/Videos";
import { Seta } from "@/components/icones";
import { empresa } from "@/lib/dados";

export const metadata: Metadata = { title: "Vídeos", description: "Encontros, bastidores e avaliações no canal da Molinari Motors no YouTube." };

export default function Pagina() {
  return (
    <div className="pagina py-12 md:py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-5">
        <h1 className="titulo text-[clamp(2.25rem,5vw,4rem)]">Vídeos</h1>
        <a href={empresa.redes.youtube} target="_blank" rel="noopener noreferrer" className="botao botao-tinta corte">Abrir o canal no YouTube <Seta /></a>
      </div>
      <Videos />
    </div>
  );
}
