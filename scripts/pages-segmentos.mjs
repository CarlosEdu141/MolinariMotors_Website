// Depois do export: o Next grava os arquivos de navegação em pastas (__next.carro/$d$slug/__PAGE__.txt),
// mas o navegador os pede com nome achatado (__next.carro.$d$slug.__PAGE__.txt). Hospedagens estáticas
// como o GitHub Pages não fazem essa tradução, então copiamos cada arquivo também com o nome achatado.
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(import.meta.dirname, "../out");
let n = 0;
const arquivos = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? arquivos(path.join(d, e.name)) : [path.join(d, e.name)]));
const varre = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = path.join(d, e.name);
    if (e.name.startsWith("__next.")) {
      for (const f of arquivos(p)) {
        const plano = path.join(d, [e.name, ...path.relative(p, f).split(path.sep)].join("."));
        if (!fs.existsSync(plano)) { fs.copyFileSync(f, plano); n++; }
      }
    } else varre(p);
  }
};
varre(OUT);
console.log(`segmentos: ${n} arquivos copiados com nome achatado`);
