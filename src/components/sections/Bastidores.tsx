"use client";

import Image from "next/image";
import type { CSSProperties } from "react";

import { useLanguage } from "@/lib/LanguageContext";
import { sceneNumber } from "@/components/deck/scenes";
import { ProductLoop } from "@/components/ui/ProductLoop";

type Midia = { slug: string; proporcao: number; video?: string };

/**
 * Cada linha divide a largura pela proporção (largura/altura) das fotos: todas
 * ficam com a mesma altura e nenhuma é cortada no desktop.
 */
const LINHAS: Midia[][] = [
  [
    { slug: "grea-backstage", proporcao: 1.533 },
    { slug: "cafe-goa", proporcao: 0.8, video: "/videos/bastidores/cafe-goa" },
    { slug: "grea-palco", proporcao: 1.493 },
  ],
  [
    { slug: "alok", proporcao: 1.006 },
    { slug: "luan-santana", proporcao: 0.838 },
    { slug: "dubdogz", proporcao: 1.802 },
  ],
  [
    { slug: "entrevista-skybar", proporcao: 1.378 },
    { slug: "lollapalooza", proporcao: 1.013 },
    { slug: "tomorrowland", proporcao: 0.803 },
    { slug: "summer-breeze", proporcao: 0.931 },
  ],
];

/** Cena Bastidores: o Leko produzindo, com artistas, na imprensa e em festivais. */
export function Bastidores() {
  const { t } = useLanguage();

  return (
    <>
      <div className="idxbig rv">{sceneNumber("bastidores")} · {t("bastidores.label")}</div>
      <h2 className="title rv" style={{ fontSize: "clamp(32px,5vw,68px)", marginTop: 12 }}>
        {t("bastidores.heading")}
      </h2>
      <p className="ed-lead rv">{t("bastidores.lead")}</p>

      <div className="bast rv">
        {LINHAS.map((linha) => (
          <div className="bast-linha" key={linha[0].slug}>
            {linha.map((m) => {
              const alt = t(`bastidores.fotos.${m.slug}.alt`);
              const imagem = `/images/bastidores/${m.slug}.webp`;
              return (
                <figure
                  className={`palco-item bast-${m.slug}`}
                  key={m.slug}
                  style={{ "--p": m.proporcao } as CSSProperties}
                >
                  <div className="palco-foto">
                    {m.video ? (
                      <ProductLoop video={m.video} image={imagem} alt={alt} vazio="" />
                    ) : (
                      <Image src={imagem} alt={alt} fill quality={90} sizes="(max-width: 820px) 90vw, 560px" />
                    )}
                  </div>
                  <figcaption>{t(`bastidores.fotos.${m.slug}.legenda`)}</figcaption>
                </figure>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}
