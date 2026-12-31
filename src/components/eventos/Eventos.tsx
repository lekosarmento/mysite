"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useSyncExternalStore, type CSSProperties } from "react";
import { ProductLoop } from "@/components/ui/ProductLoop";
import { useLanguage } from "@/lib/LanguageContext";
import { marcarVolta } from "@/lib/retorno";
import { CONTRATADOS, CURRICULO, EMAIL, IDEAFLOW, INICIO_CARREIRA, OUTROS, WHATSAPP } from "@/lib/eventos/dados";
import { TEXTOS } from "@/lib/eventos/textos";
import { Barra } from "./Barra";
import { Cabine } from "./Cabine";
import { Metodo } from "./Metodo";
import { Numero } from "./Numero";
import { Secao } from "./Secao";

const IMG = "/images/trajetoria";
const VID = "/videos/trajetoria";
const anosAgora = () => new Date().getFullYear() - INICIO_CARREIRA;

function Foto({ nome, alt, legenda, p, sizes, classe = "" }: { nome: string; alt: string; legenda?: string; p: number; sizes: string; classe?: string }) {
  return (
    <figure className={`ev-foto ${classe}`} style={{ "--p": p } as CSSProperties}>
      <div><Image src={`${IMG}/${nome}.webp`} alt={alt} fill sizes={sizes} quality={90} /></div>
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  );
}

function Loop({ nome, alt, legenda, p, video, poster, classe = "" }: { nome?: string; alt: string; legenda?: string; p: number; video?: string; poster?: string; classe?: string }) {
  return (
    <figure className={`ev-foto ${classe}`} style={{ "--p": p } as CSSProperties}>
      <div><ProductLoop video={video ?? `${VID}/${nome}`} image={poster ?? `${IMG}/${nome}.webp`} alt={alt} vazio="" /></div>
      {legenda && <figcaption>{legenda}</figcaption>}
    </figure>
  );
}

const Fatos = ({ itens }: { itens: [string, string][] }) => (
  <dl className="ev-fatos rv">{itens.map(([v, r]) => <div key={r}><dt>{r}</dt><dd>{v}</dd></div>)}</dl>
);

const Fiz = ({ titulo, itens }: { titulo: string; itens: string[] }) => (
  <div className="ev-fiz rv"><h4>{titulo}</h4><p>{itens.join(" · ")}</p></div>
);

