"use client";
import { useState } from "react";
import { resumoTroca, salvaTroca, textoTroca, useTroca } from "@/lib/troca";
import { Zap } from "./icones";

const ASSUNTOS = [
  ["comprar", "Quero comprar", "Tenho interesse em comprar um carro."],
  ["troca", "Vender ou trocar meu carro", "Quero vender ou dar meu carro na troca."],
  ["financiamento", "Financiamento", "Quero saber sobre financiamento."],
  ["outro", "Outro assunto", ""],
] as const;
type Assunto = (typeof ASSUNTOS)[number][0];

/** Sem servidor: monta a mensagem e abre o WhatsApp para a pessoa enviar. */
export default function Formulario({ whatsapp }: { whatsapp: string }) {
  const [assunto, setAssunto] = useState<Assunto>("comprar");
  const troca = useTroca();
  const ehTroca = assunto === "troca";

  const enviar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const t = (k: string) => String(d.get(k) ?? "").trim();
    let carro = troca;
    if (ehTroca) {
      carro = { marca: t("marca"), modelo: t("modelo"), ano: t("ano"), km: t("km"), descricao: t("descricao") };
      salvaTroca(carro);
    }
    const intro = ASSUNTOS.find(([k]) => k === assunto)![2];
    const msg = t("mensagem");
    const texto = `Olá! Meu nome é ${t("nome")}.${intro ? ` ${intro}` : ""}${msg ? `\n\n${msg}` : ""}${ehTroca || troca ? textoTroca(carro) : ""}`;
    window.open(`${whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  };

  const rot = "mb-2 block font-semibold";
  return (
    <form onSubmit={enviar} className="corte-g grid content-start gap-6 bg-papel p-6 pb-10 sm:p-10">
      <div>
        <h2 className="titulo text-2xl md:text-3xl">Envie uma mensagem</h2>
        <p className="mt-2 text-apoio">Abrimos a conversa no WhatsApp com o texto pronto. Você confere e envia.</p>
      </div>
      <fieldset>
        <legend className={rot}>Sobre o que você quer falar?</legend>
        <div className="flex flex-wrap gap-2 pl-1.5">
          {ASSUNTOS.map(([k, rotulo]) => (
            <label key={k} className="largo flex min-h-11 cursor-pointer -skew-x-12 items-center bg-piso px-4 font-semibold transition-colors duration-150 hover:bg-linha has-checked:bg-azul has-focus-visible:outline-3 has-focus-visible:outline-azul-fundo">
              <input type="radio" name="assunto" value={k} checked={assunto === k} onChange={() => setAssunto(k)} className="sr-only" />
              <span className="skew-x-12">{rotulo}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label><span className={rot}>Seu nome</span><input name="nome" required maxLength={80} autoComplete="name" className="campo" /></label>

      {ehTroca && (
        <fieldset key={JSON.stringify(troca)} className="grid gap-5 border-l-4 border-azul bg-piso p-5 sm:grid-cols-2">
          <legend className="sr-only">Seu carro</legend>
          <p className="font-semibold sm:col-span-2">{troca ? `Usando o carro que você salvou: ${resumoTroca(troca)}. Pode alterar.` : "Conte qual é o seu carro."}</p>
          <label><span className={rot}>Marca</span><input name="marca" required maxLength={40} defaultValue={troca?.marca} placeholder="Ex.: BMW" autoComplete="off" className="campo" /></label>
          <label><span className={rot}>Modelo</span><input name="modelo" required maxLength={60} defaultValue={troca?.modelo} placeholder="Ex.: 320i M Sport" autoComplete="off" className="campo" /></label>
          <label><span className={rot}>Ano</span><input name="ano" required inputMode="numeric" pattern="(19|20)[0-9]{2}" maxLength={4} defaultValue={troca?.ano} placeholder="2021" className="campo" /></label>
          <label><span className={rot}>Quilometragem</span><input name="km" required inputMode="numeric" pattern="[0-9.]{1,9}" maxLength={9} defaultValue={troca?.km} placeholder="35000" className="campo" /></label>
          <label className="sm:col-span-2"><span className={rot}>Descrição <span className="font-normal text-apoio">(opcional)</span></span>
            <textarea name="descricao" rows={3} maxLength={600} defaultValue={troca?.descricao} placeholder="Cor, revisões, opcionais, detalhes de pintura…" className="campo resize-y" /></label>
        </fieldset>
      )}

      <label><span className={rot}>Mensagem {assunto !== "outro" && <span className="font-normal text-apoio">(opcional)</span>}</span>
        <textarea name="mensagem" required={assunto === "outro"} maxLength={1000} rows={4} className="campo resize-y" placeholder={assunto === "comprar" ? "Qual carro? Ex.: Macan GTS 2023" : ""} /></label>
      <button className="botao botao-azul corte justify-self-start max-sm:w-full"><Zap /> Continuar no WhatsApp</button>
    </form>
  );
}
