import { siteConfig, whatsappUrl } from "@/config/site";
import { fotos } from "@/data/images";
import { FotoHero } from "./ui/FotoHero";

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-titulo"
      className="relative overflow-hidden bg-ivory"
    >
      {/* Luz quente muito suave saindo da area da fotografia. Fica atras de
          tudo e nunca cobre o rosto. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[-18%] right-[-14%] h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(232,216,209,0.55),rgba(247,243,237,0)_66%)]"
      />

      <div className="relative mx-auto max-w-[1540px] px-6 sm:px-10 lg:px-12">
        {/* 52% conteudo / 48% fotografia */}
        <div className="grid items-center gap-14 pt-28 pb-10 sm:pt-32 sm:pb-12 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 lg:pt-32 lg:pb-14 lg:min-h-[clamp(700px,100svh,880px)] xl:gap-16">
          {/* ----------------------------------------------------------------
              Conteudo
              ---------------------------------------------------------------- */}
          <div className="min-w-0 max-w-[40rem] lg:max-w-none lg:pr-6">
            <p className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-px w-10 shrink-0 bg-gold" />
              <span className="text-[0.7rem] font-medium tracking-[0.2em] text-gold-deep uppercase sm:text-[0.76rem] sm:tracking-[0.24em]">
                Harmonização Orofacial em Ariquemes–RO
              </span>
            </p>

            <h1
              id="hero-titulo"
              className="mt-7 text-[2.25rem] leading-[1.06] font-medium tracking-[-0.02em] text-ink min-[380px]:text-[2.4rem] sm:text-[2.85rem] lg:mt-8 lg:text-[2.35rem] lg:leading-[1.04] xl:text-[clamp(3rem,-1.375rem+5.47vw,3.9rem)]"
            >
              Um planejamento facial pensado para você, com{" "}
              <span className="text-wine">naturalidade e respeito</span> à sua
              identidade
            </h1>

            <p className="mt-7 max-w-[34rem] text-[1.06rem] leading-[1.72] text-ink-soft sm:text-[1.12rem] lg:mt-8 lg:text-[1.18rem]">
              Seu rosto é avaliado como um todo para definir quais cuidados e
              procedimentos realmente fazem sentido para suas características e
              seus objetivos.
            </p>

            <div className="mt-9 flex flex-col flex-wrap items-stretch gap-4 sm:flex-row sm:items-center sm:gap-6 lg:mt-10">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[3.5rem] items-center justify-center gap-3 rounded-full bg-wine px-8 text-[1rem] font-medium whitespace-nowrap text-white shadow-[0_14px_30px_-14px_rgba(139,38,61,0.65)] transition-colors duration-300 hover:bg-wine-deep lg:px-9"
              >
                Agendar minha avaliação
                <Seta />
              </a>

              <a
                href="#full-face"
                className="group inline-flex min-h-[3.5rem] items-center justify-center gap-2.5 text-[1rem] font-medium whitespace-nowrap text-ink transition-colors duration-300 hover:text-wine sm:justify-start"
              >
                <span className="border-b border-[var(--color-hairline)] pb-1 transition-colors duration-300 group-hover:border-wine">
                  Conhecer o Full Face
                </span>
                <Seta />
              </a>
            </div>

            {/* Assinatura profissional */}
            <p className="mt-11 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[var(--color-hairline)] pt-6 text-[0.86rem] text-ink-muted lg:mt-12">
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

      <FotoHero
        foto={fotos.heroSuelen}
        alt="Retrato da Dra. Suelen Paranho, cirurgiã-dentista."
        posicao="50% 18%"
      />
    </section>
  );
}

function Seta() {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1"
    >
      <path
        d="M4 10h11M11 5.5 15.5 10 11 14.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Ponto() {
  return <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />;
}
