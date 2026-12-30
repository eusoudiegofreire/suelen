/**
 * Gera as imagens da cena de /preenchimento-labial em public/cena-labial/.
 *
 *   node scripts/cena-labial.mjs
 *
 * A foto nao e recortada nem dissolvida por CSS: o fundo do estudio e
 * prolongado para fora do quadro e a luz cai aos poucos ate o escuro. Por isso
 * o cabelo continua inteiro e nao existe borda entre foto e pagina.
 *
 * Todas as medidas estao em pixels da foto original (4000 x 6000).
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";

const SAIDA = "public/cena-labial";
mkdirSync(SAIDA, { recursive: true });

const suave = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const mix = (a, b, t) => a + (b - a) * t;

async function cru(entrada, w, h, borrao) {
  let s = sharp(entrada).resize(w, h).removeAlpha();
  if (borrao) s = s.blur(borrao);
  return s.raw().toBuffer();
}

/**
 * Coloca a foto dentro de um quadro maior.
 * `quadro` e a janela [x0, y0, largura, altura]; o que passa da foto e
 * preenchido com o fundo de estudio borrado da borda mais proxima.
 */
async function montar({ entrada, fw, fh, quadro, largura, limiteY, luz, tom }) {
  const [x0, y0, qw, qh] = quadro;
  const e = largura / qw;
  const W = largura;
  const H = Math.round(qh * e);
  const w = Math.round(fw * e);
  const h = Math.round(fh * e);
  const nitida = await cru(entrada, w, h);
  const macia = await cru(entrada, w, h, 64);
  const cor = Buffer.alloc(W * H * 3);
  const cinza = Buffer.alloc(W * H * 3);
  const emenda = 150 * e;

  for (let y = 0; y < H; y++) {
    const sy = y + y0 * e;
    const cy = Math.min(h - 1, Math.max(0, Math.round(sy)));
    const cyM = Math.min(Math.round(limiteY * e), cy);
    for (let x = 0; x < W; x++) {
      const sx = x + x0 * e;
      const cx = Math.min(w - 1, Math.max(0, Math.round(sx)));
      const i = (cy * w + cx) * 3;
      const m = (cyM * w + cx) * 3;
      // 0 = so fundo prolongado; 1 = foto
      const dentro =
        suave(0, emenda, sx) *
        (1 - suave(w - emenda, w, sx)) *
        suave(0, emenda, sy);
      const ox = sx / e;
      const oy = sy / e;
      const f = luz(ox, oy);
      const t = tom(f);
      const ruido = (Math.random() - 0.5) * 3;
      const px = [0, 1, 2].map(
        (c) => mix(macia[m + c], nitida[i + c], dentro) * f * t[c] + ruido,
      );
      const l = (0.3 * px[0] + 0.55 * px[1] + 0.15 * px[2]) * 0.86;
      const o = (y * W + x) * 3;
      const g = [l * 1.03, l * 0.985, l * 0.965];
      for (let c = 0; c < 3; c++) {
        cor[o + c] = Math.min(255, Math.max(0, px[c]));
        cinza[o + c] = Math.min(255, Math.max(0, g[c]));
      }
    }
  }
  return { cor, cinza, W, H };
}

const gravar = (buf, W, H, nome, q = 80) =>
  sharp(buf, { raw: { width: W, height: H, channels: 3 } })
    .webp({ quality: q, effort: 6 })
    .toFile(`${SAIDA}/${nome}.webp`);

const tomQuente = (f) => {
  const k = 1 - Math.min(1, f);
  return [1 + 0.12 * k, 1 - 0.12 * k, 1 - 0.12 * k];
};

/* ---------------------------------------------------------------- Retrato */
const RETRATO = "imagens/suelen-paranho-01.jpeg";
const base = { entrada: RETRATO, fw: 4000, fh: 6000, limiteY: 3500, tom: tomQuente };

const luzLarga = (x, y) =>
  mix(0.15, 1, suave(-2500, 1150, x) ** 3) *
  mix(0.5, 1, suave(-250, 900, y)) *
  mix(1, 0.4, suave(3300, 4050, y)) *
  mix(1, 0.7, suave(2900, 4000, x));

