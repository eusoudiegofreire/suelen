/**
 * ============================================================================
 * CONTEUDO DAS PAGINAS INDIVIDUAIS DE PROCEDIMENTO
 * ============================================================================
 * Cada item abaixo vira uma pagina propria (ex.: /toxina-botulinica), montada
 * pelo template em src/app/[procedimento]/page.tsx. Para editar texto, SEO,
 * perguntas ou a mensagem do WhatsApp de uma pagina, mexa somente aqui.
 *
 * Regras (dossie do projeto):
 * - usar apenas informacoes confirmadas pela clinica;
 * - linguagem condicional ("pode contribuir", "quando indicado");
 * - nada de duracao, recuperacao, contraindicacao, preco ou promessa sem
 *   resposta tecnica da profissional;
 * - resultados so aparecem na pagina do procedimento a que pertencem.
 * ============================================================================
 */

import { fotos, type FotoOtimizada } from "./images";

export type PerguntaFaq = { pergunta: string; resposta: string };

export type Procedimento = {
  /** Rota da pagina, sem barra. */
  slug: string;
  /** Nome exibido em titulos, cards e breadcrumb. */
  nome: string;
  /** Como o nome aparece no meio de uma frase ("a toxina botulinica"). */
  nomeNaFrase: string;

  seo: {
    /** Vai antes de "| Dra. ..." no <title>. */
    titulo: string;
    descricao: string;
    palavrasChave: string[];
  };

  /** Resumo curto usado no card da pagina principal e nos relacionados. */
  resumo: string;

  hero: {
    /** Titulo (h1). O trecho em `destaque` aparece em vinho. */
    antes: string;
    destaque: string;
    depois: string;
    subtitulo: string;
    foto: FotoOtimizada;
    fotoAlt: string;
  };

  identificacao: {
    titulo: string;
    /** Desejos que costumam levar a pessoa a procurar o procedimento. */
    desejos: string[];
    fechamento: string;
  };

  oQueE: {
    titulo: string;
    paragrafos: string[];
  };

  /** O que pode ser observado na avaliacao — nunca diagnostico. */
  avaliacao: string[];

  /** Beneficios possiveis, sempre em linguagem condicional. */
  beneficios: string[];

  abordagem: {
    titulo: string;
    paragrafos: string[];
  };

  /** Fotos reais deste procedimento. Vazio = a galeria nao aparece. */
  resultados: { foto: FotoOtimizada; alt: string }[];

  faq: PerguntaFaq[];

  cta: {
    /** Texto do botao principal. */
    rotulo: string;
    /** Mensagem que ja chega escrita no WhatsApp. */
    mensagem: string;
  };

  /** Slugs de outras paginas sugeridas no fim. */
  relacionados: string[];
};

/* ---------------------------------------------------------------------------
   Pecas compartilhadas
   --------------------------------------------------------------------------- */

/** Mensagem-base do dossie, personalizada por procedimento. */
function mensagem(procedimento: string) {
  return `Olá! Conheci o trabalho da Dra. Suelen pelo site e gostaria de saber mais sobre ${procedimento} e agendar uma avaliação.`;
}

const ALT_RESULTADO = "Paciente atendida pela Dra. Suelen, registro de";

/** Perguntas com respostas ja confirmadas, adaptadas a cada procedimento. */
function faqBase(nomeNaFrase: string): PerguntaFaq[] {
  return [
    {
      pergunta: `Posso fazer ${nomeNaFrase} no dia da avaliação?`,
      resposta:
        "Dependendo da indicação, do procedimento e da disponibilidade da agenda, ele poderá ser realizado no mesmo dia. Também é possível fazer somente a avaliação e deixar o tratamento agendado para outra data.",
    },
    {
      pergunta: "Quanto tempo dura o resultado e existe recuperação?",
      resposta:
        "Isso varia conforme o procedimento e as características de cada paciente. As orientações específicas para o seu caso são apresentadas durante a avaliação.",
    },
    {
      pergunta: "Qual é o valor e quais são as formas de pagamento?",
      resposta:
        "O valor depende do planejamento definido na avaliação. A clínica trabalha com pagamento à vista e parcelamento no cartão, e as condições disponíveis são informadas pela equipe pelo WhatsApp.",
    },
    {
      pergunta: "Como funciona o acompanhamento depois do procedimento?",
      resposta:
        "A equipe orienta e acompanha o paciente durante o processo. Os cuidados e retornos necessários dependem do procedimento realizado.",
    },
  ];
}

/* ---------------------------------------------------------------------------
   Paginas
   --------------------------------------------------------------------------- */

