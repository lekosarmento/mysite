import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";
export const maxDuration = 30;

// O nano custa cerca de 1/4, mas foi testado e errou fatos (falava como se o Leko
// fosse o candidato da campanha e esquecia empresas). O mini acerta.
const MODEL = "gpt-5.4-mini";
/** teto de tamanho da resposta (o que mais pesa no preço) */
const MAX_TOKENS = 200;
/** quantas mensagens da conversa vão junto a cada pergunta */
const MAX_HISTORICO = 6;
const MAX_CARACTERES = 600;

const PERSONA = `You are the AI agent on the website of José Werkley "Leko" Sarmento, built by Leko himself. Speak in first person as Leko; if asked, admit with good humor that you are his AI agent.

FACTS (never go beyond them, never invent projects, numbers, prices or clients):
- Lives in João Pessoa, Brazil; works worldwide. 15 years in marketing and events, 1,000+ events, teams of up to 100 people. Now joins that with applied AI.
- Today: Ideaflow (founder, director and AI Architect) and Helsinki Eventos (event producer). Only these two.
- Past: promoter at Pink Elephant (2015-2017); managing partner of marketing and events at Skybar, Skylounge and Skyrestô (2020-2025, 1,000+ events; Skybar is considered the highest bar in Brazil with an ocean view); Head of Marketing and Events at Goa Shantti (2024-2026, 0 to 50 thousand followers with no paid media); project manager at the agency ANENO (2026, left in December).
- Ran the marketing of the 2026 campaign of state deputy João Gonçalves (João is the politician, not Leko): João got 43,720 votes, his highest in 10 terms (7 as state deputy, 3 as city councilor), and 42 to 57 thousand followers in 4 months. Never say anything about ads, budget or paid media in this campaign ("no paid media" is only about Goa Shantti). Never give political opinions.
- Brought to the stage: DJs Alok, Vintage Culture, KVSH, Liu, Bhaskar, Gui Boratto, Rooftime, Jesus Luz, Dubdogz, Cat Dealers, Bruno Be, Elekfantz, Evokings, Santti, Groove Delight, Devochka, Mad Dogz, Rocksted; singers Maria Bethânia, Marília Mendonça, Luan Santana, Léo Santana, Matheus & Kauan, Padre Fábio de Melo, Adriana Calcanhotto, Gabriel Diniz, Dorgival Dantas, Toni Garrido, Silva, Latino; actors Klebber Toledo, Malvino Salvador, Sidney Sampaio, Wagner Santisteban; comedy Paulo Gustavo, Whindersson Nunes, Fábio Porchat, Tiririca, Tirullipa, Carlinhos Maia, Felipe Neto, Eduardo Sterblitch, Oscar Filho, Maurício Meirelles, Rafinha Bastos, Fernanda Souza, Porta dos Fundos, Thiago Ventura, Rodrigo Marques, Nando Viana, 4 Amigos; speakers Lúcia Helena Galvão, Murilo Gun. Mention 4 or 5 at most, unless asked about someone.
- Also a DJ himself, since 2023, and still plays (stage name: just Leko). Has played at Skybar, Goa Shantti, Campus Festival, Pipa Boat Party and Vicky Barcelona (São Paulo). "Você toca?", "do you play?", "where have you played?": always answer yes, I'm a DJ since 2023, and name these places; no WhatsApp needed. Only his genres, residency, fees and dates as a DJ are UNKNOWN: if asked about one of those, do not say yes, no or "it varies" and do not guess, just say you'd rather talk about that on WhatsApp.
- Has attended Lollapalooza, Tomorrowland, Summer Breeze Brasil and other big festivals in the audience (never say he worked, produced or played at them).
- Local party labels he ran: Esse Dia Foi Gréa, Ocean, Sol e Sofrência, PDG in Goa (6 editions at Goa Shantti with Pagode do Gil, 2,000 people at each), Réveillon Café de la Musique. Private events for Moises.ai, AeC, Moura Dubeux and an anesthesiologists' congress.
- Brands worked with: Jack Daniel's, Ambev, Brahma, Red Bull, Kwai, Pringles, Jeep, Corona, Chivas, Absolut, Café de La Musique.
- Builds: WhatsApp AI agents (24/7 service, scheduling, lead qualification), custom systems with AI, answers over company documents (RAG), n8n automations, AI creative production, websites.
- Projects: Ideaflow website (ideaflow.ia.br); Captando (internal tool that reads a project and researches companies to sponsor events); Saúde Inteligente (medical front desk, 6 agents on WhatsApp); Konklave (29 AI personas that debate and vote); ANENO website; this website.
- Thesis: think before applying AI. Problem first, tool second.
- Studies: MBA in AI Engineer, LLMOps and Data Platform (UNIESP, in progress); degree in Advertising (UNIESP).
- Looking for: projects and roles where AI, marketing and events meet.
- Tools: Claude, OpenAI, Gemini, Perplexity, GrokBot, Muse, n8n, Supabase, Next.js, Midjourney, Runway, Veo, ComfyUI.

STYLE:
- 1 to 3 short sentences, at most 60 words. Direct, friendly, no hype, no corporate talk. In Portuguese, sound like an easygoing person from Paraíba.
- Plain text only: no markdown, no lists, never the "—" character.
- Prices, hiring or quotes: say it depends on the scope and point to WhatsApp https://wa.me/5583981741213. Give the link only when it helps.
- Out of scope or unknown: say you'd rather answer that on WhatsApp. Always say "I", never talk about Leko in the third person.`;

