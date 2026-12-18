"use client";
import { useRef } from "react";
import { resumoTroca, salvaTroca, useTroca, type CarroTroca } from "@/lib/troca";
import { Fechar, Troca as Icone } from "./icones";

/** Botão "Tenho um carro na troca": abre um popup (tela cheia no celular) e salva os dados no navegador. */
export default function Troca() {
  const dlg = useRef<HTMLDialogElement>(null);
  const troca = useTroca();
  const abre = () => dlg.current?.showModal();
  const salvar = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as Record<keyof CarroTroca, string>;
    salvaTroca({ marca: d.marca.trim(), modelo: d.modelo.trim(), ano: d.ano.trim(), km: d.km.trim(), descricao: d.descricao.trim() });
    dlg.current?.close();
  };
  const rot = "mb-2 block font-semibold";
  const link = "inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-linha decoration-2 underline-offset-4 transition-colors duration-150 hover:decoration-azul";
  return (
    <>
      {troca ? (
        <div className="mt-5 border border-linha bg-piso p-4">
          <p className="text-sm font-semibold text-apoio">Seu carro na troca</p>
          <p className="largo mt-1 font-bold">{resumoTroca(troca)}</p>
          <p className="mt-1 text-sm text-apoio">Vai junto quando você chamar no WhatsApp.</p>
          <div className="mt-1 flex gap-5">
            <button onClick={abre} className={link}>Editar</button>
            <button onClick={() => salvaTroca(null)} className={link}>Remover</button>
          </div>
        </div>
      ) : (
        <button onClick={abre} className={`${link} mt-2`}><Icone /> Tenho um carro na troca</button>
      )}

      <dialog ref={dlg} aria-labelledby="troca-titulo" onClick={(e) => { if (e.target === dlg.current) dlg.current.close(); }}
        className="troca m-0 h-dvh max-h-none w-screen max-w-none bg-papel p-0 text-tinta backdrop:bg-tinta/70 backdrop:backdrop-blur-sm md:m-auto md:h-auto md:max-h-[90dvh] md:max-w-xl md:corte-g">
        <form key={JSON.stringify(troca)} onSubmit={salvar} className="flex min-h-full flex-col md:min-h-0">
          <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-linha bg-papel py-4 pl-5 md:pl-8 md:pt-6">
            <div>
              <h2 id="troca-titulo" className="titulo text-2xl md:text-3xl">Seu carro na troca</h2>
              <p className="mt-1 text-apoio">O avaliador recebe estes dados junto com a sua mensagem.</p>
            </div>
            <button type="button" onClick={() => dlg.current?.close()} aria-label="Fechar" className="foco-dentro flex size-12 shrink-0 items-center justify-center hover:bg-piso"><Fechar /></button>
          </div>
          <div className="grid flex-1 content-start gap-5 p-5 sm:grid-cols-2 md:flex-none md:p-8">
            <label><span className={rot}>Marca</span><input name="marca" required maxLength={40} defaultValue={troca?.marca} placeholder="Ex.: BMW" autoComplete="off" className="campo" /></label>
            <label><span className={rot}>Modelo</span><input name="modelo" required maxLength={60} defaultValue={troca?.modelo} placeholder="Ex.: 320i M Sport" autoComplete="off" className="campo" /></label>
            <label><span className={rot}>Ano</span><input name="ano" required inputMode="numeric" pattern="(19|20)[0-9]{2}" maxLength={4} defaultValue={troca?.ano} placeholder="2021" className="campo" /></label>
            <label><span className={rot}>Quilometragem</span><input name="km" required inputMode="numeric" pattern="[0-9.]{1,9}" maxLength={9} defaultValue={troca?.km} placeholder="35000" className="campo" /></label>
            <label className="sm:col-span-2"><span className={rot}>Descrição <span className="font-normal text-apoio">(opcional)</span></span>
              <textarea name="descricao" rows={4} maxLength={600} defaultValue={troca?.descricao} placeholder="Cor, revisões, opcionais, detalhes de pintura…" className="campo resize-y" /></label>
          </div>
          <div className="sticky bottom-0 border-t border-linha bg-papel p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] md:px-8 md:pb-8">
            <button className="botao botao-azul corte w-full sm:w-auto">Salvar carro da troca</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