export const procedimentosPaginas: Procedimento[] = [
  /* ======================================================================
     FULL FACE — prioridade maxima
     ====================================================================== */
  {
    slug: "full-face",
    nome: "Full Face",
    nomeNaFrase: "o Full Face",
    seo: {
      titulo: "Full Face em Ariquemes",
      descricao:
        "Full Face em Ariquemes–RO: avaliação do rosto como um todo e planejamento individualizado com a Dra. Suelen, especialista em Harmonização Orofacial. Agende pelo WhatsApp.",
      palavrasChave: [
        "full face Ariquemes",
        "harmonização facial completa",
        "harmonização orofacial Ariquemes",
        "planejamento facial",
      ],
    },
    resumo:
      "Planejamento completo da face: o rosto é avaliado como um todo para definir o que realmente faz sentido para cada pessoa.",
    hero: {
      antes: "Full Face: seu rosto avaliado como um todo, com",
      destaque: "planejamento e naturalidade",
      depois: "",
      subtitulo:
        "Em vez de tratar uma queixa isolada, a Dra. Suelen analisa a relação entre as regiões do rosto e define, com você, o que realmente pode ser considerado para o seu caso.",
      foto: fotos.suelenFullFace,
      fotoAlt: "Dra. Suelen em ambiente de estúdio, sentada, vestindo traje social.",
    },
    identificacao: {
      titulo: "Quando uma única queixa não explica tudo o que você sente ao se olhar",
      desejos: [
        "Você percebe que algo mudou no rosto, mas não sabe dizer exatamente o quê",
        "Quer cuidar dos sinais do envelhecimento de forma equilibrada",
        "Deseja melhorar contorno e proporção sem perder seus traços",
        "Tem receio de fazer procedimentos soltos, sem um plano",
        "Prefere organizar o tratamento em etapas, de acordo com suas possibilidades",
      ],
      fechamento:
        "O Full Face existe justamente para isso: olhar para o rosto inteiro antes de decidir qualquer coisa.",
    },
    oQueE: {
      titulo: "O que é o Full Face",
      paragrafos: [
        "O Full Face é um planejamento completo da face. A Dra. Suelen avalia o rosto como um todo e define, de forma individualizada, quais procedimentos podem ser considerados para melhorar a harmonia, o contorno e o cuidado com o aspecto de envelhecimento.",
        "Full Face não significa fazer tudo. Significa avaliar o rosto por completo para definir o que realmente faz sentido para cada pessoa — e, quando houver mais de um procedimento, organizar a ordem e as etapas do tratamento.",
      ],
    },
    avaliacao: [
      "A relação de equilíbrio entre as diferentes regiões do rosto",
      "Contorno e proporções faciais",
      "Aspectos ligados ao envelhecimento da face",
      "Qualidade da pele",
      "O que incomoda você e o que você gostaria de preservar",
      "Quais procedimentos podem fazer parte do plano e em que ordem",
    ],
    beneficios: [
      "Um plano único, em vez de procedimentos escolhidos isoladamente",
      "Pode contribuir para mais harmonia, equilíbrio e contorno",
      "Cuidado planejado com os sinais do envelhecimento",
      "Respeito à anatomia e às características de cada rosto",
      "Possibilidade de realizar o tratamento por etapas",
      "Busca por um resultado natural, em que você continua se reconhecendo",
    ],
    abordagem: {
      titulo: "Um planejamento que começa pela escuta",
      paragrafos: [
        "A Dra. Suelen não acredita em procedimentos engessados nem em fazer a mesma coisa em todas as pessoas. Cada rosto possui estrutura, necessidade e história diferentes.",
        "Por isso, primeiro ela conversa, entende o que você busca e analisa sua face. Só depois é definido o que realmente faz sentido realizar — e a equipe acompanha você durante todo o processo.",
      ],
    },
    resultados: [
      { foto: fotos.resultadoFullFace01, alt: `${ALT_RESULTADO} planejamento Full Face.` },
      { foto: fotos.resultadoFullFace02, alt: `${ALT_RESULTADO} planejamento Full Face.` },
      { foto: fotos.resultadoFullFace03, alt: `${ALT_RESULTADO} planejamento Full Face.` },
      { foto: fotos.resultadoFullFace04, alt: `${ALT_RESULTADO} planejamento Full Face.` },
      { foto: fotos.resultadoFullFace05, alt: `${ALT_RESULTADO} planejamento Full Face.` },
    ],
    faq: [
      {
        pergunta: "Full Face significa fazer todos os procedimentos?",
        resposta:
          "Não. Full Face significa avaliar o rosto por completo. A partir dessa análise, são definidos apenas os procedimentos que realmente fazem sentido para as suas características e objetivos.",
      },
      {
        pergunta: "Preciso realizar todo o planejamento Full Face de uma vez?",
        resposta:
          "Não necessariamente. Quando o planejamento envolve mais de um procedimento, existe a possibilidade de organizar o tratamento por etapas, conforme a indicação, a necessidade e as suas possibilidades.",
      },
      {
        pergunta: "O resultado fica natural?",
        resposta:
          "A naturalidade é a característica que a Dra. Suelen busca. Isso não significa parecer que nada foi feito, e sim que houve planejamento e execução respeitando as características do seu rosto. Cada paciente responde de forma individual.",
      },
      ...faqBase("o Full Face"),
    ],
    cta: {
      rotulo: "Agendar avaliação Full Face",
      mensagem: mensagem("o Full Face"),
    },
    relacionados: ["toxina-botulinica", "preenchimento-labial", "bioestimuladores-de-colageno"],
  },

  /* ======================================================================
     TOXINA BOTULINICA
     ====================================================================== */
  {
    slug: "toxina-botulinica",
    nome: "Toxina botulínica",
    nomeNaFrase: "a toxina botulínica",
    seo: {
      titulo: "Toxina Botulínica em Ariquemes",
      descricao:
        "Toxina botulínica em Ariquemes–RO para suavizar linhas de expressão com naturalidade. Avaliação individualizada com a Dra. Suelen, especialista em Harmonização Orofacial.",
      palavrasChave: [
        "toxina botulínica Ariquemes",
        "botox Ariquemes",
        "linhas de expressão",
        "botox natural",
      ],
    },
    resumo:
      "Ajuda a suavizar linhas de expressão e a deixar o rosto com aparência mais leve e descansada, preservando a naturalidade.",
    hero: {
      antes: "Toxina botulínica para suavizar linhas de expressão",
      destaque: "sem perder a naturalidade",
      depois: "do seu rosto",
      subtitulo:
        "Uma aplicação planejada a partir da sua avaliação, para uma aparência mais leve e descansada — preservando as suas expressões.",
      foto: fotos.heroSuelen,
      fotoAlt: "Retrato da Dra. Suelen, cirurgiã-dentista.",
    },
    identificacao: {
      titulo: "Quando as linhas de expressão começam a chamar a sua atenção",
      desejos: [
        "Linhas na testa, entre as sobrancelhas ou ao redor dos olhos que incomodam",
        "Sensação de que o rosto parece cansado ou mais sério do que você está",
        "Vontade de prevenir que as linhas fiquem mais marcadas",
        "Medo de ficar com o rosto “congelado” ou sem expressão",
      ],
      fechamento:
        "Na avaliação, a Dra. Suelen observa como o seu rosto se movimenta para entender se a toxina botulínica é indicada e como ela pode ser planejada.",
    },
    oQueE: {
      titulo: "O que é a toxina botulínica",
      paragrafos: [
        "A toxina botulínica — popularmente conhecida como botox — é utilizada para suavizar linhas de expressão e pode contribuir para evitar que elas se tornem mais marcadas com o tempo.",
        "O objetivo é deixar o rosto com aparência mais leve e descansada, respeitando a forma como você se expressa. A indicação, as regiões e a quantidade são definidas individualmente na avaliação.",
      ],
    },
    avaliacao: [
      "As linhas de expressão que incomodam você",
      "Como a musculatura do seu rosto se movimenta",
      "O que você deseja suavizar e o que prefere manter",
      "Se a toxina faz sentido sozinha ou dentro de um planejamento maior",
    ],
    beneficios: [
      "Pode suavizar a aparência das linhas de expressão",
      "Pode contribuir para evitar que as linhas fiquem mais marcadas",
      "Aparência mais leve e descansada",
      "Planejamento que busca preservar suas expressões",
    ],
    abordagem: {
      titulo: "Suavizar sem apagar quem você é",
      paragrafos: [
        "Um dos maiores receios de quem procura a toxina botulínica é perder a expressão. Por isso, a Dra. Suelen planeja cada aplicação a partir das características e dos objetivos de cada paciente — não existe uma receita igual para todos.",
        "A busca é por um resultado natural: você continua se reconhecendo, com o rosto mais descansado.",
      ],
    },
    resultados: [
      { foto: fotos.resultadoToxina, alt: `${ALT_RESULTADO} aplicação de toxina botulínica.` },
    ],
    faq: [
      {
        pergunta: "Vou ficar com o rosto sem expressão?",
        resposta:
          "O planejamento da Dra. Suelen busca suavizar as linhas preservando a naturalidade das suas expressões. O que será feito é definido na avaliação, de acordo com as suas características e com o que você deseja.",
      },
      {
        pergunta: "Toxina botulínica e botox são a mesma coisa?",
        resposta:
          "“Botox” é o nome pelo qual a toxina botulínica ficou popularmente conhecida. Na avaliação, a Dra. Suelen explica como o procedimento pode ser indicado para o seu caso.",
      },
      {
        pergunta: "A toxina botulínica é indicada para mim?",
        resposta:
          "Isso só pode ser definido na avaliação presencial. A Dra. Suelen analisa as suas linhas de expressão e os seus objetivos antes de indicar qualquer procedimento.",
      },
      ...faqBase("a toxina botulínica"),
    ],
    cta: {
      rotulo: "Quero saber se a toxina é indicada para mim",
      mensagem: mensagem("a toxina botulínica"),
    },
    relacionados: ["full-face", "skinbooster", "bioestimuladores-de-colageno"],
  },

  /* ======================================================================
     PREENCHIMENTO LABIAL
     ====================================================================== */
  {
    slug: "preenchimento-labial",
    nome: "Preenchimento labial",
    nomeNaFrase: "o preenchimento labial",
    seo: {
      titulo: "Preenchimento Labial em Ariquemes",
      descricao:
        "Preenchimento labial em Ariquemes–RO para contorno, definição e volume com naturalidade e respeito à sua anatomia. Avaliação com a Dra. Suelen, especialista em Harmonização Orofacial.",
      palavrasChave: [
        "preenchimento labial Ariquemes",
        "preenchimento de lábios",
        "lábios naturais",
        "contorno labial",
      ],
    },
    resumo:
      "Pode melhorar contorno, definição, proporção e volume dos lábios, sempre respeitando a anatomia e o desejo de cada paciente.",
    hero: {
      antes: "Preenchimento labial planejado para",
      destaque: "respeitar seus traços",
      depois: "e suas proporções",
      subtitulo:
        "Contorno, definição e volume pensados para o seu rosto — e não um modelo de lábio igual para todas.",
      foto: fotos.suelenSobre,
      fotoAlt: "Dra. Suelen, retrato em plano aproximado.",
    },
    identificacao: {
      titulo: "Quando você gostaria de lábios mais definidos, mas com medo do exagero",
      desejos: [
        "Contorno dos lábios pouco definido",
        "Lábios que parecem desproporcionais em relação ao rosto",
        "Vontade de mais volume, mas de forma discreta",
        "Receio de um resultado artificial ou “igual ao de todo mundo”",
      ],
      fechamento:
        "Na avaliação, a Dra. Suelen escuta o que você deseja e analisa se o preenchimento faz sentido para os seus lábios e para o seu rosto.",
    },
    oQueE: {
      titulo: "O que é o preenchimento labial",
      paragrafos: [
        "O preenchimento labial é utilizado para melhorar contorno, definição, proporção e volume dos lábios, sempre respeitando a anatomia e o desejo de cada paciente.",
        "Mais do que aumentar, o objetivo é harmonizar: os lábios são avaliados em relação ao restante do rosto, para que o resultado converse com os seus traços.",
      ],
    },
    avaliacao: [
      "Contorno e definição dos lábios",
      "Proporção entre lábio superior e inferior",
      "Relação dos lábios com o restante do rosto",
      "O resultado que você deseja e o que deseja evitar",
    ],
    beneficios: [
      "Pode melhorar o contorno e a definição dos lábios",
      "Pode contribuir para uma proporção mais equilibrada",
      "Volume planejado conforme a sua anatomia",
      "Resultado que busca naturalidade e harmonia com o rosto",
    ],
    abordagem: {
      titulo: "Seus lábios, não um modelo pronto",
      paragrafos: [
        "Cada boca tem um formato, uma proporção e uma história. A Dra. Suelen não trabalha com um lábio padrão: o planejamento parte da sua anatomia e daquilo que você gostaria de melhorar.",
        "O cuidado é para que o resultado valorize os seus traços sem retirar a sua identidade.",
      ],
    },
    resultados: [
      { foto: fotos.resultadoLabial, alt: `${ALT_RESULTADO} preenchimento labial.` },
    ],
    faq: [
      {
        pergunta: "O preenchimento labial fica natural?",
        resposta:
          "A Dra. Suelen busca resultados naturais, planejados de acordo com a anatomia e o desejo de cada paciente. Os resultados variam de pessoa para pessoa e são conversados na avaliação.",
      },
      {
        pergunta: "Posso escolher o quanto de volume quero?",
        resposta:
          "Sim, o seu desejo faz parte do planejamento. Na avaliação, a Dra. Suelen explica o que é possível considerar respeitando a anatomia dos seus lábios e o equilíbrio do rosto.",
      },
      ...faqBase("o preenchimento labial"),
    ],
    cta: {
      rotulo: "Agendar avaliação para preenchimento labial",
      mensagem: mensagem("o preenchimento labial"),
    },
    relacionados: ["full-face", "rinomodelacao", "toxina-botulinica"],
  },

  /* ======================================================================
     RINOMODELACAO
     ====================================================================== */
  {
    slug: "rinomodelacao",
    nome: "Rinomodelação",
    nomeNaFrase: "a rinomodelação",
    seo: {
      titulo: "Rinomodelação em Ariquemes",
      descricao:
        "Rinomodelação em Ariquemes–RO: ajustes estéticos no nariz com preenchimento, sem cirurgia, quando indicado. Avaliação individualizada com a Dra. Suelen.",
      palavrasChave: [
        "rinomodelação Ariquemes",
        "harmonização de nariz",
        "nariz sem cirurgia",
        "preenchimento no nariz",
      ],
    },
    resumo:
      "Ajustes estéticos no nariz por meio de preenchimento, buscando melhorar o perfil e a harmonia facial sem cirurgia, quando indicado.",
    hero: {
      antes: "Rinomodelação: avaliação individualizada para",
      destaque: "ajustes no perfil",
      depois: "e na harmonia facial",
      subtitulo:
        "Ajustes estéticos no nariz por meio de preenchimento, sem cirurgia — sempre que houver indicação profissional.",
      foto: fotos.heroSuelen,
      fotoAlt: "Retrato da Dra. Suelen, cirurgiã-dentista.",
    },
    identificacao: {
      titulo: "Quando o nariz é o detalhe que mais incomoda no seu perfil",
      desejos: [
        "Algum detalhe do nariz que chama a sua atenção nas fotos de perfil",
        "Vontade de mais equilíbrio entre o nariz e o restante do rosto",
        "Interesse em um ajuste estético sem passar por cirurgia",
        "Dúvida se o seu caso pode ser tratado com preenchimento",
      ],
      fechamento:
        "Nem todo caso tem indicação para rinomodelação. É na avaliação que a Dra. Suelen analisa o seu nariz e o seu perfil para dizer o que pode ser considerado.",
    },
    oQueE: {
      titulo: "O que é a rinomodelação",
      paragrafos: [
        "A rinomodelação permite realizar ajustes estéticos no nariz por meio de preenchimento, buscando melhorar o perfil e a harmonia facial sem cirurgia, quando houver indicação profissional.",
        "O nariz é avaliado junto com o restante do rosto, porque o objetivo não é mudar a sua identidade, e sim buscar mais equilíbrio no conjunto.",
      ],
    },
    avaliacao: [
      "O formato do nariz e o que incomoda você",
      "O perfil do rosto e a relação do nariz com as demais regiões",
      "Se o seu caso tem indicação para ajuste com preenchimento",
      "O que pode ser esperado de forma realista para o seu caso",
    ],
    beneficios: [
      "Pode contribuir para melhorar o perfil",
      "Ajuste estético sem cirurgia, quando indicado",
      "Busca por mais harmonia entre o nariz e o rosto",
      "Planejamento que respeita as suas características",
    ],
    abordagem: {
      titulo: "Indicação vem antes de qualquer procedimento",
      paragrafos: [
        "A Dra. Suelen só indica a rinomodelação quando ela faz sentido para o seu caso. Se não houver indicação, isso é explicado com clareza na avaliação.",
        "Quando indicada, o planejamento considera o rosto como um todo, para que o ajuste valorize os seus traços.",
      ],
    },
    resultados: [],
    faq: [
      {
        pergunta: "A rinomodelação é feita sem cirurgia?",
        resposta:
          "Sim. A rinomodelação utiliza preenchimento para realizar ajustes estéticos no nariz, sem cirurgia, quando houver indicação profissional.",
      },
      {
        pergunta: "Todo nariz pode ser ajustado com rinomodelação?",
        resposta:
          "Não. A indicação depende das características de cada caso e só pode ser definida na avaliação presencial com a Dra. Suelen.",
      },
      ...faqBase("a rinomodelação"),
    ],
    cta: {
      rotulo: "Quero saber mais sobre rinomodelação",
      mensagem: mensagem("a rinomodelação"),
    },
    relacionados: ["full-face", "preenchimento-labial", "fios-de-pdo"],
  },

  /* ======================================================================
     BIOESTIMULADORES DE COLAGENO
     ====================================================================== */
  {
    slug: "bioestimuladores-de-colageno",
    nome: "Bioestimuladores de colágeno",
    nomeNaFrase: "o bioestimulador de colágeno",
    seo: {
      titulo: "Bioestimulador de Colágeno em Ariquemes",
      descricao:
        "Bioestimulador de colágeno em Ariquemes–RO: estímulo gradual para firmeza, sustentação e qualidade da pele. Avaliação individualizada com a Dra. Suelen.",
      palavrasChave: [
        "bioestimulador de colágeno Ariquemes",
        "flacidez facial",
        "firmeza da pele",
        "colágeno no rosto",
      ],
    },
    resumo:
      "Estimulam a produção de colágeno e podem contribuir gradualmente para firmeza, sustentação e qualidade da pele.",
    hero: {
      antes: "Bioestimuladores de colágeno: um cuidado",
      destaque: "gradual",
      depois: "com a firmeza e a qualidade da pele",
      subtitulo:
        "Um tratamento que estimula o próprio organismo a produzir colágeno, com melhora progressiva do aspecto da face — planejado a partir da sua avaliação.",
      foto: fotos.suelenSobre,
      fotoAlt: "Dra. Suelen, retrato em plano aproximado.",
    },
    identificacao: {
      titulo: "Quando você sente que a pele perdeu firmeza e sustentação",
      desejos: [
        "Sensação de que a pele está menos firme do que antes",
        "Perda de sustentação no contorno do rosto",
        "Vontade de cuidar da qualidade da pele a longo prazo",
        "Preferência por uma melhora gradual, sem mudanças bruscas",
      ],
      fechamento:
        "Na avaliação, a Dra. Suelen analisa a sua pele e o seu rosto para entender se o bioestimulador é indicado e como ele pode entrar no seu planejamento.",
    },
    oQueE: {
      titulo: "O que são os bioestimuladores de colágeno",
      paragrafos: [
        "Os bioestimuladores de colágeno estimulam a produção de colágeno do próprio organismo e podem contribuir para firmeza, sustentação e qualidade da pele.",
        "A melhora do aspecto da face costuma ser gradual, porque depende da resposta do seu organismo. Por isso, a indicação e o planejamento são sempre individualizados.",
      ],
    },
    avaliacao: [
      "A firmeza e a qualidade da sua pele",
      "A sustentação do contorno facial",
      "Os sinais do envelhecimento que incomodam você",
      "Se o bioestimulador faz sentido sozinho ou dentro de um planejamento Full Face",
    ],
    beneficios: [
      "Pode contribuir para mais firmeza da pele",
      "Pode auxiliar na sustentação da face",
      "Pode melhorar a qualidade da pele",
      "Melhora gradual, que acompanha a resposta do seu organismo",
    ],
    abordagem: {
      titulo: "Um cuidado pensado a médio e longo prazo",
      paragrafos: [
        "Como o resultado depende da resposta de cada organismo, a Dra. Suelen explica na avaliação o que pode ser esperado para o seu caso, sem promessas.",
        "Quando o bioestimulador faz parte de um planejamento maior, as etapas podem ser organizadas de acordo com a indicação e as suas possibilidades.",
      ],
    },
    resultados: [],
    faq: [
      {
        pergunta: "O resultado do bioestimulador é imediato?",
        resposta:
          "A melhora costuma ser gradual, porque o bioestimulador age estimulando a produção de colágeno do próprio organismo. A resposta varia de pessoa para pessoa.",
      },
      {
        pergunta: "Bioestimulador de colágeno é indicado para mim?",
        resposta:
          "Isso é definido na avaliação presencial, em que a Dra. Suelen analisa a sua pele, o seu rosto e os seus objetivos.",
      },
      ...faqBase("o bioestimulador de colágeno"),
    ],
    cta: {
      rotulo: "Agendar avaliação para bioestimulador",
      mensagem: mensagem("o bioestimulador de colágeno"),
    },
    relacionados: ["full-face", "fios-de-pdo", "skinbooster"],
  },

  /* ======================================================================
     MICROAGULHAMENTO
     ====================================================================== */
  {
    slug: "microagulhamento",
    nome: "Microagulhamento",
    nomeNaFrase: "o microagulhamento",
    seo: {
      titulo: "Microagulhamento em Ariquemes",
      descricao:
        "Microagulhamento em Ariquemes–RO para a qualidade e a renovação da pele: textura, poros, linhas finas e marcas. Avaliação individualizada com a Dra. Suelen.",
      palavrasChave: [
        "microagulhamento Ariquemes",
        "textura da pele",
        "poros dilatados",
        "marcas na pele",
      ],
    },
    resumo:
      "Tratamento voltado à qualidade e à renovação da pele, podendo auxiliar na aparência da textura, dos poros, de linhas finas e de marcas.",
    hero: {
      antes: "Microagulhamento: cuidado individualizado para",
      destaque: "a qualidade e a textura",
      depois: "da sua pele",
      subtitulo:
        "Um tratamento voltado à renovação da pele, planejado de acordo com o que a sua pele precisa.",
      foto: fotos.heroSuelen,
      fotoAlt: "Retrato da Dra. Suelen, cirurgiã-dentista.",
    },
    identificacao: {
      titulo: "Quando a textura da pele é o que mais incomoda você",
      desejos: [
        "Pele com textura irregular",
        "Poros aparentes",
        "Linhas finas que começam a aparecer",
        "Algumas marcas que você gostaria de suavizar",
      ],
      fechamento:
        "Na avaliação, a Dra. Suelen analisa a sua pele para entender se o microagulhamento é indicado e quais marcas ou aspectos ele pode auxiliar.",
    },
    oQueE: {
      titulo: "O que é o microagulhamento",
      paragrafos: [
        "O microagulhamento é um tratamento voltado à qualidade e à renovação da pele. Ele pode auxiliar na aparência da textura, dos poros, de linhas finas e de determinadas marcas.",
        "Cada pele responde de um jeito, e nem toda marca tem a mesma indicação. Por isso, o tratamento é definido depois de uma avaliação individualizada.",
      ],
    },
    avaliacao: [
      "A textura e a qualidade da sua pele",
      "Poros e linhas finas",
      "O tipo de marca que você deseja tratar",
      "Se o microagulhamento faz sentido sozinho ou junto de outros cuidados",
    ],
    beneficios: [
      "Pode auxiliar na aparência da textura da pele",
      "Pode contribuir para suavizar poros e linhas finas",
      "Pode auxiliar na aparência de determinadas marcas",
      "Estímulo à renovação da pele",
    ],
    abordagem: {
      titulo: "A sua pele avaliada antes de qualquer indicação",
      paragrafos: [
        "A Dra. Suelen avalia a pele de cada paciente antes de indicar o microagulhamento, explicando o que pode ser considerado para o seu caso.",
        "Quando fizer sentido, o tratamento pode ser combinado a outros cuidados dentro de um planejamento maior.",
      ],
    },
    resultados: [],
    faq: [
      {
        pergunta: "O microagulhamento ajuda em marcas?",
        resposta:
          "Ele pode auxiliar na aparência de determinadas marcas. Se a sua marca tem indicação para o tratamento é algo avaliado presencialmente pela Dra. Suelen.",
      },
      {
        pergunta: "Microagulhamento é indicado para o meu tipo de pele?",
        resposta:
          "A indicação depende das características da sua pele e dos seus objetivos, e é definida na avaliação presencial.",
      },
      ...faqBase("o microagulhamento"),
    ],
    cta: {
      rotulo: "Quero saber mais sobre microagulhamento",
      mensagem: mensagem("o microagulhamento"),
    },
    relacionados: ["skinbooster", "bioestimuladores-de-colageno", "full-face"],
  },

  /* ======================================================================
     SKINBOOSTER
     ====================================================================== */
  {
    slug: "skinbooster",
    nome: "Skinbooster",
    nomeNaFrase: "o Skinbooster",
    seo: {
      titulo: "Skinbooster em Ariquemes",
      descricao:
        "Skinbooster em Ariquemes–RO para hidratação, viço e qualidade da pele. Avaliação individualizada com a Dra. Suelen, especialista em Harmonização Orofacial.",
      palavrasChave: [
        "skinbooster Ariquemes",
        "hidratação da pele",
        "pele com viço",
        "hidratação injetável",
      ],
    },
    resumo:
      "Tratamento voltado principalmente à hidratação, ao viço e à qualidade da pele, para uma aparência mais saudável e luminosa.",
    hero: {
      antes: "Skinbooster: hidratação e viço com um planejamento",
      destaque: "adequado à sua pele",
      depois: "",
      subtitulo:
        "Um cuidado voltado à hidratação e à qualidade da pele, para uma aparência mais saudável e luminosa.",
      foto: fotos.suelenSobre,
      fotoAlt: "Dra. Suelen, retrato em plano aproximado.",
    },
    identificacao: {
      titulo: "Quando a pele parece opaca, sem viço ou desidratada",
      desejos: [
        "Pele com aspecto opaco ou sem brilho",
        "Sensação de pele desidratada",
        "Vontade de uma aparência mais saudável e luminosa",
        "Interesse em cuidar da qualidade da pele",
      ],
      fechamento:
        "Na avaliação, a Dra. Suelen analisa a sua pele para entender se o Skinbooster é indicado e como ele pode fazer parte do seu cuidado.",
    },
    oQueE: {
      titulo: "O que é o Skinbooster",
      paragrafos: [
        "O Skinbooster tem como objetivo principal melhorar a hidratação, o viço e a qualidade da pele, contribuindo para uma aparência mais saudável e luminosa.",
        "É um cuidado com a pele em si — e, como qualquer procedimento, a indicação depende de uma avaliação individualizada.",
      ],
    },
    avaliacao: [
      "A hidratação e o viço da sua pele",
      "A qualidade geral da pele",
      "O que você gostaria de melhorar",
      "Se o Skinbooster faz sentido sozinho ou com outros cuidados",
    ],
    beneficios: [
      "Pode melhorar a hidratação da pele",
      "Pode contribuir para mais viço e luminosidade",
      "Cuidado com a qualidade da pele",
      "Aparência mais saudável",
    ],
    abordagem: {
      titulo: "Cuidar da pele também é planejar",
      paragrafos: [
        "Mesmo um tratamento voltado à hidratação começa pela avaliação. A Dra. Suelen observa a sua pele e os seus objetivos para indicar o que realmente faz sentido.",
        "Quando o Skinbooster faz parte de um planejamento maior, as etapas podem ser organizadas conforme a indicação e as suas possibilidades.",
      ],
    },
    resultados: [],
    faq: [
      {
        pergunta: "Skinbooster é a mesma coisa que preenchimento?",
        resposta:
          "Não. O Skinbooster tem como objetivo principal a hidratação, o viço e a qualidade da pele. Na avaliação, a Dra. Suelen explica a diferença entre os procedimentos e o que é indicado para você.",
      },
      {
        pergunta: "Skinbooster é indicado para mim?",
        resposta:
          "A indicação é definida na avaliação presencial, a partir das características da sua pele e dos seus objetivos.",
      },
      ...faqBase("o Skinbooster"),
    ],
    cta: {
      rotulo: "Agendar avaliação para Skinbooster",
      mensagem: mensagem("o Skinbooster"),
    },
    relacionados: ["microagulhamento", "bioestimuladores-de-colageno", "toxina-botulinica"],
  },

  /* ======================================================================
     FIOS DE PDO
     ====================================================================== */
  {
    slug: "fios-de-pdo",
    nome: "Fios de PDO",
    nomeNaFrase: "os fios de PDO",
    seo: {
      titulo: "Fios de PDO em Ariquemes",
      descricao:
        "Fios de PDO em Ariquemes–RO para estímulo de colágeno e, conforme indicação, auxílio na sustentação e no contorno facial. Avaliação com a Dra. Suelen.",
      palavrasChave: [
        "fios de PDO Ariquemes",
        "fios de sustentação",
        "contorno facial",
        "estímulo de colágeno",
      ],
    },
    resumo:
      "Podem estimular a produção de colágeno e, dependendo da avaliação, auxiliar na sustentação e no contorno facial.",
    hero: {
      antes: "Fios de PDO: avaliação personalizada para",
      destaque: "estímulo de colágeno",
      depois: "e cuidado com o contorno facial",
      subtitulo:
        "Um procedimento que pode estimular colágeno e, quando indicado, auxiliar na sustentação e no contorno do rosto.",
      foto: fotos.heroSuelen,
      fotoAlt: "Retrato da Dra. Suelen, cirurgiã-dentista.",
    },
    identificacao: {
      titulo: "Quando o contorno do rosto já não é o mesmo",
      desejos: [
        "Contorno facial menos definido",
        "Sensação de perda de sustentação",
        "Vontade de estimular o colágeno da pele",
        "Dúvida se os fios são indicados para o seu caso",
      ],
      fechamento:
        "Na avaliação, a Dra. Suelen analisa o seu rosto para entender se os fios de PDO são indicados e de que forma eles podem ajudar.",
    },
    oQueE: {
      titulo: "O que são os fios de PDO",
      paragrafos: [
        "Os fios de PDO podem ser utilizados para estimular a produção de colágeno e, dependendo da indicação, auxiliar na sustentação e no contorno facial.",
        "A forma de uso e o objetivo variam conforme cada caso, por isso a indicação é sempre definida em uma avaliação individualizada.",
      ],
    },
    avaliacao: [
      "O contorno e a sustentação do seu rosto",
      "A qualidade da pele",
      "O que incomoda você e o que deseja melhorar",
      "Se os fios fazem sentido sozinhos ou dentro de um planejamento Full Face",
    ],
    beneficios: [
      "Podem estimular a produção de colágeno",
      "Podem auxiliar na sustentação facial, quando indicados",
      "Podem contribuir para o cuidado com o contorno do rosto",
      "Planejamento conforme as características de cada paciente",
    ],
    abordagem: {
      titulo: "Cada indicação parte do seu rosto",
      paragrafos: [
        "A Dra. Suelen indica os fios de PDO apenas quando eles fazem sentido para o seu caso, explicando com clareza o que pode ser considerado.",
        "O objetivo é cuidar do contorno respeitando a sua anatomia e preservando a sua identidade.",
      ],
    },
    resultados: [],
    faq: [
      {
        pergunta: "Os fios de PDO servem para sustentação?",
        resposta:
          "Eles podem estimular a produção de colágeno e, dependendo da indicação, auxiliar na sustentação e no contorno facial. O que é possível para o seu caso é definido na avaliação.",
      },
      {
        pergunta: "Fios de PDO são indicados para mim?",
        resposta:
          "A indicação depende das características do seu rosto e dos seus objetivos, e é definida na avaliação presencial com a Dra. Suelen.",
      },
      ...faqBase("os fios de PDO"),
    ],
    cta: {
      rotulo: "Quero saber se os fios são indicados para mim",
      mensagem: mensagem("os fios de PDO"),
    },
    relacionados: ["bioestimuladores-de-colageno", "full-face", "skinbooster"],
  },
];

/**
 * Paginas que estao no ar. As demais continuam escritas acima, prontas, mas
 * nao geram rota, nao entram no sitemap e nao recebem links. Para publicar
 * outra pagina, basta acrescentar o slug dela aqui.
 */
const PAGINAS_NO_AR = ["full-face", "toxina-botulinica", "preenchimento-labial"];

export const procedimentosPublicados = procedimentosPaginas.filter((p) =>
  PAGINAS_NO_AR.includes(p.slug),
);

export function paginaNoAr(slug: string) {
  return PAGINAS_NO_AR.includes(slug);
}

/** Busca apenas entre as paginas no ar. */
export function buscarProcedimento(slug: string) {
  return procedimentosPublicados.find((p) => p.slug === slug);
}
