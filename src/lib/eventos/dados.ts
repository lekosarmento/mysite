import { PALCO } from "@/components/sections/palco-dados";

/** Fixo a pedido do Leko, igual à home. */
export const ANOS = 20;
export const EMAIL = "lekonegocios@gmail.com";
export const WHATSAPP = "5583981741213";
export const CURRICULO = "/docs/curriculo-leko-sarmento-producao-executiva.pdf";
export const IDEAFLOW = "https://ideaflow.ia.br";

export const SECOES = ["numeros", "projetos", "shows", "artistas", "metodo", "contato"] as const;
export type IdSecao = (typeof SECOES)[number];

/** Atrações de música eletrônica contratadas diretamente pelo Leko. */
export const CONTRATADOS = [
  "Alok", "Bhaskar", "Bruno Be", "Carola", "Cat Dealers", "Dubdogz", "Groove Delight", "Gui Boratto", "Kolombo", "KVSH", "Liu", "LouLou Players",
  "Malifoo", "Martijn ten Velden", "Öwnboss", "Rocksted", "Rooftime", "Shapeless", "Vintage Culture",
];

/** Já aparecem com nome e público na seção de shows. */
const NOS_SHOWS = ["Paulo Gustavo", "Whindersson Nunes", "Adriana Calcanhotto", "4 Amigos", "Luan Santana", "Murilo Gun"];

/** Os demais nomes do portfólio, da mesma lista usada na home. */
export const OUTROS = PALCO.flatMap((g) => g.artistas.map((a) => a.nome)).filter(
  (n) => !CONTRATADOS.includes(n) && !NOS_SHOWS.includes(n),
);

/** Pontos da cabine em % do desenho, na ordem dos textos. */
export const CABINE = [
  { x: 21, y: 47 }, { x: 50, y: 47 }, { x: 6.5, y: 30 }, { x: 50, y: 14 }, { x: 79, y: 27 }, { x: 88, y: 84 },
];
