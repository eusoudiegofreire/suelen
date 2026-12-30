"use client";

/**
 * Abertura de /preenchimento-labial: um plano so, guiado pela rolagem.
 *
 * A foto comeca inteira, a camera chega aos labios, tudo perde a cor menos
 * eles, e as linhas mostram o que e observado na avaliacao. As imagens vem de
 * scripts/cena-labial.mjs; as coordenadas do SVG sao pixels da foto original.
 *
 * Com "reduzir movimento" ligado, nada fica preso: a abertura e as etapas
 * viram uma pagina comum (ver o modulo CSS).
 */
import { useEffect, useRef } from "react";
import { WhatsappCta } from "../ui/Primitives";
import s from "./labial.module.css";

const IMG = "/cena-labial/";

const CONTORNO =
  "M1660 3094C1705 3075 1755 3046 1800 3025C1835 3011 1875 3008 1900 3010C1918 3014 1936 3020 1955 3016C1985 3005 2020 2986 2055 2977C2120 2965 2210 2965 2300 2970C2350 2969 2400 2961 2436 2950C2412 2985 2397 3040 2375 3110C2355 3155 2325 3185 2300 3200C2235 3252 2170 3292 2100 3326C2060 3345 2030 3349 1990 3349C1940 3350 1885 3338 1850 3323C1775 3288 1735 3230 1710 3190C1690 3150 1690 3125 1660 3094Z";
const MEIO =
  "M1660 3094C1705 3116 1790 3134 1880 3138C1950 3137 2010 3124 2060 3110C2130 3088 2220 3058 2290 3035C2350 3008 2400 2975 2436 2950";

const ETAPAS = [
  {
    nome: "Contorno",
    titulo: "Primeiro, o desenho.",
    texto:
      "A Dra. Suelen observa o contorno e a definição dos seus lábios como eles são hoje.",
  },
  {
    nome: "Proporção",
    titulo: "Depois, o equilíbrio.",
    texto:
      "O lábio de cima e o de baixo são vistos em relação um ao outro. O volume é planejado conforme a sua anatomia.",
  },
  {
    nome: "Rosto",
    titulo: "Então, o rosto inteiro.",
    texto:
      "Os lábios são avaliados junto com o restante do rosto, para que o resultado converse com os seus traços.",
  },
  {
    nome: "Você",
    titulo: "E o que você quer.",
    texto:
      "O resultado que você deseja e o que deseja evitar fazem parte do planejamento.",
  },
] as const;

/** Inicio de cada etapa no progresso 0..1 da cena. */
const INICIOS = [0.1, 0.36, 0.58, 0.8] as const;

