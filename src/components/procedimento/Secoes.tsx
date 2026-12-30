/**
 * Secoes exclusivas das paginas de procedimento. O conteudo vem todo de
 * src/data/procedimentos.ts; aqui fica so a marcacao, na mesma linguagem
 * visual da pagina principal.
 */

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { fotos } from "@/data/images";
import {
  buscarProcedimento,
  procedimentosPublicados,
  type Procedimento,
} from "@/data/procedimentos";
import { Eyebrow, Section, WhatsappCta } from "../ui/Primitives";
import { Reveal } from "../ui/Reveal";
import { FotoHero } from "../ui/FotoHero";

/* ---------------------------------------------------------------------------
   Hero com breadcrumb
   --------------------------------------------------------------------------- */
export function HeroProcedimento({ p }: { p: Procedimento }) {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="relative overflow-hidden bg-ivory"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-18%] right-[-14%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(232,216,209,0.55),rgba(247,243,237,0)_66%)]"
      />

      <div className="relative mx-auto max-w-[1540px] px-6 sm:px-10 lg:px-12">
        <div className="grid items-center gap-14 pt-28 pb-10 sm:pt-32 sm:pb-12 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:pb-16 lg:min-h-[clamp(640px,92svh,820px)] xl:gap-16">
          <div className="min-w-0 max-w-[40rem] lg:max-w-none lg:pr-6">
            {/* Breadcrumb discreto */}
            <nav aria-label="Você está em">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8rem] text-ink-muted">
                <li>
                  <Link href="/" className="transition-colors hover:text-wine">
                    Início
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/#procedimentos"
                    className="transition-colors hover:text-wine"
                  >
                    Procedimentos
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink">
                  {p.nome}
                </li>
              </ol>
            </nav>

            <p className="mt-8 flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
              <span className="text-[0.7rem] font-medium tracking-[0.2em] text-gold-deep uppercase sm:text-[0.76rem] sm:tracking-[0.24em]">
                {p.nome} em {siteConfig.address.city}–{siteConfig.address.state}
              </span>
            </p>

            <h1
              id="hero-titulo"
              className="mt-6 text-[2.05rem] leading-[1.08] font-medium tracking-[-0.02em] text-ink min-[380px]:text-[2.2rem] sm:text-[2.7rem] lg:text-[2.4rem] xl:text-[3.1rem]"
            >
              {p.hero.antes} <span className="text-wine">{p.hero.destaque}</span>
              {p.hero.depois ? ` ${p.hero.depois}` : ""}
            </h1>

            <p className="mt-7 max-w-[34rem] text-[1.06rem] leading-[1.72] text-ink-soft sm:text-[1.12rem]">
              {p.hero.subtitulo}
            </p>

            <div className="mt-9 flex flex-col items-stretch gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
              <WhatsappCta
                message={p.cta.mensagem}
                className="rounded-full px-8 shadow-[0_14px_30px_-14px_rgba(139,38,61,0.65)]"
              >
                Agendar minha avaliação
              </WhatsappCta>
              <a
                href="#como-funciona"
                className="inline-flex min-h-[3.25rem] items-center justify-center text-[1rem] font-medium text-ink transition-colors hover:text-wine sm:justify-start"
              >
                <span className="border-b border-[var(--color-hairline)] pb-1 transition-colors hover:border-wine">
                  Como funciona a avaliação
                </span>
              </a>
            </div>

            <p className="mt-11 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[var(--color-hairline)] pt-6 text-[0.86rem] text-ink-muted">
              <span className="font-medium text-ink">
                {siteConfig.professional.name}
              </span>
              <Ponto />
              <span>{siteConfig.professional.titleShort}</span>
              <Ponto />
              <span>{siteConfig.professional.registry}</span>
            </p>
          </div>

        </div>
      </div>

      <FotoHero foto={p.hero.foto} alt={p.hero.fotoAlt} />
    </section>
  );
}

