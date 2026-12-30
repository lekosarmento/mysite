"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { TextosPulse } from "@/lib/pulse/textos";

const IMAGENS = ["corte", "vista", "saidas", "cad", "argila", "render", "vista"];

/** Os sete passos ao lado de um quadro fixo: o mesmo palco vai do traço ao render. */
export function Metodo({ t }: { t: TextosPulse["metodo"] }) {
  const lista = useRef<HTMLOListElement>(null);
  const [passo, setPasso] = useState(0);

  useEffect(() => {
    const itens = Array.from(lista.current?.children ?? []);
    const celular = window.matchMedia("(max-width: 820px)").matches;
    const ver = new IntersectionObserver((ents) => {
      for (const e of ents) if (e.isIntersecting) setPasso(itens.indexOf(e.target));
    }, { rootMargin: celular ? "-62% 0px -37% 0px" : "-50% 0px -49% 0px" });
    itens.forEach((i) => ver.observe(i));
    return () => ver.disconnect();
  }, []);

  return (
    <section id="metodologia" className="pl-metodo">
      <div className="mt-cabeca">
        <h2>{t.titulo}</h2>
        <div>
          <p>{t.p1}</p>
          <p>{t.p2}</p>
        </div>
      </div>
      <div className="mt-corpo">
        <div className="mt-quadro">
          {IMAGENS.map((nome, i) => (
            <div key={i} className={`mt-imagem mt-${nome}${i === 6 ? " mt-metade" : ""}${i <= passo ? " visivel" : ""}`} aria-hidden={i !== passo}>
              <Image src={`/images/pulse/metodo/${nome}.webp`} alt={t.alts[i]} fill sizes="(max-width: 820px) 100vw, 62vw" />
            </div>
          ))}
        </div>
        <ol ref={lista}>
          {t.passos.map((p, i) => (
            <li key={p.titulo} className={i === passo ? "ativo" : undefined}>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
