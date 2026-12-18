// Logos das marcas em public/marcas. Simple Icons (CC0); Mercedes e Land Rover vêm do site antigo do cliente.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import * as si from "simple-icons";

const PUB = path.resolve(import.meta.dirname, "../public/marcas");
const SITE = path.resolve(import.meta.dirname, "../../midia/site");
fs.mkdirSync(PUB, { recursive: true });
const icones = { BMW: si.siBmw, Porsche: si.siPorsche, RAM: si.siRam, Audi: si.siAudi, MINI: si.siMini, Ford: si.siFord, Hyundai: si.siHyundai, Kia: si.siKia, Volkswagen: si.siVolkswagen };
const mapa = {};
for (const [m, i] of Object.entries(icones)) {
  fs.writeFileSync(path.join(PUB, i.slug + ".svg"), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="${i.path}"/></svg>`);
  mapa[m] = { src: `/marcas/${i.slug}.svg`, proporcao: 1 };
}
for (const [m, f, slug] of [["Mercedes-Benz", "Design_sem_nome_-_2026-04-01T121323.040.png", "mercedes"], ["Land Rover", "pngkey.com-land-rover-logo-png-1391291.png", "landrover"]]) {
  const info = await sharp(path.join(SITE, f)).trim().resize({ height: 160 }).png().toFile(path.join(PUB, slug + ".png"));
  mapa[m] = { src: `/marcas/${slug}.png`, proporcao: +(info.width / info.height).toFixed(2) };
}
fs.writeFileSync(path.resolve(import.meta.dirname, "../lib/logos.json"), JSON.stringify(mapa, null, 1));
console.log(mapa);