/* ---------------------------------------------------------------------------
   Identificacao — os desejos que levam a pessoa a procurar
   --------------------------------------------------------------------------- */
export function IdentificacaoProcedimento({ p }: { p: Procedimento }) {
  return (
    <Section tone="sand" labelledBy="identificacao-titulo">
      <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Para quem procura</Eyebrow>
          <h2
            id="identificacao-titulo"
            className="mt-6 text-[1.75rem] sm:text-4xl lg:text-[2.5rem]"
          >
            {p.identificacao.titulo}
          </h2>
        </Reveal>

        <Reveal delay={90}>
          <ul>
            {p.identificacao.desejos.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3.5 border-b border-line py-4 text-[1rem] text-ink first:pt-0"
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.65rem] h-1 w-1 shrink-0 rotate-45 bg-gold"
                />
                {item}
              </li>
            ))}
          </ul>
          <blockquote className="mt-9 border-l-2 border-gold pl-6 font-display text-[1.25rem] leading-snug text-ink sm:text-[1.4rem]">
            {p.identificacao.fechamento}
          </blockquote>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------------------
   O que e + o que e observado na avaliacao
   --------------------------------------------------------------------------- */
export function OQueEProcedimento({ p }: { p: Procedimento }) {
  return (
    <Section tone="ivory" labelledBy="o-que-e-titulo">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Entenda o procedimento</Eyebrow>
          <h2
            id="o-que-e-titulo"
            className="mt-6 text-[1.75rem] sm:text-4xl lg:text-[2.6rem]"
          >
            {p.oQueE.titulo}
          </h2>
          <div className="mt-6 space-y-5 text-ink-soft">
            {p.oQueE.paragrafos.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={90}>
          <div className="border border-line bg-shell p-7 sm:p-9">
            <h3 className="font-display text-[1.35rem] leading-tight text-ink">
              O que é observado na avaliação
            </h3>
            <ul className="mt-5">
              {p.avaliacao.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 border-b border-line-soft py-3 text-[0.95rem] text-ink-soft last:border-0"
                >
                  <Check className="mt-1 text-gold-deep" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[0.85rem] leading-relaxed text-ink-muted">
              A avaliação não é feita pela internet: a indicação só é definida
              presencialmente, depois de conversar com você e analisar sua face.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------------------
   Beneficios possiveis — secao escura, com CTA
   --------------------------------------------------------------------------- */
export function BeneficiosProcedimento({ p }: { p: Procedimento }) {
  return (
    <Section tone="ink" labelledBy="beneficios-titulo">
      <Reveal className="max-w-2xl">
        <Eyebrow tone="dark">Benefícios possíveis</Eyebrow>
        <h2
          id="beneficios-titulo"
          className="mt-6 text-[1.75rem] sm:text-4xl lg:text-[2.6rem]"
        >
          O que pode ser buscado com {p.nome.startsWith("Full") || p.nome.startsWith("Skin") ? p.nome : p.nome.toLowerCase()}, quando há indicação
        </h2>
      </Reveal>

      <Reveal delay={90}>
        <ul className="mt-10 grid gap-x-10 sm:grid-cols-2">
          {p.beneficios.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 border-b border-ivory/12 py-4 text-[1rem] text-ivory/90"
            >
              <Check className="mt-1 text-gold-light" />
              {item}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={140} className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-xl text-[0.9rem] leading-relaxed text-ivory/65">
          Cada paciente possui características e respostas individuais. Os
          benefícios dependem da indicação e da avaliação profissional.
        </p>
        <WhatsappCta variant="onDark" message={p.cta.mensagem} className="shrink-0">
          {p.cta.rotulo}
        </WhatsappCta>
      </Reveal>
    </Section>
  );
}

/* ---------------------------------------------------------------------------
   Abordagem da Dra. — com foto real do ambiente
   --------------------------------------------------------------------------- */
export function AbordagemProcedimento({ p }: { p: Procedimento }) {
  return (
    <Section tone="sand" labelledBy="abordagem-titulo">
      <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-md lg:max-w-none">
          <Image
            src={fotos.ambienteSala.src}
            width={fotos.ambienteSala.width}
            height={fotos.ambienteSala.height}
            blurDataURL={fotos.ambienteSala.blurDataURL}
            placeholder="blur"
            sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 90vw"
            alt={`Sala de atendimento da ${siteConfig.name}, com mesa branca, cadeiras e letreiro.`}
            className="h-auto w-full object-cover"
          />
        </Reveal>

        <div>
          <Reveal>
            <Eyebrow>Por que com a Dra. Suelen</Eyebrow>
            <h2
              id="abordagem-titulo"
              className="mt-6 text-[1.75rem] sm:text-4xl lg:text-[2.5rem]"
            >
              {p.abordagem.titulo}
            </h2>
          </Reveal>
          <Reveal delay={90} className="mt-6 space-y-5 text-ink-soft">
            {p.abordagem.paragrafos.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-8 border-l-2 border-gold pl-5 text-[0.92rem] leading-relaxed text-ink-muted">
              {siteConfig.professional.name}
              <br />
              {siteConfig.professional.title}
              <br />
              {siteConfig.professional.registry}
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

/* ---------------------------------------------------------------------------
   Outros procedimentos — links internos
   --------------------------------------------------------------------------- */
export function OutrosProcedimentos({ p }: { p: Procedimento }) {
  // Primeiro os relacionados escolhidos que estao no ar; se sobrar espaco,
  // completa com as outras paginas publicadas (ate 3 cards).
  const escolhidos = p.relacionados
    .map((slug) => buscarProcedimento(slug))
    .filter((x): x is Procedimento => Boolean(x));
  const itens = [
    ...escolhidos,
    ...procedimentosPublicados.filter(
      (x) => x.slug !== p.slug && !escolhidos.includes(x),
    ),
  ].slice(0, 3);

  if (itens.length === 0) return null;
  const colunas = itens.length === 3 ? "md:grid-cols-3" : itens.length === 2 ? "md:grid-cols-2" : "";

  return (
    <Section tone="sand" labelledBy="outros-titulo">
      <Reveal className="max-w-2xl">
        <Eyebrow>Outros procedimentos</Eyebrow>
        <h2
          id="outros-titulo"
          className="mt-6 text-[1.6rem] sm:text-3xl lg:text-[2.2rem]"
        >
          Na avaliação, o rosto é visto como um todo
        </h2>
        <p className="mt-5 text-ink-soft">
          Dependendo do seu caso, outros cuidados podem fazer parte do
          planejamento.
        </p>
      </Reveal>

      <ul className={`mt-10 grid gap-px border border-line bg-line ${colunas}`}>
        {itens.map((item, i) => (
          <Reveal
            as="li"
            key={item.slug}
            delay={Math.min(i * 60, 180)}
            className="group relative flex flex-col bg-ivory p-7 transition-colors duration-300 focus-within:bg-shell hover:bg-shell"
          >
            <span aria-hidden="true" className="rule" />
            <h3 className="mt-5 font-display text-[1.25rem] leading-tight text-ink">
              <Link
                href={`/${item.slug}`}
                className="after:absolute after:inset-0 focus-visible:outline-none"
              >
                {item.nome}
              </Link>
            </h3>
            <p className="mt-3 text-[0.92rem] leading-relaxed text-ink-soft">
              {item.resumo}
            </p>
            <span
              aria-hidden="true"
              className="mt-5 text-[0.88rem] font-medium text-wine"
            >
              Saiba mais →
            </span>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

/* --------------------------------------------------------------------------- */

function Ponto() {
  return <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />;
}

function Check({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={`h-3.5 w-3.5 shrink-0 ${className}`}
    >
      <path
        d="m2.5 8.5 3.5 3.5 7.5-8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
