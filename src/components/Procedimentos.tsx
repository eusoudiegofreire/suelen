import Link from "next/link";
import { procedimentos } from "@/data/content";
import { paginaNoAr } from "@/data/procedimentos";
import { Eyebrow, Section, WhatsappCta } from "./ui/Primitives";
import { Reveal } from "./ui/Reveal";

/**
 * Sem fotos de banco e sem icones decorativos: cada procedimento e apresentado
 * por tipografia e um filete dourado, a mesma linguagem das etiquetas de secao.
 */
export function Procedimentos() {
  return (
    <Section id="procedimentos" tone="ivory" labelledBy="procedimentos-titulo">
      <Reveal className="max-w-2xl">
        <Eyebrow>Procedimentos</Eyebrow>
        <h2
          id="procedimentos-titulo"
          className="mt-6 text-[1.75rem] sm:text-4xl lg:text-[2.6rem]"
        >
          Cuidados definidos de acordo com a sua avaliação
        </h2>
      </Reveal>

      <ul className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {procedimentos.map((proc, i) => {
          // Card so vira link quando a pagina do procedimento esta no ar.
          const temPagina = paginaNoAr(proc.slug);
          return (
          <Reveal
            as="li"
            key={proc.nome}
            delay={Math.min(i * 55, 220)}
            className="group relative flex flex-col bg-ivory p-7 transition-colors duration-300 focus-within:bg-sand hover:bg-sand lg:p-8"
          >
            <span aria-hidden="true" className="rule" />
            <h3 className="mt-5 font-display text-[1.3rem] leading-tight text-ink">
              {/* O link cobre o card inteiro (pseudo-elemento), mas o texto
                  acessivel continua sendo so o nome do procedimento. */}
              {temPagina ? (
                <Link
                  href={`/${proc.slug}`}
                  className="after:absolute after:inset-0 focus-visible:outline-none"
                >
                  {proc.nome}
                </Link>
              ) : (
                proc.nome
              )}
            </h3>
            <p className="mt-3 text-[0.94rem] leading-relaxed text-ink-soft">
              {proc.texto}
            </p>
            {temPagina && (
            <span
              aria-hidden="true"
              className="mt-5 inline-flex items-center gap-2 text-[0.88rem] font-medium text-wine"
            >
              <span className="border-b border-wine/30 pb-0.5 transition-colors group-hover:border-wine">
                Saiba mais
              </span>
              <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5">
                <path d="M4 10h11M11 5.5 15.5 10 11 14.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            )}
          </Reveal>
          );
        })}

        {/* Fecha a grade sem deixar celula vazia: 7 cards + esta nota fecham
            4 linhas em 2 colunas e 3 linhas em 3 colunas. */}
        <Reveal
          as="li"
          delay={240}
          className="flex flex-col justify-center bg-sand p-7 lg:col-span-2 lg:p-8"
        >
          <p className="font-display text-[1.25rem] leading-snug text-ink">
            A indicação depende sempre da avaliação presencial.
          </p>
          <p className="mt-2 text-[0.92rem] leading-relaxed text-ink-soft">
            Nenhum procedimento é indicado sem que a Dra. Suelen analise suas
            características e seus objetivos.
          </p>
        </Reveal>
      </ul>

      <Reveal delay={120} className="mt-12 flex justify-center">
        <WhatsappCta message="Olá! Conheci o site da Dra. Suelen Paranho e gostaria de agendar uma avaliação para saber qual procedimento é indicado para mim.">
          Quero saber qual procedimento é indicado para mim
        </WhatsappCta>
      </Reveal>
    </Section>
  );
}
