/** Pagina de preenchimento labial. O texto fica em src/data/procedimentos.ts. */

import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { buscarProcedimento } from "@/data/procedimentos";
import { PaginaLabial } from "@/components/labial/PaginaLabial";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCta } from "@/components/FloatingCta";

const p = buscarProcedimento("preenchimento-labial")!;

const titulo = `${p.seo.titulo} | ${siteConfig.name}`;
const url = `${siteConfig.url}/${p.slug}`;

export const metadata: Metadata = {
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

/**
 * Dados estruturados da pagina: breadcrumb, perguntas frequentes e a pagina
 * em si, ligada a clinica e a profissional ja descritas no layout raiz.
 */
function dadosEstruturados() {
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

export default function PaginaPreenchimentoLabial() {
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
        cenaEscura="cena"
      />

      <PaginaLabial p={p} />

      <Footer />
      <FloatingCta message={p.cta.mensagem} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(dadosEstruturados()) }}
      />
    </>
  );
}
