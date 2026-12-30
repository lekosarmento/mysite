"use client";

import { getImageProps } from "next/image";
import { useEffect, useRef } from "react";
import { useLoading } from "@/lib/LoadingContext";
import type { TextosPulse } from "@/lib/pulse/textos";

const comum = { alt: "", sizes: "100vw", quality: 75 } as const;
const { props: larga } = getImageProps({ ...comum, src: "/images/pulse/abertura.webp", width: 2560, height: 1440 });
const { props: alta } = getImageProps({ ...comum, src: "/images/pulse/abertura-m.webp", width: 1290, height: 2580 });

/** O mesmo render duas vezes: inteiro no fundo e recortado na frente, com o título no céu entre os dois. */
function Render({ alt }: { alt: string }) {
  return (
    <picture>
      <source media="(max-aspect-ratio: 4/5)" srcSet={alta.srcSet} sizes="100vw" />
      <img src={larga.src} srcSet={larga.srcSet} sizes="100vw" alt={alt} fetchPriority="high" decoding="async" />
    </picture>
  );
}

export function Abertura({ t }: { t: TextosPulse["abertura"] }) {
  const ref = useRef<HTMLElement>(null);
  const { loading } = useLoading();

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const atualizar = () => {
      el.style.setProperty("--s", Math.min(1, window.scrollY / window.innerHeight).toFixed(4));
    };
    const rolar = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(atualizar);
    };
    window.addEventListener("scroll", rolar, { passive: true });
    return () => {
      window.removeEventListener("scroll", rolar);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} id="abertura" className={`pl-abertura${loading ? "" : " pronta"}`}>
      <div className="ab-cena">
        <Render alt={t.alt} />
        <h1>PULSE</h1>
        <div className="ab-frente" aria-hidden>
          <Render alt="" />
        </div>
      </div>
      <div className="ab-texto">
        <p className="ab-sub">Electronic Music Experience</p>
        <p className="ab-pergunta">{t.pergunta}</p>
        <p className="ab-autoria">{t.autoria}</p>
      </div>
    </section>
  );
}
