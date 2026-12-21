"use client";
import { base } from "@/lib/base";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { corFamilia as HEX, empresa, nome, pintura, reais, type Veiculo } from "@/lib/dados";
import { useFavoritos } from "@/lib/favoritos";
import Cartao from "./Cartao";
import Marca from "./Marca";
import { Coracao, Filtro, Zap } from "./icones";

const PRECOS = [200000, 250000, 350000, 500000, 750000];
const KMS = [10000, 25000, 50000];
const limpa = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const FILTROS = ["marca", "cor", "pintura", "preco", "km", "eletrificado"];

/** Os filtros ficam no endereço, para o link filtrado poder ser compartilhado. */
export default function Estoque({ veiculos, marcas, cores }: { veiculos: Veiculo[]; marcas: [string, number][]; cores: string[] }) {
  const q = useSearchParams();
  const favoritos = useFavoritos();
  const [aberto, setAberto] = useState(false);
  const [busca, setBusca] = useState(q.get("busca") ?? "");
  const g = (k: string) => q.get(k) ?? "";
  const muda = (k: string, v: string) => {
    const n = new URLSearchParams(location.search);
    if (v) n.set(k, v); else n.delete(k);
    history.replaceState(null, "", n.size ? `?${n}` : location.pathname);
  };
  const limpar = () => { setBusca(""); history.replaceState(null, "", location.pathname); };
  const soFavoritos = !!g("favoritos");

  const termos = limpa(busca).split(/\s+/).filter(Boolean);
  const lista = veiculos.filter((v) =>
    (!soFavoritos || favoritos.includes(v.slug)) &&
    (!g("pintura") || pintura(v) === g("pintura")) &&
    (!g("marca") || v.marca === g("marca")) && (!g("cor") || v.corFamilia === g("cor")) &&
    (!g("preco") || v.preco <= +g("preco")) && (!g("km") || (v.km !== null && v.km <= +g("km"))) &&
    (!g("eletrificado") || v.eletrificado) &&
    termos.every((t) => limpa(`${nome(v)} ${v.ano} ${v.cor}`).includes(t)));
  const ord = g("ordem");
  if (ord === "menor") lista.sort((a, b) => a.preco - b.preco);
  if (ord === "maior") lista.sort((a, b) => b.preco - a.preco);
  if (ord === "novo") lista.sort((a, b) => b.ano - a.ano);
  if (ord === "km") lista.sort((a, b) => (a.km ?? Infinity) - (b.km ?? Infinity));

  const ativos = FILTROS.filter(g).length;
  const mostraFiltros = () => {
    if (matchMedia("(min-width: 48rem)").matches) document.getElementById("filtros")?.scrollIntoView({ behavior: "smooth", block: "center" });
    else setAberto(!aberto);
  };
  const salvos = veiculos.filter((v) => favoritos.includes(v.slug));
  const enviar = () => {
    const texto = `Olá! Separei estes carros no site da Molinari Motors:\n\n${salvos.map((v) => `• ${nome(v)} ${v.ano}, ${reais(v.preco)}\n${location.origin}${base}/carro/${v.slug}`).join("\n\n")}`;
    window.open(`${empresa.whatsapp}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
  };

  const chip = "largo foco-dentro min-h-11 -skew-x-12 bg-piso px-4 font-semibold transition-colors duration-150 hover:bg-linha aria-pressed:bg-azul";
  const rot = "mb-2 block font-semibold";
  const contagem = lista.length === 1 ? "1 carro" : `${lista.length} carros`;

  return (
    <>
      <div className="sticky top-16 z-30 border-b border-linha bg-papel/95 backdrop-blur-md">
        <div className="pagina flex flex-wrap items-center gap-2 py-3 md:flex-nowrap md:gap-3">
          <label className="w-full md:max-w-md md:flex-1"><span className="sr-only">Buscar</span>
            <input type="search" className="campo" placeholder="Buscar: Macan, M Sport, 2024…" value={busca} onChange={(e) => { setBusca(e.target.value); muda("busca", e.target.value); }} /></label>
          <label className="min-w-0 flex-1 md:w-52 md:flex-none"><span className="sr-only">Ordenar por</span>
            <select className="campo" value={ord} onChange={(e) => muda("ordem", e.target.value)}>
              <option value="">Ordenar</option><option value="menor">Menor preço</option><option value="maior">Maior preço</option><option value="novo">Mais novo</option><option value="km">Menor km</option>
            </select></label>
          <button className="botao botao-tinta corte !px-4" aria-expanded={aberto} aria-controls="filtros" onClick={mostraFiltros}><Filtro /> Filtros{ativos ? ` (${ativos})` : ""}</button>
          <button aria-pressed={soFavoritos} onClick={() => muda("favoritos", soFavoritos ? "" : "1")} aria-label={`Ver só favoritos (${favoritos.length})`}
            className="botao corte bg-piso !px-4 aria-pressed:bg-[#d8121f] aria-pressed:text-white"><Coracao cheio={soFavoritos} /> {favoritos.length}</button>
          <p aria-live="polite" className="largo ml-auto hidden whitespace-nowrap text-lg font-semibold md:block">{contagem}</p>
        </div>
      </div>

      <div className="bg-papel">
        <div id="filtros" className={`pagina ${aberto ? "grid" : "hidden"} gap-6 pb-8 pt-6 md:grid`}>
          <div role="group" aria-label="Marca" className="flex flex-wrap gap-1.5 pl-1.5">
            {marcas.map(([m, n]) => (
              <button key={m} className={chip} aria-pressed={g("marca") === m} onClick={() => muda("marca", g("marca") === m ? "" : m)}>
                <span className="flex skew-x-12 items-center gap-2"><Marca marca={m} altura={18} comNome />{m} <span className="font-normal">{n}</span></span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-end gap-x-6 gap-y-4">
            <label className="w-full sm:w-48"><span className={rot}>Preço</span>
              <select className="campo" value={g("preco")} onChange={(e) => muda("preco", e.target.value)}><option value="">Qualquer preço</option>{PRECOS.map((x) => <option key={x} value={x}>Até R$ {x / 1000} mil</option>)}</select></label>
            <label className="w-full sm:w-48"><span className={rot}>Quilometragem</span>
              <select className="campo" value={g("km")} onChange={(e) => muda("km", e.target.value)}><option value="">Qualquer km</option>{KMS.map((x) => <option key={x} value={x}>Até {x / 1000} mil km</option>)}</select></label>
            <div role="group" aria-label="Cor"><span className={rot}>Cor{g("cor") && `: ${g("cor").toLowerCase()}`}</span>
              <div className="flex gap-1.5 px-1.5">
                {cores.map((c) => (
                  <button key={c} aria-label={c} title={c} aria-pressed={g("cor") === c} onClick={() => muda("cor", g("cor") === c ? "" : c)} style={{ background: HEX[c] ?? "#8a949a" }}
                    className="h-11 w-9 -skew-x-12 border border-apoio/50 sm:w-11 aria-pressed:outline-3 aria-pressed:outline-offset-2 aria-pressed:outline-azul-fundo" />
                ))}
              </div></div>
            <label className="flex min-h-12 items-center gap-3 font-semibold"><input type="checkbox" className="size-6 accent-azul-fundo" checked={!!g("eletrificado")} onChange={(e) => muda("eletrificado", e.target.checked ? "1" : "")} /> Só híbridos e elétricos</label>
          </div>
        </div>
      </div>

      <div className="pagina py-8 md:py-10">
        <div className="mb-5 flex min-h-11 flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <p className="largo text-lg font-semibold md:sr-only">{contagem}</p>
          {g("pintura") && <button onClick={() => muda("pintura", "")} aria-label={`Remover filtro de pintura ${g("pintura")}`} className="largo inline-flex min-h-11 -skew-x-12 items-center gap-2 bg-tinta px-4 font-semibold text-white"><span className="skew-x-12">Pintura: {g("pintura")} ✕</span></button>}
          {soFavoritos && salvos.length > 0 && <button onClick={enviar} className="botao botao-azul corte"><Zap /> Enviar meus favoritos pelo WhatsApp</button>}
          {(ativos > 0 || busca || soFavoritos) && <button onClick={limpar} className="ml-auto min-h-11 font-semibold text-azul-fundo underline underline-offset-4">Limpar filtros</button>}
        </div>
        {lista.length ? (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">{lista.map((v, i) => <li key={v.slug} className="grid"><Cartao v={v} prioridade={i < 3} /></li>)}</ul>
        ) : soFavoritos && !favoritos.length ? (
          <div className="corte-g bg-papel p-8 md:p-12">
            <p className="titulo text-2xl">Você ainda não salvou nenhum carro</p>
            <p className="mt-3 max-w-[60ch] text-lg text-apoio">Toque no coração de um carro para guardá-lo aqui. Depois, envie a lista para um consultor pelo WhatsApp.</p>
          </div>
        ) : (
          <div className="corte-g bg-papel p-8 md:p-12">
            <p className="titulo text-2xl">Nenhum carro com esses filtros</p>
            <p className="mt-3 max-w-[60ch] text-lg text-apoio">Tente aumentar o preço ou a quilometragem, ou limpe os filtros para ver o estoque inteiro.</p>
          </div>
        )}
      </div>
    </>
  );
}