const luzAlta = (x, y) =>
  mix(0.35, 1, suave(350, 1150, x)) *
  mix(0.3, 1, suave(-450, 900, y)) *
  mix(1, 0.1, suave(3450, 4450, y)) *
  mix(1, 0.6, suave(2700, 3650, x));

const larga = await montar({ ...base, quadro: [-3644, -250, 7644, 4300], largura: 2560, luz: luzLarga });
await gravar(larga.cor, larga.W, larga.H, "retrato-largo");
await gravar(larga.cinza, larga.W, larga.H, "retrato-largo-cinza", 74);

const alta = await montar({ ...base, quadro: [350, -450, 3300, 5550], largura: 1170, luz: luzAlta });
await gravar(alta.cor, alta.W, alta.H, "retrato-alto");
await gravar(alta.cinza, alta.W, alta.H, "retrato-alto-cinza", 74);

/* ------------------------------------------- Recorte nitido para o zoom */
// Janela 1200..2900 x 2300..3900, a mesma do SVG das linhas.
const boca = await montar({ ...base, quadro: [1200, 2300, 1700, 1600], largura: 1360, luz: (x, y) => luzLarga(x, y) });
await gravar(boca.cor, boca.W, boca.H, "boca", 78);
await gravar(boca.cinza, boca.W, boca.H, "boca-cinza", 72);

/** Contorno dos labios tracado sobre a foto original. */
const LABIOS = [
  [1660, 3094], [1700, 3075], [1760, 3047], [1800, 3025], [1850, 3012], [1900, 3010],
  [1925, 3017], [1950, 3017], [2000, 2999], [2050, 2978], [2100, 2970], [2200, 2966],
  [2300, 2970], [2360, 2967], [2400, 2960], [2436, 2950], [2415, 2985], [2396, 3040],
  [2375, 3110], [2345, 3165], [2300, 3200], [2250, 3236], [2200, 3273], [2150, 3302],
  [2100, 3326], [2050, 3345], [2000, 3349], [1940, 3348], [1900, 3342], [1850, 3323],
  [1800, 3296], [1750, 3247], [1710, 3190], [1688, 3135],
];
const e = boca.W / 1700;
const pts = LABIOS.map(([x, y]) => `${(x - 1200) * e},${(y - 2300) * e}`).join(" ");
const mascara = await sharp(
  Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${boca.W}" height="${boca.H}"><rect width="100%" height="100%"/><polygon points="${pts}" fill="#fff"/></svg>`,
  ),
)
  .blur(3)
  .extractChannel(0)
  .raw()
  .toBuffer();
await sharp(boca.cor, { raw: { width: boca.W, height: boca.H, channels: 3 } })
  .joinChannel(mascara, { raw: { width: boca.W, height: boca.H, channels: 1 } })
  .webp({ quality: 84, alphaQuality: 90 })
  .toFile(`${SAIDA}/labios.webp`);

/* ------------------------------------------------------ Segundo retrato */
const SENTADA = "imagens/suelen-paranho-02.jpeg";
const quente = () => [1.02, 0.975, 0.935];
const b2 = { entrada: SENTADA, fw: 4236, fh: 6354, limiteY: 6300, tom: quente, luz: () => 1.06 };
const sobre = await montar({ ...b2, quadro: [0, 900, 6460, 3400], largura: 2300 });
await gravar(sobre.cor, sobre.W, sobre.H, "abordagem-larga", 80);
const sobreAlta = await montar({ ...b2, quadro: [400, 900, 3436, 3400], largura: 1100 });
await gravar(sobreAlta.cor, sobreAlta.W, sobreAlta.H, "abordagem-alta", 78);

/* ------------------------------------------- Antes e depois, alinhados */
// As duas metades foram fotografadas com alturas diferentes: o recorte
// desloca a segunda para as bocas coincidirem quando o divisor passa.
const PAR = "imagens/resultado-preenchimento-labial.jpg";
for (const [nome, left, top] of [["antes", 50, 1010], ["depois", 1512, 846]]) {
  await sharp(PAR)
    .extract({ left, top, width: 1440, height: 1700 })
    .resize({ width: 1100 })
    .webp({ quality: 82 })
    .toFile(`${SAIDA}/${nome}.webp`);
}
console.log("ok");
