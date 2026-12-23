"use client";

import Image from "next/image";

import { useLanguage } from "@/lib/LanguageContext";
import { sceneNumber } from "@/components/deck/scenes";

interface Casa {
  name: string;
  image: string;
  period: string;
  role: string;
  desc: string;
  /** número da passagem, quando existe um */
  value?: string;
  label?: string;
}

/** Cena Casas (tema terra): as casas em que o Leko trabalhou por dentro, em ordem de data. */
export function Casas() {
  const { t } = useLanguage();
  const items = t("casas.items") as Casa[];

  return (
    <>
      <div className="idxbig rv">{sceneNumber("casas")} · {t("casas.label")}</div>
      <h2 className="title rv" style={{ fontSize: "clamp(32px,5vw,68px)", marginTop: 12 }}>
        {t("casas.heading")}
      </h2>
      <p className="ed-lead rv">{t("casas.lead")}</p>

      <div className="casas rv">
        {items.map((c) => (
          <article key={c.name}>
            <div className="casa-foto">
              <Image src={c.image} alt="" fill quality={90} sizes="(max-width: 820px) 90vw, 30vw" />
              <h3 className="casa-nome">{c.name}</h3>
            </div>
            <div className="casa-info">
              <div>
                <p className="casa-papel">{c.role}<span>{c.period}</span></p>
                <p className="casa-desc">{c.desc}</p>
              </div>
              {c.value && <p className="casa-num"><strong>{c.value}</strong> {c.label}</p>}
            </div>
          </article>
        ))}
      </div>
      <p className="casa-credito rv">{t("casas.credit")}</p>
    </>
  );
}