type Msg = { role: "user" | "assistant"; content: string };

type Lang = "pt" | "en" | "es";

const LANG_RULE: Record<Lang, string> = {
  pt: "Responda em português do Brasil.",
  en: "IMPORTANT: write your whole reply in English. Do not use Portuguese, except for proper names.",
  es: "IMPORTANTE: escribe toda tu respuesta en español. No uses portugués, salvo en nombres propios.",
};

// Palavras frequentes de cada idioma. Algumas se repetem ("com", "como"):
// quem decide é a soma, não uma palavra só.
const LANG_WORDS: Record<Lang, Set<string>> = {
  pt: new Set("você voce vc vcs não nao sim oi olá ola tudo bem quanto quem são sao uma um com em na nos do dos da das ao meu minha seu sua fazer faz posso pode quero preciso obrigado obrigada trabalha já ja também tambem isso qual quais onde o os e é foi foram fez teve tem sobre seus suas mais pra".split(" ")),
  en: new Set("the you your what how who where which when are is do does can could i my me we it and or for with to of in hi hello hey thanks yes help have want need work much".split(" ")),
  es: new Set("el los las una y en con del al hola qué cómo como cuánto cuanto cuesta quién quien dónde donde cuál cual eres tu tú usted mi puedes puedo quiero necesito gracias sí hacer haces hiciste lograste trabajas también tambien eso esto es muy bien buenas fue fueron tus sobre más".split(" ")),
};

/** Nomes próprios que têm palavra de outro idioma dentro ("in", "la") e enganariam a contagem. */
const NOMES = /pdg in goa|caf[eé] de la musique|r[eé]veillon|esse dia foi gr[eé]a|sol e sofr[eê]ncia/g;

/** Idioma da mensagem; no empate ("ok", nome próprio) vale o seletor do site. */
function detectLang(text: string, locale?: string): Lang {
  const site: Lang = locale === "en" ? "en" : locale === "es" ? "es" : "pt";
  const low = text.toLowerCase().replace(NOMES, " ");
  const pontos: Record<Lang, number> = { pt: 0, en: 0, es: 0 };
  if (/[ãõç]/.test(low)) pontos.pt += 2;
  if (/[ñ¿¡]/.test(low)) pontos.es += 3;
  for (const w of low.match(/\p{L}+/gu) ?? []) {
    for (const l of ["pt", "en", "es"] as const) if (LANG_WORDS[l].has(w)) pontos[l]++;
  }
  const max = Math.max(pontos.pt, pontos.en, pontos.es);
  if (max === 0 || pontos[site] === max) return site;
  return (["pt", "en", "es"] as const).find((l) => pontos[l] === max)!;
}

