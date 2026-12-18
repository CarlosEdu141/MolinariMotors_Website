import { siInstagram, siTiktok, siWhatsapp, siYoutube } from "simple-icons";
import { empresa } from "@/lib/dados";

const redes = [
  ["Instagram", empresa.redes.instagram, siInstagram.path],
  ["YouTube", empresa.redes.youtube, siYoutube.path],
  ["TikTok", empresa.redes.tiktok, siTiktok.path],
  ["WhatsApp", empresa.whatsapp, siWhatsapp.path],
];

export default function Redes({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-2 ${className}`} aria-label="Redes sociais">
      {redes.map(([n, href, d]) => (
        <li key={n}>
          <a href={href} target="_blank" rel="noopener noreferrer" aria-label={n} title={n}
            className="corte flex size-12 items-center justify-center bg-white/10 text-white transition-[background-color,color,transform] duration-200 hover:-translate-y-0.5 hover:bg-azul hover:text-tinta focus-visible:outline-azul">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden><path d={d} /></svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