/** Portfólio de produção executiva. Página fora do deck da home, com os mesmos temas e componentes. */
export function Eventos() {
  const { locale } = useLanguage();
  const t = TEXTOS[locale];
  const anos = useSyncExternalStore(() => () => {}, anosAgora, anosAgora);

  useEffect(() => marcarVolta, []);

  const whats = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(t.fim.mensagem)}`;

  return (
    <div className="ev" lang={locale}>
      <Barra t={t.barra} />
      <main>
        <Secao tema="ink" classe="ev-abertura">
          <div className="ab-foto"><Image src={`${IMG}/abertura.webp`} alt={t.abertura.alt} fill priority sizes="100vw" quality={90} /></div>
          <div className="ab-copia">
            <p className="kick rv">{t.abertura.kicker}</p>
            <h1 className="big rv">{t.abertura.titulo}</h1>
            <p className="ed-lead rv">{t.abertura.texto}</p>
            <div className="pills rv">
              <a className="pill solid" href="#numeros">{t.abertura.explorar}</a>
              <Link className="pill" href="/projetos/pulse">{t.abertura.pulse}</Link>
            </div>
            <a className="ev-link rv" href={CURRICULO} download>{t.abertura.cv}</a>
          </div>
        </Secao>

        <Secao id="numeros" tema="paper" classe="ev-numeros">
          <div className="idxbig rv">{t.numeros.label}</div>
          <div className="nm-topo">
            <p className="nm-anos rv"><strong suppressHydrationWarning>{anos}</strong> <span><b>{t.numeros.anos[0]}</b> {t.numeros.anos[1]}</span></p>
            <h2 className="title rv">{t.numeros.titulo}</h2>
          </div>
          <ul className="nm-lista rv">
            {t.numeros.itens.map((n) => (
              <li key={n.contexto}>
                <strong><Numero valor={n.valor} /></strong>
                <p><b>{n.rotulo}</b>{n.contexto}</p>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao id="projetos" tema="ink" classe="ev-grea">
          <div className="idxbig rv">{t.projetos.label}</div>
          <h2 className="title rv">{t.projetos.titulo}</h2>
          <Loop classe="rv ev-larga" nome="grea" alt={t.grea.alt} p={2} />
          <div className="ev-duas">
            <div>
              <h3 className="ev-nome rv">Esse Dia Foi Gréa</h3>
              <p className="ev-papel rv">{t.grea.papel}</p>
            </div>
            <div>
              <p className="ev-frase rv">{t.grea.frase}</p>
              <p className="ev-texto rv">{t.grea.texto}</p>
              <Fatos itens={t.grea.fatos} />
              <Fiz titulo={t.projetos.papel} itens={t.grea.fiz} />
            </div>
          </div>
        </Secao>

        <Secao tema="ink" classe="ev-ocean" rotulo="OCEAN">
          <div className="oc-torre">
            <div className="oc-titulo">
              <h3 className="big rv">OCEAN</h3>
              <p className="ev-papel rv">{t.ocean.papel}</p>
            </div>
            <Loop classe="rv oc-drone" video="/videos/eventos/ocean-drone" poster="/images/eventos/ocean-drone.webp" alt={t.ocean.altDrone} legenda={t.ocean.legDrone} p={1.78} />
            <div className="oc-texto">
              <p className="oc-andar rv">{t.ocean.andar}</p>
              <p className="ev-frase rv">{t.ocean.frase}</p>
              <p className="ev-texto rv">{t.ocean.texto}</p>
              <dl className="oc-ficha rv">
                <div><dt>{t.ocean.estreia}</dt><dd>{t.ocean.elenco}</dd></div>
                <div><dt>{t.ocean.marcasTitulo}</dt><dd>Coca-Cola, Dewar&apos;s, Heineken, Bombay, Grey Goose, Burn, UNIESP</dd></div>
              </dl>
            </div>
            <Foto classe="rv oc-cima" nome="ocean-cima" alt={t.ocean.altCima} legenda={t.ocean.legCima} p={0.8} sizes="(max-width: 820px) 90vw, 34vw" />
          </div>
          <div className="oc-depois">
            <div className="rv">
              <h4>{t.ocean.edicoesTitulo}</h4>
              <ul>{t.ocean.edicoes.map((e) => <li key={e.nome}><span>{e.data}</span><strong>{e.nome}</strong><span>{e.publico}</span></li>)}</ul>
            </div>
            <Foto classe="rv" nome="ocean-bruno" alt={t.ocean.altBruno} legenda={t.ocean.legBruno} p={1.78} sizes="(max-width: 820px) 90vw, 36vw" />
          </div>
        </Secao>

        <Secao tema="sand" classe="ev-kawaii" rotulo="Kawaii Beach Club">
          <div className="kw-topo">
            <Loop classe="rv" nome="kawaii" alt={t.kawaii.alt} legenda={t.kawaii.legenda} p={0.8} />
            <div>
              <h3 className="title rv">Kawaii Beach Club</h3>
              <p className="ev-papel rv">{t.kawaii.papel}</p>
              <p className="ev-frase rv">{t.kawaii.frase}</p>
              <p className="ev-texto rv">{t.kawaii.texto}</p>
              <Fatos itens={t.kawaii.fatos} />
            </div>
          </div>
          <ol className="kw-dia rv">
            {t.kawaii.dia.map((d) => <li key={d.hora}><span>{d.hora}</span><strong>{d.titulo}</strong><p>{d.texto}</p></li>)}
          </ol>
          <Fiz titulo={t.projetos.papel} itens={t.kawaii.fiz} />
          <p className="ev-nota rv">{t.kawaii.cozinha}</p>
        </Secao>

        <Secao tema="paper2" classe="ev-goa" rotulo="Goa Shantti">
          <div className="ev-duas">
            <div>
              <h3 className="title rv">Goa Shantti</h3>
              <p className="ev-papel rv">{t.goa.papel}</p>
            </div>
            <div>
              <p className="ev-frase rv">{t.goa.frase}</p>
              <p className="ev-texto rv">{t.goa.texto}</p>
            </div>
          </div>
          <Fatos itens={t.goa.fatos} />
          <div className="ev-tira rv">
            <Foto nome="pdg" alt={t.goa.altPdg} legenda={t.goa.legPdg} p={0.668} sizes="(max-width: 820px) 90vw, 22vw" />
            <Foto nome="cafe" alt={t.goa.altCafe} legenda={t.goa.legCafe} p={1.333} sizes="(max-width: 820px) 90vw, 42vw" />
            <Foto nome="reveillon" alt={t.goa.altReveillon} legenda={t.goa.legReveillon} p={1.78} sizes="(max-width: 820px) 90vw, 50vw" />
          </div>
        </Secao>

        <Secao tema="terra" classe="ev-sky" rotulo="Grupo Sky">
          <div className="sk">
            <div>
              <h3 className="big rv">1.000+</h3>
              <p className="ev-nome rv">Skybar, SkyRestô, SkyLounge</p>
              <p className="ev-papel rv">{t.sky.papel}</p>
            </div>
            <div>
              <Loop classe="rv" nome="sky" alt={t.sky.alt} legenda={t.sky.legenda} p={1.78} />
              <p className="ev-frase rv">{t.sky.frase}</p>
              <p className="ev-texto rv">{t.sky.texto}</p>
              <Fiz titulo={t.projetos.papel} itens={t.sky.fiz} />
            </div>
          </div>
        </Secao>

        <Secao id="shows" tema="ink" classe="ev-shows">
          <div className="idxbig rv">{t.shows.label}</div>
          <h2 className="title rv">{t.shows.titulo}</h2>
          <p className="ed-lead rv">{t.shows.texto}</p>
          <ul className="sh-cartaz rv">
            {t.shows.itens.map((s) => (
              <li key={s.nome + (s.obra ?? "")}>
                <strong>{s.nome}</strong>
                <span>{s.obra ?? s.nota}</span>
                <span className="sh-n">{s.publico && <><b>{s.publico}</b> {t.shows.pessoas}</>}</span>
              </li>
            ))}
          </ul>
          <div className="ev-tira rv">
            <Foto nome="com-murilo" alt={t.shows.altM} legenda={t.shows.legM} p={1.5} sizes="(max-width: 820px) 90vw, 36vw" />
            <Foto nome="paulo-gustavo" alt={t.shows.altP} legenda={t.shows.legP} p={0.75} sizes="(max-width: 820px) 45vw, 17vw" />
            <Foto nome="com-luan" alt={t.shows.altL} legenda={t.shows.legL} p={0.84} sizes="(max-width: 820px) 45vw, 21vw" />
            <Foto nome="com-whindersson" alt={t.shows.altW} legenda={t.shows.legW} p={0.94} sizes="(max-width: 820px) 45vw, 22vw" />
            <Foto nome="com-thiago" alt={t.shows.altT} legenda={t.shows.legT} p={0.75} sizes="(max-width: 820px) 45vw, 18vw" />
          </div>
        </Secao>

        <Secao id="artistas" tema="paper" classe="ev-artistas">
          <div className="idxbig rv">{t.artistas.label}</div>
          <h2 className="title rv">{t.artistas.titulo}</h2>
          <p className="ed-lead rv">{t.artistas.texto}</p>
          <ul className="ar-nomes rv">{CONTRATADOS.map((n) => <li key={n}>{n}</li>)}</ul>
          <div className="ev-tira rv">
            {t.artistas.fotos.map((f) => <Foto key={f.slug} nome={f.slug} alt={f.alt} legenda={f.legenda} p={f.p} sizes="(max-width: 820px) 90vw, 45vw" />)}
          </div>
          <div className="ar-outros rv">
            <h3>{t.artistas.outrosTitulo}</h3>
            <p>{t.artistas.outrosTexto}</p>
            <p>{OUTROS.join(" · ")}</p>
          </div>
        </Secao>

        <Secao tema="paper2" classe="ev-helsinki" rotulo={t.helsinki.titulo}>
          <div className="hk">
            <Loop classe="rv" nome="moises" alt={t.helsinki.alt} legenda={t.helsinki.legenda} p={0.5625} />
            <div>
              <div className="idxbig rv">{t.helsinki.label}</div>
              <h2 className="title rv">{t.helsinki.titulo}</h2>
              <p className="ed-lead rv">{t.helsinki.texto}</p>
              <p className="ev-frase rv">{t.helsinki.moises}</p>
              <div className="hk-listas rv">
                <div><h3>{t.helsinki.tiposTitulo}</h3><p>{t.helsinki.tipos.join(" · ")}</p></div>
                <div><h3>{t.helsinki.clientesTitulo}</h3><p>{t.helsinki.clientes.join(" · ")}</p></div>
                <div><h3>{t.helsinki.fizTitulo}</h3><p>{t.helsinki.fiz}</p></div>
              </div>
            </div>
          </div>
        </Secao>

        <Secao tema="terra" classe="ev-patrocinio" rotulo={t.patrocinio.label}>
          <div className="idxbig rv">{t.patrocinio.label}</div>
          <h2 className="rv"><span className="big">{t.patrocinio.valor}</span><span className="ev-frase">{t.patrocinio.titulo}</span></h2>
          <div className="pt-barra rv">
            {t.patrocinio.itens.map((p, i) => <div key={p.nome} style={{ flexGrow: i ? 1 : 4 }}><strong>{p.valor}</strong><b>{p.nome}</b><span>{p.marcas}</span></div>)}
          </div>
          <p className="ev-texto rv">{t.patrocinio.texto}</p>
        </Secao>

        <Secao id="metodo" tema="sand">
          <div className="idxbig rv">{t.metodo.label}</div>
          <h2 className="title rv">{t.metodo.titulo}</h2>
          <p className="ed-lead rv">{t.metodo.texto}</p>
          <Metodo t={t.metodo} />
        </Secao>

        <Secao tema="ink" rotulo={t.rider.label}>
          <div className="idxbig rv">{t.rider.label}</div>
          <h2 className="title rv">{t.rider.titulo}</h2>
          <p className="ed-lead rv">{t.rider.texto}</p>
          <Cabine t={t.rider} />
          <dl className="rd-areas rv">{t.rider.areas.map((a) => <div key={a.titulo}><dt>{a.titulo}</dt><dd>{a.texto}</dd></div>)}</dl>
          <p className="ev-nota rv">{t.rider.papel}</p>
        </Secao>

        <Secao tema="paper" classe="ev-tec" rotulo={t.tecnologia.label}>
          <div className="ev-duas">
            <div>
              <div className="idxbig rv">{t.tecnologia.label}</div>
              <h2 className="title rv">{t.tecnologia.titulo}</h2>
              <p className="ed-lead rv">{t.tecnologia.texto}</p>
            </div>
            <div>
              <dl className="tc-usos rv">{t.tecnologia.usos.map((u) => <div key={u.titulo}><dt>{u.titulo}</dt><dd>{u.texto}<span>{u.ferramentas}</span></dd></div>)}</dl>
              <p className="ev-nota rv">{t.tecnologia.idea} <a href={IDEAFLOW} target="_blank" rel="noopener noreferrer">{t.tecnologia.ideaLink}</a></p>
            </div>
          </div>
        </Secao>

        <Secao tema="ink" classe="ev-pulse" rotulo="PULSE">
          <div className="ps-foto"><Image src="/images/pulse/vistas/publico.webp" alt={t.pulse.alt} fill sizes="100vw" quality={90} /></div>
          <div className="ps-copia">
            <h2 className="big rv">{t.pulse.titulo}</h2>
            <p className="ev-frase rv">{t.pulse.frase}</p>
            <p className="ev-texto rv">{t.pulse.aviso}</p>
            <div className="pills rv">
              <Link className="pill solid" href="/projetos/pulse">{t.pulse.estudo}</Link>
              <Link className="pill" href="/projetos/pulse#producao">{t.pulse.producao}</Link>
            </div>
          </div>
        </Secao>

        <Secao id="contato" tema="ink" classe="ev-fim">
          <div className="ev-duas">
            <div>
              <h2 className="big rv">{t.fim.titulo}</h2>
              <p className="ed-lead rv">{t.fim.texto}</p>
              <div className="pills rv">
                <a className="pill solid" href={whats} target="_blank" rel="noopener noreferrer">{t.fim.whatsapp}</a>
                <a className="pill" href={`mailto:${EMAIL}`}>{t.fim.email}</a>
              </div>
            </div>
            <ul className="fm-links rv">
              <li><a href={CURRICULO} download>{t.fim.cv}</a></li>
              <li><Link href="/projetos/pulse">{t.fim.pulse}</Link></li>
              <li><a href={IDEAFLOW} target="_blank" rel="noopener noreferrer">{t.fim.idea}</a></li>
              <li><Link href="/">{t.fim.home}</Link></li>
            </ul>
          </div>
          <div className="fm-base rv">
            <dl>{t.formacao.itens.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
            <p>Leko Sarmento, José Werkley Sarmento Dias<br /><a href={whats} target="_blank" rel="noopener noreferrer">+55 83 98174-1213</a><br /><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          </div>
        </Secao>
      </main>
    </div>
  );
}