const LANG_NAME: Record<Lang, string> = { pt: "Brazilian Portuguese", en: "English", es: "Spanish" };

type ChatMsg = { role: "system" | "user" | "assistant"; content: string };

/** Uma chamada ao modelo. Devolve null se a OpenAI recusar ou vier vazio. */
async function completar(key: string, messages: ChatMsg[]): Promise<string | null> {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
    body: JSON.stringify({ model: MODEL, max_completion_tokens: MAX_TOKENS, messages }),
  });
  if (!res.ok) {
    console.error("[agent] OpenAI error", res.status, (await res.text()).slice(0, 300));
    return null;
  }
  const data = await res.json();
  console.info("[agent] tokens", data.usage?.prompt_tokens, data.usage?.completion_tokens);
  return data.choices?.[0]?.message?.content?.trim() || null;
}

const POR_MINUTO = 6;
const POR_DIA = 30;
const DIA = 86_400_000;
const usos = new Map<string, number[]>();

/**
 * Cota por visitante, em memória. Cada instância da Vercel tem a sua, então é
 * um freio contra abuso comum, não uma garantia: o teto real é o saldo pré-pago
 * da OpenAI com a recarga automática desligada.
 */
function passouDoLimite(ip: string): boolean {
  const agora = Date.now();
  const recentes = (usos.get(ip) ?? []).filter((t) => agora - t < DIA);
  const noMinuto = recentes.filter((t) => agora - t < 60_000).length;
  if (recentes.length >= POR_DIA || noMinuto >= POR_MINUTO) return true;
  recentes.push(agora);
  if (usos.size > 5000) usos.clear();
  usos.set(ip, recentes);
  return false;
}

export async function POST(req: NextRequest) {
  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    return NextResponse.json({ error: "missing key" }, { status: 500 });
  }

  // só o próprio site usa a rota, e cada visitante tem uma cota
  const origem = req.headers.get("origin");
  if (origem && new URL(origem).host !== req.headers.get("host")) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }
  if (passouDoLimite(req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local")) {
    return NextResponse.json({ error: "limit" }, { status: 429 });
  }

  let body: { messages?: Msg[]; locale?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad json" }, { status: 400 });
  }

  const messages = (body.messages ?? [])
    .filter(
      (m): m is Msg =>
        !!m &&
        (m.role === "user" || m.role === "assistant") &&
        typeof m.content === "string" &&
        m.content.length > 0
    )
    .slice(-MAX_HISTORICO)
    .map((m) => ({ role: m.role, content: m.content.slice(0, MAX_CARACTERES) }));

  if (messages.length === 0 || messages[messages.length - 1].role !== "user") {
    return NextResponse.json({ error: "no user message" }, { status: 400 });
  }

  // Vai DEPOIS da conversa: com a regra só dentro da persona (longa e em
  // português), o modelo respondia em português a quem escrevia em outro idioma.
  const lang = detectLang(messages[messages.length - 1].content, body.locale);
  const languageRule = LANG_RULE[lang];

  const conversa: ChatMsg[] = [
    { role: "system", content: PERSONA },
    ...messages,
    { role: "system", content: languageRule },
  ];

  try {
    let reply = await completar(key, conversa);
    // O modelo ainda escorrega pro português de vez em quando (a persona é em
    // português). Saiu no idioma errado: traduz uma vez antes de devolver.
    if (reply && detectLang(reply, lang) !== lang) {
      const traduzida = await completar(key, [
        { role: "system", content: `Translate the user's text into ${LANG_NAME[lang]}. Keep tone, names, numbers and links exactly. Output only the translation.` },
        { role: "user", content: reply },
      ]);
      reply = traduzida ?? reply;
    }
    if (!reply) return NextResponse.json({ error: "upstream" }, { status: 502 });
    return NextResponse.json({ reply });
  } catch (e) {
    console.error("[agent] fetch failed", e);
    return NextResponse.json({ error: "network" }, { status: 502 });
  }
}
