"use client";

import { useLanguage } from "@/lib/LanguageContext";
import { sceneNumber } from "@/components/deck/scenes";
import { TechDetail } from "@/components/ui/TechDetail";

interface ProductItem {
  /** o resultado que o cliente leva, não o serviço */
  title: string;
  desc: string;
  /** caso real que sustenta a promessa */
  proof: string;
  /** só nos itens que envolvem tecnologia */
  tech?: string[];
  detail?: string;
}

/**
 * Cena Soluções (tema paper2): o que o cliente ganha, com um caso real em cada
 * linha. O detalhe técnico fica recolhido, pra quem quiser saber como.
 */
export function Products() {
  const { t } = useLanguage();
  const items = t("products.items") as ProductItem[];

  return (
    <>
      <div className="prodhead rv">
        <div className="idxbig">{sceneNumber("construo")} · {t("products.label")}</div>
        <h2 className="title" style={{ fontSize: "clamp(34px,5vw,70px)", marginTop: 12 }}>
          {t("products.heading")}
        </h2>
        <p className="ed-lead">{t("products.lead")}</p>
      </div>

      <div className="ganhos rv">
        {items.map((item) => (
          <article className="ganho" key={item.title}>
            <h3 className="ganho-t">{item.title}</h3>
            <p className="ganho-d">{item.desc}</p>
            <p className="ganho-p">
              <strong>{t("products.proofLabel")}:</strong> {item.proof}
            </p>
            <TechDetail
              detail={item.detail}
              labelMore={t("products.moreDetails") as string}
              labelLess={t("products.lessDetails") as string}
            />
          </article>
        ))}
      </div>
    </>
  );
}
