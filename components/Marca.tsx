import { caminho } from "@/lib/base";
import logos from "@/lib/logos.json";

const L = logos as Record<string, { src: string; proporcao: number }>;

/** Logo na cor do texto (currentColor). Sem logo, mostra o nome. */
export default function Marca({ marca, altura = 24, comNome = false }: { marca: string; altura?: number; comNome?: boolean }) {
  const l = L[marca];
  if (!l) return comNome ? null : <span className="largo font-bold">{marca}</span>;
  const s = `url("${caminho(l.src)}") center / contain no-repeat`;
  return <span aria-hidden className="inline-block shrink-0 bg-current" style={{ width: altura * l.proporcao, height: altura, mask: s, WebkitMask: s }} />;
}
