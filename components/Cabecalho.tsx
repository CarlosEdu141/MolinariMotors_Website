"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Fechar, Menu, Zap } from "./icones";

const itens = [["/estoque", "Estoque"], ["/videos", "Vídeos"], ["/sobre", "Sobre"], ["/contato", "Contato"]];

export default function Cabecalho({ zap }: { zap: string }) {
  const rota = usePathname();
  const [aberto, setAberto] = useState(false);
  useEffect(() => {
    const f = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    addEventListener("keydown", f);
    return () => removeEventListener("keydown", f);
  }, []);
  const ativo = (h: string) => rota === h || (h === "/estoque" && rota.startsWith("/carro"));
  return (
    <header className="sticky top-0 z-40 bg-papel">
      <div className="pagina flex h-16 items-stretch justify-between gap-6">
        <Link href="/" onClick={() => setAberto(false)} className="flex items-center" aria-label="Molinari Motors, página inicial">
          <Image src="/marca/logo-escuro.webp" alt="" width={640} height={187} className="h-9 w-auto" loading="eager" />
        </Link>
        <nav className="hidden items-stretch md:flex" aria-label="Principal">
          {itens.map(([h, t]) => (
            <Link key={h} href={h} aria-current={ativo(h) ? "page" : undefined}
              className="largo foco-dentro flex -skew-x-12 items-center px-5 font-semibold transition-colors duration-150 hover:bg-piso aria-[current=page]:bg-azul">
              <span className="skew-x-12">{t}</span>
            </Link>
          ))}
          <a href={zap} target="_blank" rel="noopener noreferrer" className="botao botao-tinta corte my-2 ml-5 !min-h-0"><Zap /> WhatsApp</a>
        </nav>
        <button className="-mr-2 flex w-12 items-center justify-center md:hidden" aria-expanded={aberto} aria-controls="menu" aria-label={aberto ? "Fechar menu" : "Abrir menu"} onClick={() => setAberto(!aberto)}>
          {aberto ? <Fechar /> : <Menu />}
        </button>
      </div>
      <nav id="menu" hidden={!aberto} aria-label="Menu" className="absolute inset-x-0 top-full border-t border-linha bg-papel pb-6 shadow-[0_24px_32px_-16px_#0b1b2640] md:hidden">
        {itens.map(([h, t]) => (
          <Link key={h} href={h} onClick={() => setAberto(false)} aria-current={ativo(h) ? "page" : undefined} className="titulo block border-b border-linha px-5 py-4 text-2xl aria-[current=page]:bg-azul">{t}</Link>
        ))}
        <div className="px-5 pt-5"><a href={zap} target="_blank" rel="noopener noreferrer" className="botao botao-tinta corte w-full"><Zap /> Chamar no WhatsApp</a></div>
      </nav>
    </header>
  );
}
