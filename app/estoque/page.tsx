import type { Metadata } from "next";
import { Suspense } from "react";
import Cartao from "@/components/Cartao";
import Estoque from "@/components/Estoque";
import { cores, marcas, veiculos } from "@/lib/dados";

export const metadata: Metadata = { title: "Estoque", description: `${veiculos.length} carros premium em Goiânia. Filtre por marca, preço, quilometragem e cor.` };

export default function Pagina() {
  return (
    <>
      <div className="bg-papel"><div className="pagina pb-4 pt-10"><h1 className="titulo text-[clamp(2.25rem,5vw,4rem)]">Estoque</h1></div></div>
      <Suspense fallback={<ul className="pagina grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-3">{veiculos.map((v) => <li key={v.slug} className="grid"><Cartao v={v} /></li>)}</ul>}>
        <Estoque veiculos={veiculos} marcas={marcas} cores={cores} />
      </Suspense>
    </>
  );
}
