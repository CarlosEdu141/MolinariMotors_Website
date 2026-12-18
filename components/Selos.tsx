import type { Selo } from "@/lib/dados";

const COR: Record<Selo, string> = {
  "Edição limitada": "bg-tinta text-white",
  "Baixa km": "bg-azul text-tinta",
  "Híbrido/Elétrico": "bg-[#c9f26b] text-tinta",
  Blindado: "bg-papel text-tinta",
};

export default function Selos({ lista, className = "" }: { lista: Selo[]; className?: string }) {
  if (!lista.length) return null;
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`} aria-label="Destaques">
      {lista.map((s) => <li key={s} className={`largo -skew-x-12 px-2.5 py-1 text-sm font-bold shadow-[0_2px_8px_#0b1b2633] ${COR[s]}`}><span className="block skew-x-12">{s}</span></li>)}
    </ul>
  );
}
