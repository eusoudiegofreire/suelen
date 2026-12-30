"use client";

/** Antes e depois com divisor arrastavel (mouse, toque e teclado). */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import s from "./labial.module.css";

export function Comparador() {
  const caixa = useRef<HTMLDivElement>(null);
  const mexeu = useRef(false);
  const [pos, setPos] = useState(50);

  // Ao entrar na tela, o divisor passa uma vez para mostrar que se mexe.
  useEffect(() => {
    const el = caixa.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let quadro = 0;
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const anda = (t: number) => {
          if (mexeu.current) return;
          const k = Math.min(1, (t - t0) / 2600);
          setPos(50 + 34 * Math.sin(k * Math.PI * 2) * (1 - k * 0.35));
          if (k < 1) quadro = requestAnimationFrame(anda);
        };
        quadro = requestAnimationFrame(anda);
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(quadro);
    };
  }, []);

  return (
    <div
      ref={caixa}
      className={s.comparador}
      style={{ "--pos": `${pos}%` } as React.CSSProperties}
    >
      <Image
        src="/cena-labial/depois.webp"
        fill
        sizes="(min-width: 1024px) 44vw, 100vw"
        alt="Lábios de paciente da Dra. Suelen depois do preenchimento labial."
        className="object-cover"
      />
      <Image
        src="/cena-labial/antes.webp"
        fill
        sizes="(min-width: 1024px) 44vw, 100vw"
        alt="Os mesmos lábios antes do preenchimento labial."
        className={`object-cover ${s.antes}`}
      />
      <span className={s.selo} data-lado="antes">Antes</span>
      <span className={s.selo} data-lado="depois">Depois</span>
      <span aria-hidden="true" className={s.divisor}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
        </svg>
      </span>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        aria-label="Comparar antes e depois"
        onPointerDown={() => (mexeu.current = true)}
        onChange={(e) => {
          mexeu.current = true;
          setPos(Number(e.target.value));
        }}
      />
    </div>
  );
}
