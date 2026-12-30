/**
 * Template unico das paginas de procedimento (/full-face, /toxina-botulinica,
 * ...). As rotas sao geradas a partir de src/data/procedimentos.ts — para
 * criar ou editar uma pagina, mexa apenas naquele arquivo.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { buscarProcedimento, procedimentosPublicados } from "@/data/procedimentos";
import { PaginaLabial } from "@/components/labial/PaginaLabial";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCta } from "@/components/FloatingCta";
import { Resultados } from "@/components/Resultados";
import { Depoimentos } from "@/components/Depoimentos";
import { ComoFunciona } from "@/components/ComoFunciona";
import { Faq } from "@/components/Faq";
import { CtaFinal } from "@/components/CtaFinal";
import {
  AbordagemProcedimento,
  BeneficiosProcedimento,
  HeroProcedimento,
  IdentificacaoProcedimento,
  OQueEProcedimento,
  OutrosProcedimentos,
} from "@/components/procedimento/Secoes";

/** Qualquer slug fora da lista vira 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return procedimentosPublicados.map((p) => ({ procedimento: p.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[procedimento]">): Promise<Metadata> {
  const { procedimento } = await params;
  const p = buscarProcedimento(procedimento);
  if (!p) return {};

  const titulo = `${p.seo.titulo} | ${siteConfig.name}`;
  const url = `${siteConfig.url}/${p.slug}`;

  return {
    title: titulo,
    description: p.seo.descricao,
    keywords: p.seo.palavrasChave,
    alternates: { canonical: `/${p.slug}` },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      url,
      siteName: siteConfig.name,
      title: titulo,
      description: p.seo.descricao,
      images: [
        {
          url: p.hero.foto.src,
          width: p.hero.foto.width,
          height: p.hero.foto.height,
          alt: p.hero.fotoAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: titulo,
      description: p.seo.descricao,
      images: [p.hero.foto.src],
    },
  };
}

/**
 * Dados estruturados da pagina: breadcrumb, perguntas frequentes e a pagina
 * em si, ligada a clinica e a profissional ja descritas no layout raiz.
 */
function dadosEstruturados(slug: string) {
  const p = buscarProcedimento(slug)!;
  const url = `${siteConfig.url}/${p.slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#pagina`,
        url,
        name: `${p.seo.titulo} | ${siteConfig.name}`,
        description: p.seo.descricao,
        inLanguage: "pt-BR",
        about: { "@type": "MedicalProcedure", name: p.nome },
        reviewedBy: { "@id": `${siteConfig.url}/#profissional` },
        publisher: { "@id": `${siteConfig.url}/#clinica` },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: siteConfig.url },
          {
            "@type": "ListItem",
            position: 2,
            name: "Procedimentos",
            item: `${siteConfig.url}/#procedimentos`,
          },
          { "@type": "ListItem", position: 3, name: p.nome, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: p.faq.map((f) => ({
          "@type": "Question",
          name: f.pergunta,
          acceptedAnswer: { "@type": "Answer", text: f.resposta },
        })),
      },
    ],
  };
}

export default async function PaginaProcedimento({
  params,
}: PageProps<"/[procedimento]">) {
  const { procedimento } = await params;
  const p = buscarProcedimento(procedimento);
  if (!p) notFound();

  // Primeira pagina no formato novo (cena guiada pela rolagem).
  const ehLabial = p.slug === "preenchimento-labial";

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-[2px] focus:bg-ink focus:px-5 focus:py-3 focus:text-ivory"
      >
        Ir para o conteúdo
      </a>

      <Header
        mensagem={p.cta.mensagem}
        cenaEscura={ehLabial ? "cena" : undefined}
      />

      {ehLabial ? (
        <PaginaLabial p={p} />
      ) : (
      <main id="conteudo">
        <HeroProcedimento p={p} />
        <IdentificacaoProcedimento p={p} />
        <OQueEProcedimento p={p} />
        <BeneficiosProcedimento p={p} />
        <AbordagemProcedimento p={p} />

        {/* So aparece quando existem fotos reais deste procedimento */}
        {p.resultados.length > 0 && (
          <Resultados
            itens={p.resultados}
            titulo={`Resultados reais: ${p.nome}`}
            texto={`Registros reais e autorizados de pacientes atendidos pela ${siteConfig.name}.`}
          />
        )}

        <Depoimentos />
        <ComoFunciona />
        <Faq itens={p.faq} titulo={`Dúvidas sobre ${p.nomeNaFrase}`} />
        <OutrosProcedimentos p={p} />
        <CtaFinal
          titulo={`Descubra se ${p.nomeNaFrase} faz sentido para o seu rosto`}
          texto="Agende uma avaliação presencial para conversar sobre seus objetivos e receber um planejamento individualizado."
          rotulo={p.cta.rotulo}
          mensagem={p.cta.mensagem}
        />
      </main>
      )}

      <Footer mensagem={p.cta.mensagem} />
      <FloatingCta mensagem={p.cta.mensagem} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados(p.slug)) }}
      />
    </>
  );
}
