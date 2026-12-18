import Link from "next/link";
import { Seta } from "@/components/icones";

export default function NaoEncontrada() {
  return (
    <div className="pagina py-24 md:py-36">
      <h1 className="titulo text-[clamp(2.25rem,5vw,4rem)]">Esta página não está mais aqui</h1>
      <p className="mt-5 max-w-[55ch] text-lg text-apoio">Se era um carro, ele pode ter saído do estoque. Veja o que está disponível agora.</p>
      <Link href="/estoque" className="botao botao-azul corte mt-8">Ver o estoque <Seta /></Link>
    </div>
  );
}
