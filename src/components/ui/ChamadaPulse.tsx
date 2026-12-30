"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/LanguageContext";
import { guardarOrigem } from "@/lib/retorno";

/**
 * Chamada do estudo de caso no fim da cena Eventos. Planta e render são o mesmo
 * recorte do terreno; a emenda acompanha o mouse.
 */
export function ChamadaPulse() {
  const { t } = useLanguage();
  const mover = (ev: React.PointerEvent<HTMLElement>) => {
    if (ev.pointerType !== "mouse") return;
    const r = ev.currentTarget.getBoundingClientRect();
    const p = ((ev.clientX - r.left) / r.width) * 100;
    ev.currentTarget.style.setProperty("--emenda", `${Math.min(88, Math.max(12, p))}%`);
  };

  return (
    <div className="chamada-pulse rv">
      <div>
        <p className="chamada-selo">{t("eventos.pulse.selo")}</p>
        <h3>{t("eventos.pulse.titulo")}</h3>
        <p>{t("eventos.pulse.texto")}</p>
        <Link href="/projetos/pulse" className="chamada-link" onClick={() => guardarOrigem("eventos")}>
          {t("eventos.pulse.botao")}
        </Link>
      </div>
      <Link href="/projetos/pulse" className="chamada-imagem" tabIndex={-1} aria-hidden onClick={() => guardarOrigem("eventos")} onPointerMove={mover}>
        <Image src="/images/pulse/chamada-3d.webp" alt="" fill sizes="(max-width: 820px) 100vw, 56vw" />
        <span>
          <Image src="/images/pulse/chamada-planta.webp" alt="" fill sizes="(max-width: 820px) 100vw, 56vw" />
        </span>
      </Link>
    </div>
  );
}
