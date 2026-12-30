import Image from "next/image";
import type { FotoOtimizada } from "@/data/images";

/**
 * Fotografia do hero integrada ao fundo, sem moldura: nada de cantos
 * arredondados, sombra ou forma colorida atras.
 *
 * - No celular ela ocupa a largura toda, abaixo do texto, e a borda de cima
 *   se dissolve no marfim da pagina.
 * - No desktop ela encosta na borda direita da tela, do topo ao fim do hero,
 *   e o lado esquerdo se dissolve no fundo, por baixo do texto.
 *
 * Deve ser filha direta da <section> do hero (que precisa ser `relative`),
 * fora do container centralizado, para chegar ate a borda da tela.
 */
export function FotoHero({
  foto,
  alt,
  posicao = "50% 20%",
}: {
  foto: FotoOtimizada;
  alt: string;
  /** object-position da foto, para manter o rosto enquadrado. */
  posicao?: string;
}) {
  return (
    <div className="foto-hero relative aspect-[4/5] w-full sm:aspect-[5/4] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[50%] xl:w-[48%]">
      <Image
        src={foto.src}
        fill
        blurDataURL={foto.blurDataURL}
        placeholder="blur"
        preload
        sizes="(min-width: 1024px) 50vw, 100vw"
        alt={alt}
        className="object-cover"
        style={{ objectPosition: posicao }}
      />
      {/* Veu quente bem leve: aproxima o cinza do estudio dos tons da pagina */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(247,243,237,0.18),rgba(232,216,209,0.12))]"
      />
    </div>
  );
}