const limitar = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const suave = (a: number, b: number, v: number) => {
  const t = limitar((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export function CenaLabial({ mensagem }: { mensagem: string }) {
  const secao = useRef<HTMLElement>(null);
  const palco = useRef<HTMLDivElement>(null);
  const camera = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const sec = secao.current;
    const pal = palco.current;
    const cam = camera.current;
    if (!sec || !pal || !cam) return;

    const reduzir = window.matchMedia("(prefers-reduced-motion: reduce)");
    let alvo = 0;
    let atual = -1;
    let quadro = 0;
    let etapaAnterior = -2;
    const blocos = pal.querySelectorAll<HTMLElement>("[data-etapa]");
    const marcas = pal.querySelectorAll<HTMLElement>("[data-marca]");

    const desenhar = (p: number) => {
      const W = pal.clientWidth;
      const H = pal.clientHeight;
      const w = cam.offsetWidth;
      const h = cam.offsetHeight;
      const x0 = cam.offsetLeft;
      const y0 = cam.offsetTop;
      const estreito = window.matchMedia("(max-width: 899px)").matches;

      // Centro dos labios dentro do quadro (ver scripts/cena-labial.mjs)
      const lx = w * (estreito ? (2045 - 350) / 3300 : (2045 + 3644) / 7644);
      const ly = h * (estreito ? (3150 + 450) / 5550 : (3150 + 250) / 4300);

      const zoom = suave(0.02, 0.22, p) - suave(0.55, 0.68, p);
      const fim = suave(0.8, 1, p);
      const escala = mix(1, estreito ? 2.3 : 2.9, zoom) + 0.07 * fim;

      // Onde os labios devem parar na tela durante o zoom
      const px = mix(x0 + lx, W * (estreito ? 0.5 : 0.69), zoom);
      const py = mix(y0 + ly, H * (estreito ? 0.33 : 0.5), zoom);
      let tx = px - x0 - lx * escala;
      let ty = py - y0 - ly * escala;
      // A imagem nunca pode mostrar a propria borda
      tx = limitar(tx, W - x0 - w * escala, -x0);
      ty = estreito
        ? Math.min(ty, -y0)
        : limitar(ty, H - y0 - h * escala, -y0);
      cam.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${escala})`;

      const v = (nome: string, valor: number) =>
        pal.style.setProperty(nome, valor.toFixed(4));
      // Tamanho de 1px de tela em unidades da foto: linhas sempre finas
      v("--px", (estreito ? 3300 : 7644) / (w * escala));
      v("--zoom", zoom);
      v("--sem-cor", suave(0.09, 0.22, p) - suave(0.8, 0.9, p));
      v("--abertura", 1 - suave(0.02, 0.075, p));
      v("--contorno", suave(0.17, 0.32, p));
      v("--contorno-op", 1 - 0.6 * suave(0.36, 0.44, p) - 0.4 * suave(0.78, 0.84, p));
      v("--prop", suave(0.38, 0.5, p));
      v("--prop-op", 1 - suave(0.54, 0.58, p));
      v("--rosto", suave(0.62, 0.76, p));
      v("--rosto-op", 1 - suave(0.79, 0.84, p));

      let etapa = -1;
      INICIOS.forEach((ini, i) => {
        if (p >= ini) etapa = i;
        const fimEtapa = INICIOS[i + 1] ?? 1.02;
        marcas[i]?.style.setProperty(
          "--cheio",
          limitar((p - ini) / (fimEtapa - ini)).toFixed(3),
        );
      });
      if (etapa !== etapaAnterior) {
        etapaAnterior = etapa;
        blocos.forEach((b) => {
          b.dataset.ativo = String(Number(b.dataset.etapa) === etapa);
        });
      }
    };

    const passo = () => {
      quadro = 0;
      const dif = alvo - atual;
      atual = Math.abs(dif) < 0.0004 ? alvo : atual + dif * 0.14;
      desenhar(atual);
      if (atual !== alvo) quadro = requestAnimationFrame(passo);
    };

    const medir = () => {
      if (reduzir.matches) return;
      const r = sec.getBoundingClientRect();
      alvo = limitar(-r.top / Math.max(1, r.height - pal.clientHeight));
      if (atual < 0) atual = alvo;
      if (!quadro) quadro = requestAnimationFrame(passo);
    };
    const redimensionar = () => {
      if (reduzir.matches) {
        cam.style.transform = "";
        return;
      }
      medir();
      desenhar(Math.max(0, atual));
    };

    redimensionar();
    window.addEventListener("scroll", medir, { passive: true });
    window.addEventListener("resize", redimensionar);
    reduzir.addEventListener("change", redimensionar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("scroll", medir);
      window.removeEventListener("resize", redimensionar);
      reduzir.removeEventListener("change", redimensionar);
    };
  }, []);

  return (
    <section
      ref={secao}
      id="cena"
      aria-labelledby="hero-titulo"
      className={`${s.cena} on-dark`}
    >
      <div ref={palco} className={s.palco}>
        <div ref={camera} className={s.camera}>
          {/* As imagens ja saem do script no tamanho e formato finais */}
          <picture>
            <source media="(max-width: 899px)" srcSet={`${IMG}retrato-alto.webp`} />
            { }
            <img
              src={`${IMG}retrato-largo.webp`}
              alt="Retrato da Dra. Suelen Paranho, cirurgiã-dentista."
              fetchPriority="high"
              className={s.cheia}
            />
          </picture>
          <picture>
            <source media="(max-width: 899px)" srcSet={`${IMG}retrato-alto-cinza.webp`} />
            { }
            <img src={`${IMG}retrato-largo-cinza.webp`} alt="" className={`${s.cheia} ${s.cinza}`} />
          </picture>

          <div className={s.janela}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}boca.webp`} alt="" className={`${s.cheia} ${s.boca}`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}boca-cinza.webp`} alt="" className={`${s.cheia} ${s.bocaCinza}`} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={`${IMG}labios.webp`} alt="" className={`${s.cheia} ${s.labios}`} />
            <svg viewBox="1200 2300 1700 1600" aria-hidden="true" className={s.linhas}>
              <g className={s.gContorno}>
                <path d={CONTORNO} pathLength={1} />
                <path d={MEIO} pathLength={1} />
              </g>
              <g className={s.gProp}>
                <path d="M1560 3032L2560 2847" pathLength={1} />
                <path d="M1560 3190L2560 3005" pathLength={1} />
                <path d="M1560 3432L2560 3247" pathLength={1} />
                <path d="M2520 2862L2549 3000" pathLength={1} className={s.barra} />
                <path d="M2552 3014L2594 3233" pathLength={1} className={s.barra} />
              </g>
              <g className={s.gRosto}>
                <path d="M1632 1230L2134 3790" pathLength={1} />
                <path d="M1020 2262L2780 1896" pathLength={1} />
                <path d="M1240 2912L2800 2612" pathLength={1} />
                <path d="M1240 3212L2800 2902" pathLength={1} />
              </g>
            </svg>
          </div>
        </div>
        <div aria-hidden="true" className={s.sombra} />

        <div className={s.conteudo}>
          <div className={s.abertura}>
            <h1 id="hero-titulo">
              Preenchimento labial <span>que respeita os seus traços</span>
            </h1>
            <p>
              Contorno, definição e volume pensados para o seu rosto, em
              Ariquemes–RO.
            </p>
            <div className={s.acoes}>
              <WhatsappCta message={mensagem} className="rounded-full px-8">
                Agendar minha avaliação
              </WhatsappCta>
              <a href="#resultado">Ver um resultado real</a>
            </div>
            <p className={s.assinatura}>
              Dra. Suelen Paranho, especialista em Harmonização Orofacial.{" "}
              <span className="whitespace-nowrap">CRO-RO 3294</span>
            </p>
          </div>

          <h2 className="sr-only">O que é observado na avaliação dos lábios</h2>
          {ETAPAS.map((e, i) => (
            <div key={e.nome} data-etapa={i} data-ativo="false" className={s.etapa}>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
              {i === ETAPAS.length - 1 && (
                <WhatsappCta message={mensagem} className="mt-8 rounded-full px-8">
                  Contar o que eu quero
                </WhatsappCta>
              )}
            </div>
          ))}
        </div>

        <div aria-hidden="true" className={s.trilha}>
          {ETAPAS.map((e) => (
            <span key={e.nome} data-marca="" className={s.marca}>
              {e.nome}
            </span>
          ))}
          <small>Linhas ilustrativas. A indicação só é definida na avaliação presencial.</small>
        </div>
      </div>
    </section>
  );
}
