import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { empresa } from "@/lib/dados";
import Redes from "./Redes";
import { Seta } from "./icones";

const paginas = [["/estoque", "Estoque"], ["/videos", "Vídeos"], ["/sobre", "Sobre"], ["/contato", "Contato"]];

export default function Rodape() {
  const titulo = "largo mb-4 text-sm font-bold uppercase tracking-[0.14em] text-azul";
  const item = "flex gap-3 py-1.5";
  const ic = { size: 20, strokeWidth: 1.8, className: "mt-0.5 shrink-0 text-azul", "aria-hidden": true } as const;
  return (
    <footer className="bg-tinta text-white">
      <div className="pagina grid gap-12 pb-12 pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-16 lg:pt-20">
        <div className="grid content-start gap-10 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Image src="/marca/logo-claro.webp" alt="Molinari Motors" width={640} height={187} className="h-12 w-auto" />
            <Redes className="mt-6" />
          </div>
          <div>
            <h2 className={titulo}>Contato</h2>
            <ul className="text-[#d6e3ea]">
              <li className={item}><Phone {...ic} /><a className="sublinha" href={empresa.whatsapp} target="_blank" rel="noopener noreferrer">{empresa.telefone}</a></li>
              <li className={item}><Mail {...ic} /><a className="sublinha break-all" href={`mailto:${empresa.email}`}>{empresa.email}</a></li>
              <li className={item}><Clock {...ic} /><span>Atendimento de {empresa.atendimento.toLowerCase()}</span></li>
            </ul>
          </div>
          <div>
            <h2 className={titulo}>Navegue</h2>
            <ul className="grid grid-cols-2 gap-x-6 text-[#d6e3ea] sm:grid-cols-1">
              {paginas.map(([h, t]) => <li key={h} className="py-1.5"><Link className="sublinha" href={h}>{t}</Link></li>)}
            </ul>
          </div>
        </div>

        <div>
          <h2 className={titulo}>Onde estamos</h2>
          <div className="corte-g overflow-hidden bg-[#13293a]">
            <iframe src={empresa.mapaEmbed} title="Mapa: Molinari Motors em Goiânia" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="mapa block h-72 w-full border-0 sm:h-80" />
          </div>
          <div className="mt-5 flex flex-wrap items-start justify-between gap-x-6 gap-y-4">
            <p className="flex max-w-[38ch] gap-3 text-[#d6e3ea]"><MapPin {...ic} />{empresa.endereco}</p>
            <a href={empresa.mapa} target="_blank" rel="noopener noreferrer" className="botao botao-azul corte">Como chegar <Seta /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="pagina flex flex-wrap justify-between gap-x-6 gap-y-1 py-6 text-sm text-[#a3b7c3]">
          <span>© {new Date().getFullYear()} Molinari Motors. Todos os direitos reservados.</span><span>CNPJ {empresa.cnpj}</span>
        </p>
      </div>
    </footer>
  );
}
