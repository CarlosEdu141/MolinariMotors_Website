import Image from "next/image";
import { empresa } from "@/lib/dados";
import { Play } from "./icones";

const frase = (t: string) => {
  if (/[a-z]{3}/.test(t)) return t.replace("no meso dia", "no mesmo dia");
  const s = t.toLowerCase().replace(/\b(bmw|m2|sp)\b/g, (m) => m.toUpperCase()).replace("r$", "R$").replace("goiânia", "Goiânia");
  return s[0].toUpperCase() + s.slice(1);
};

export default function Videos({ limite }: { limite?: number }) {
  return (
    <ul className="grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-6">
      {empresa.videosYoutube.slice(0, limite).map((v, i) => (
        <li key={v.id} className={i === 0 ? "sm:col-span-2 lg:col-span-4 lg:row-span-2" : i < 3 ? "lg:col-span-2" : "lg:col-span-3"}>
          <a href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer" className="cartao group block">
            <span className="corte relative block aspect-video overflow-hidden bg-linha">
              <Image src={`/videos/${v.id}.webp`} alt="" fill sizes={i === 0 ? "(max-width:1024px) 100vw, 66vw" : "(max-width:640px) 100vw, 50vw"} className="object-cover" />
              <span className="absolute bottom-0 left-0 flex size-13 items-center justify-center bg-papel transition-colors duration-150 group-hover:bg-azul"><Play /></span>
            </span>
            <span className={`mt-3 block font-semibold leading-snug ${i === 0 ? "largo text-xl md:text-2xl" : "text-lg"}`}>{frase(v.titulo)}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
