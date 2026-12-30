"use client";

import Image from "next/image";

import { useLanguage } from "@/lib/LanguageContext";
import { sceneNumber } from "@/components/deck/scenes";
import { ProductLoop } from "@/components/ui/ProductLoop";
import { ChamadaPulse } from "@/components/ui/ChamadaPulse";

/** Cena Eventos: labels locais que o Leko realizou e eventos privados para empresas. */
export function Eventos() {
  const { t } = useLanguage();
  const labels = t("eventos.labels") as { name: string; info?: string }[];
  const privados = t("eventos.privados") as string[];

  return (
    <>
      <div className="idxbig rv">{sceneNumber("eventos")} · {t("eventos.label")}</div>
      <h2 className="title rv" style={{ fontSize: "clamp(32px,5vw,68px)", marginTop: 12 }}>
        {t("eventos.heading")}
      </h2>
      <p className="ed-lead rv">{t("eventos.lead")}</p>

      <div className="eventos rv">
        <div className="evento-col">
          <figure className="evento-grea">
            <div className="evento-foto">
              <Image src="/images/eventos/grea.webp" alt="" fill quality={90} sizes="(max-width: 820px) 90vw, 42vw" />
            </div>
            <figcaption>{t("eventos.caption")}</figcaption>
          </figure>
          <div className="evento-priv">
            <h3 className="palco-cat">{t("eventos.privadosTitle")}</h3>
            <p className="evento-privados">{privados.join(" · ")}</p>
          </div>
        </div>
        <div className="evento-col">
          <div>
            <h3 className="palco-cat">{t("eventos.labelsTitle")}</h3>
            <ul className="evento-labels">
              {labels.map((l) => (
                <li key={l.name}>
                  <strong>{l.name}</strong>
                  {l.info && <span>{l.info}</span>}
                </li>
              ))}
            </ul>
          </div>
          <figure>
            <div className="evento-foto evento-video">
              <ProductLoop
                video="/videos/eventos/ocean-drone"
                image="/images/eventos/ocean-drone.webp"
                alt={t("eventos.oceanAlt")}
                vazio=""
              />
            </div>
            <figcaption>{t("eventos.oceanCaption")}</figcaption>
          </figure>
        </div>
      </div>

      <ChamadaPulse />
    </>
  );
}
