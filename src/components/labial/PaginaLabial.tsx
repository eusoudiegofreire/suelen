import type { Procedimento } from "@/data/procedimentos";
import { etapas } from "@/data/content";
import { siteConfig } from "@/config/site";
import { Depoimentos } from "../Depoimentos";
import { Faq } from "../Faq";
import { OutrosProcedimentos } from "../procedimento/Secoes";
import { WhatsappCta } from "../ui/Primitives";
import { Reveal } from "../ui/Reveal";
import { CenaLabial } from "./CenaLabial";
import { Comparador } from "./Comparador";
import s from "./labial.module.css";

const FRASE =
  "Você quer lábios mais definidos. Só não quer um resultado artificial, igual ao de todo mundo.";

export function PaginaLabial({ p }: { p: Procedimento }) {
  const msg = p.cta.mensagem;
  const palavras = FRASE.split(" ");

  return (
    <main id="conteudo">
      <CenaLabial mensagem={msg} />

      {/* O receio, dito em voz alta. As palavras acendem com a rolagem. */}
      <section aria-labelledby="receio" className={s.receio}>
        <h2 id="receio">
          {palavras.map((palavra, i) => (
            <span key={i} style={{ "--i": i / palavras.length } as React.CSSProperties}>
              {palavra}{" "}
            </span>
          ))}
        </h2>
        <p>
          O preenchimento labial é utilizado para melhorar contorno, definição,
          proporção e volume dos lábios. Mais do que aumentar, o objetivo é
          harmonizar.
        </p>
      </section>

      <section id="resultado" aria-labelledby="resultado-titulo" className={s.resultado}>
        <Comparador />
        <div className={s.resultadoTexto}>
          <h2 id="resultado-titulo" className={s.titulo}>
            Arraste e veja. <span>Um resultado real.</span>
          </h2>
          <ul>
            {p.beneficios.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <WhatsappCta message={msg} className="rounded-full px-8">
            Agendar minha avaliação
          </WhatsappCta>
          <p className={s.nota}>
            Paciente atendida pela {siteConfig.name}, registro real e autorizado.
            Cada paciente possui características e respostas individuais. O
            resultado apresentado não constitui promessa de resultado.
          </p>
        </div>
      </section>

      <section aria-labelledby="abordagem-titulo" className={s.abordagem}>
        <picture>
          <source media="(max-width: 899px)" srcSet="/cena-labial/abordagem-alta.webp" />
          { }
          <img
            src="/cena-labial/abordagem-larga.webp"
            alt="Dra. Suelen sorrindo, de blazer preto com lábios bordados."
            loading="lazy"
          />
        </picture>
        <div className={s.abordagemTexto}>
          <h2 id="abordagem-titulo" className={s.titulo}>
            Seus lábios, <span>não um modelo pronto.</span>
          </h2>
          {p.abordagem.paragrafos.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </section>

      <section id="como-funciona" aria-labelledby="como-titulo" className={s.como}>
        <Reveal>
          <h2 id="como-titulo" className={s.titulo}>
            Da primeira mensagem <span>ao seu planejamento.</span>
          </h2>
        </Reveal>
        <ol>
          {etapas.map((e) => (
            <li key={e.titulo}>
              <h3>{e.titulo}</h3>
              <p>{e.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      <Depoimentos />
      <Faq itens={p.faq} titulo={`Dúvidas sobre ${p.nomeNaFrase}`} />
      <OutrosProcedimentos p={p} />

      <section id="agendar" aria-labelledby="agendar-titulo" className={`${s.final} on-dark`}>
        <picture>
          <source media="(max-width: 899px)" srcSet="/cena-labial/retrato-alto.webp" />
          { }
          <img src="/cena-labial/retrato-largo.webp" alt="" loading="lazy" />
        </picture>
        <div className={s.finalTexto}>
          <h2 id="agendar-titulo" className={s.titulo}>
            Conte o que você gostaria de mudar. <span>E o que quer manter.</span>
          </h2>
          <p>
            Agende uma avaliação presencial em {siteConfig.address.city}–
            {siteConfig.address.state} e receba um planejamento individualizado.
          </p>
          <WhatsappCta message={msg} className="rounded-full px-8">
            Agendar pelo WhatsApp
          </WhatsappCta>
        </div>
      </section>
    </main>
  );
}
