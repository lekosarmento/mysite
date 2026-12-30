"use client";

import Image from "next/image";

import { useLanguage } from "@/lib/LanguageContext";
import { sceneNumber } from "@/components/deck/scenes";
import { PALCO, type Artista } from "./palco-dados";

function iniciais(nome: string) {
  return nome.split(" ").slice(0, 2).map((p) => p[0]).join("");
}

function Retrato({ artista }: { artista: Artista }) {
  return (
    <li className={`palco-item${artista.larga ? " palco-larga" : ""}`}>
      <div className="palco-foto">
        {artista.credito || artista.foto ? (
          <Image
            src={`/images/artistas/${artista.slug}.webp`}
            alt=""
            fill
            quality={90}
            sizes={artista.larga ? "(max-width: 820px) 60vw, 300px" : "(max-width: 820px) 30vw, 150px"}
          />
        ) : (
          <span aria-hidden>{iniciais(artista.nome)}</span>
        )}
      </div>
      <div className="palco-nome">{artista.nome}</div>
    </li>
  );
}

/** Fotos do Leko tocando. A primeira é a de destaque; a legenda é só o lugar. */
const DJ_FOTOS = [
  { slug: "skybar-noite", lugar: "Skybar", alt: "palco.djAltSkybar", sizes: "(max-width: 820px) 60vw, 560px" },
  { slug: "skybar-pista", lugar: "Skybar", alt: "palco.djAltPista", sizes: "(max-width: 820px) 40vw, 300px" },
  { slug: "goa-shantti", lugar: "Goa Shantti", alt: "palco.djAltGoa", sizes: "(max-width: 820px) 40vw, 300px" },
];

/** O Leko também toca. Fica fora da lista PALCO, que é só de artistas contratados. */
function LekoDj() {
  const { t } = useLanguage();
  return (
    <section className="dj rv">
      <div className="dj-texto">
        <h3>{t("palco.djTitle")}</h3>
        <p>{t("palco.djText")}</p>
      </div>
      <div className="dj-fotos">
        {DJ_FOTOS.map((f) => (
          <figure className={`palco-item dj-${f.slug}`} key={f.slug}>
            <div className="palco-foto">
              <Image src={`/images/dj/${f.slug}.webp`} alt={t(f.alt)} fill quality={90} sizes={f.sizes} />
            </div>
            <figcaption>{f.lugar}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

/** Cena Palco: artistas e palestrantes que o Leko já trouxe, por categoria. */
export function Palco() {
  const { t } = useLanguage();
  const comCredito = PALCO.flatMap((g) => g.artistas).filter((a) => a.credito);

  return (
    <>
      <div className="idxbig rv">{sceneNumber("palco")} · {t("palco.label")}</div>
      <h2 className="title rv" style={{ fontSize: "clamp(32px,5vw,68px)", marginTop: 12 }}>
        {t("palco.heading")}
      </h2>
      <p className="ed-lead rv">{t("palco.lead")}</p>

      <div className="palco rv">
        {PALCO.map((g) => (
          <section className={`palco-grupo palco-${g.id}`} key={g.id}>
            <h3 className="palco-cat">{t(`palco.${g.id}`)}</h3>
            <ul className="palco-lista">
              {g.artistas.map((a) => (
                <Retrato artista={a} key={a.slug} />
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* as licenças CC exigem autor, licença, link e aviso de adaptação */}
      <details className="palco-creditos rv">
        <summary>{t("palco.credits")}</summary>
        <p>
          {comCredito.map((a) => (
            <span key={a.slug}>
              {a.nome}:{" "}
              <a href={a.credito!.fonte} target="_blank" rel="noopener noreferrer">{a.credito!.autor}</a>
              {", "}
              {a.credito!.licencaUrl ? (
                <a href={a.credito!.licencaUrl} target="_blank" rel="noopener noreferrer license">{a.credito!.licenca}</a>
              ) : (
                a.credito!.licenca
              )}
              {". "}
            </span>
          ))}
          {t("palco.adapted")}
        </p>
      </details>

      <LekoDj />
    </>
  );
}
