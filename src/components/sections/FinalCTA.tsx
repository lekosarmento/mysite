"use client";

import { useState } from "react";

import { useLanguage } from "@/lib/LanguageContext";
import { sceneNumber } from "@/components/deck/scenes";

const EMAIL = "werkley.jose@gmail.com";
const WHATSAPP = "https://wa.me/5583981741213?text=Oi%20Leko%2C%20vim%20pelo%20site";

const REDES = [
  { label: "LinkedIn", href: "https://linkedin.com/in/lekosarmento" },
  { label: "Instagram", href: "https://instagram.com/leko_werkley" },
  { label: "GitHub", href: "https://github.com/lekosarmento" },
];

/**
 * Cena Contato (tema ink). O WhatsApp é a ação principal. O e-mail tem botão de
 * copiar porque `mailto:` não faz nada em quem não tem programa de e-mail
 * configurado, e o clique parecia quebrado.
 */
export function FinalCTA() {
  const { t } = useLanguage();
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <>
      <div className="idxbig rv">{sceneNumber("contato")} · {t("menu.contato")}</div>
      <h2
        className="title rv"
        style={{ fontSize: "clamp(36px,6vw,92px)", marginTop: 12, maxWidth: "14ch" }}
      >
        {t("finalCta.heading")}
      </h2>
      <p className="ed-lead rv">{t("finalCta.subtitle")}</p>

      <div className="pills rv">
        <a className="pill solid" href={WHATSAPP} target="_blank" rel="noopener noreferrer">
          {t("finalCta.cta_whatsapp")}
        </a>
        <button type="button" className="pill" onClick={copiar}>
          <span aria-live="polite">{copiado ? t("finalCta.copied") : t("finalCta.copy")}</span>
        </button>
      </div>

      <dl className="contatos rv">
        <div>
          <dt>{t("finalCta.phoneLabel")}</dt>
          <dd><a href="tel:+5583981741213">{t("footer.whatsapp")}</a></dd>
        </div>
        <div>
          <dt>{t("finalCta.emailLabel")}</dt>
          <dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd>
        </div>
        <div>
          <dt>{t("finalCta.networksLabel")}</dt>
          <dd className="contatos-redes">
            {REDES.map((r) => (
              <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer">{r.label}</a>
            ))}
          </dd>
        </div>
        <div>
          <dt>{t("finalCta.baseLabel")}</dt>
          <dd>{t("footer.location")}</dd>
        </div>
      </dl>
    </>
  );
}
