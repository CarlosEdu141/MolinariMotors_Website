import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { siInstagram } from "simple-icons";
import Formulario from "@/components/Formulario";
import { Seta, Zap } from "@/components/icones";
import { empresa } from "@/lib/dados";
import sobre from "@/lib/sobre.json";

export const metadata: Metadata = { title: "Contato", description: `Fale com a Molinari Motors: ${empresa.telefone}. ${empresa.endereco}.` };

const tel = `tel:+${empresa.telefone.replace(/\D/g, "")}`;
const ic = { size: 26, strokeWidth: 1.8, "aria-hidden": true } as const;
const atalhos = [
  { href: empresa.whatsapp, rotulo: "WhatsApp", valor: "Resposta mais rápida", icone: <Zap />, destaque: true, fora: true },
  { href: tel, rotulo: "Ligar", valor: empresa.telefone, icone: <Phone {...ic} /> },
  { href: `mailto:${empresa.email}`, rotulo: "E-mail", valor: empresa.email, icone: <Mail {...ic} /> },
  { href: empresa.redes.instagram, rotulo: "Instagram", valor: "Estoque e novidades", fora: true,
    icone: <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden><path d={siInstagram.path} /></svg> },
];

export default function Pagina() {
  const f = sobre.contato;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-tinta text-white">
        <Image src={f.src} alt="" fill priority sizes="100vw" className="-z-10 object-cover object-[60%_55%]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0b1b26f2_0%,#0b1b26b3_50%,#0b1b2640_100%)] md:bg-[linear-gradient(100deg,#0b1b26f2_0%,#0b1b26cc_40%,#0b1b2626_75%)]" />
        <div className="pagina flex min-h-[340px] flex-col justify-end pb-12 pt-24 md:min-h-[440px] md:pb-16">
          <p className="largo text-sm font-bold uppercase tracking-[0.14em] text-azul">Contato</p>
          <h1 className="titulo mt-3 max-w-[14ch] text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.95]">Fale com a Molinari</h1>
          <p className="mt-5 max-w-[46ch] text-lg text-[#d6e3ea] md:text-xl">Atendimento de {empresa.atendimento.toLowerCase()}, na loja em Goiânia ou on-line para todo o Brasil.</p>
        </div>
      </section>

      <div className="pagina relative z-10 -mt-8 md:-mt-10">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {atalhos.map((a) => (
            <li key={a.rotulo} className="grid">
              <a href={a.href} {...(a.fora ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className={`atalho corte-g group flex min-w-0 items-center gap-4 p-5 shadow-[0_10px_30px_#0b1b2622] transition-transform duration-200 active:scale-[0.98] ${a.destaque ? "bg-azul text-tinta" : "bg-papel"}`}>
                <span className={`flex size-12 shrink-0 items-center justify-center ${a.destaque ? "bg-tinta text-azul" : "bg-piso text-azul-fundo"} [&_svg]:size-6`}>{a.icone}</span>
                <span className="min-w-0 flex-1">
                  <span className="largo block text-lg font-bold">{a.rotulo}</span>
                  <span className={`block truncate ${a.destaque ? "text-tinta/80" : "text-apoio"}`}>{a.valor}</span>
                </span>
                <span className="transition-transform duration-200 group-hover:translate-x-1"><Seta /></span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="pagina grid gap-10 py-12 md:py-16 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
        <Formulario whatsapp={empresa.whatsapp} />
        <aside className="grid content-start gap-6">
          <div className="corte-g bg-papel p-6 sm:p-8">
            <h2 className="titulo text-2xl">Visite a loja</h2>
            <p className="mt-4 flex gap-3 text-lg"><MapPin size={22} strokeWidth={1.8} className="mt-1 shrink-0 text-azul-fundo" aria-hidden />{empresa.endereco}</p>
            <p className="mt-3 text-apoio">Atendimento de {empresa.atendimento.toLowerCase()}. Para ver um carro específico, combine antes pelo WhatsApp.</p>
            <a href={empresa.mapa} target="_blank" rel="noopener noreferrer" className="botao botao-tinta corte mt-6">Como chegar <Seta /></a>
          </div>
          <div className="corte-g relative aspect-[4/3] overflow-hidden">
            <Image src={sobre.fachada.src} alt="Porsche 911 azul na Molinari Motors, com a bandeira da loja ao fundo" fill sizes="(min-width:1024px) 35vw, 100vw" className="object-cover" />
          </div>
        </aside>
      </div>
    </>
  );
}
