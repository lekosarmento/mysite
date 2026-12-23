"use client";

import Image from "next/image";

import { useLanguage } from "@/lib/LanguageContext";
import { sceneNumber } from "@/components/deck/scenes";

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
        <figure>
          <div className="evento-foto">
            <Image src="/images/eventos/grea.webp" alt="" fill quality={90} sizes="(max-width: 820px) 90vw, 42vw" />
          </div>
          <figcaption>{t("eventos.caption")}</figcaption>
        </figure>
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
          <h3 className="palco-cat">{t("eventos.privadosTitle")}</h3>
          <p className="evento-privados">{privados.join(" · ")}</p>
        </div>
      </div>
    </>
  );
}
