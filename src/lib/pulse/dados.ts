/**
 * Medidas do PULSE em metros, na mesma origem das pranchas: (0,0) é o canto
 * sudoeste do terreno, x cresce para leste e y para norte.
 */
export const TERRENO = { largura: 140, profundidade: 100 };

/** Seções com atalho na barra, na ordem da página. O id é também a âncora do endereço. */
export const SECOES = ["conceito", "implantacao", "plantas", "perspectivas", "metodologia", "producao"] as const;
export type IdSecao = (typeof SECOES)[number];

type Retangulo = [x0: number, y0: number, x1: number, y1: number];

/** Contornos principais da prancha 01, usados nos desenhos em SVG da página. */
export const PISTA: Retangulo = [47, 26, 100, 72];
export const VIP: Retangulo = [54, 76, 84, 90];
export const PALCO: Retangulo = [30, 40, 44, 60];
export const APOIOS: Retangulo[] = [
  [79, 16, 99, 21], // bar sul
  [112, 62, 117, 80], // bar leste
  [74, 87, 82, 90], // bar da área VIP
  [132, 26, 138, 36], // credenciamento
  [132, 64, 138, 74], // bilheteria
  [46, 4, 54, 10], // posto médico
  [114, 90, 118, 96], // brigada
  [120, 92, 128, 96], // loja
  [72, 47, 80, 53], // house mix
  [60, 28, 68, 33], // plataforma PCD
  [6, 70, 14, 78], // produção
  [18, 70, 28, 78], // backline
  [24, 84, 36, 94], // catering
  [28, 14, 36, 20], // quadro geral
  [8, 6, 24, 22], // geradores
];
/** Muros com os vãos das seis saídas, dos acessos de serviço e da entrada. */
export const MUROS: Retangulo[] = [
  [0, 0, 58, 0], [64, 0, 104, 0], [110, 0, 140, 0],
  [0, 100, 45, 100], [51, 100, 86, 100], [90, 100, 104, 100], [110, 100, 140, 100],
  [0, 0, 0, 44], [0, 56, 0, 100],
  [140, 0, 140, 12], [140, 18, 140, 44], [140, 56, 140, 82], [140, 88, 140, 100],
];

/** Recorte comum da prancha 01 e do render de topo usados no comparador, em metros. */
export const RECORTE = { x0: -8, x1: 146, y0: -5.5, y1: 105.5 };

export const PDF = "/docs/pulse-pranchas-a1.pdf";
export const PDF_MB = "4,1 MB";

export const PRANCHA = { largura: 4600, altura: 3249 };
export type IdPrancha = "implantacao" | "palco" | "evacuacao" | "eletrica" | "detalhes" | "perspectiva";
/** foco: centro do detalhe na prancha (0 a 1) e quanto ampliar. */
export const PRANCHAS: { id: IdPrancha; arquivo: string; focos: { cx: number; cy: number; z: number }[] }[] = [
  { id: "implantacao", arquivo: "01-implantacao", focos: [{ cx: 0.285, cy: 0.5, z: 3 }, { cx: 0.44, cy: 0.255, z: 3 }, { cx: 0.735, cy: 0.5, z: 2.8 }] },
  { id: "palco", arquivo: "02-palco", focos: [{ cx: 0.185, cy: 0.5, z: 2.4 }, { cx: 0.557, cy: 0.225, z: 2.3 }, { cx: 0.6, cy: 0.62, z: 2.3 }] },
  { id: "evacuacao", arquivo: "03-evacuacao", focos: [{ cx: 0.46, cy: 0.5, z: 2.4 }, { cx: 0.24, cy: 0.67, z: 2.6 }, { cx: 0.9, cy: 0.13, z: 4 }] },
  { id: "eletrica", arquivo: "04-eletrica-som", focos: [{ cx: 0.22, cy: 0.745, z: 3 }, { cx: 0.5, cy: 0.59, z: 2.8 }, { cx: 0.9, cy: 0.215, z: 4 }] },
  { id: "detalhes", arquivo: "05-detalhes", focos: [{ cx: 0.24, cy: 0.64, z: 2.2 }, { cx: 0.387, cy: 0.215, z: 3.2 }, { cx: 0.9, cy: 0.275, z: 4 }] },
  { id: "perspectiva", arquivo: "06-perspectiva", focos: [{ cx: 0.335, cy: 0.37, z: 2.8 }, { cx: 0.425, cy: 0.215, z: 3 }, { cx: 0.58, cy: 0.71, z: 2.6 }] },
];

export type IdVista = "aerea" | "publico" | "palco" | "dj" | "entrada" | "dia" | "topo";
/** Posição e alvo reais da câmera na cena 3D, em metros. abertura: ângulo horizontal, em graus. */
export const VISTAS: { id: IdVista; altura: number; camera: { x: number; y: number; ax: number; ay: number; abertura: number } | null }[] = [
  { id: "aerea", altura: 1440, camera: { x: 137, y: 17, ax: 59, ay: 52.5, abertura: 67 } },
  { id: "publico", altura: 1440, camera: { x: 70.6, y: 50, ax: 37, ay: 50, abertura: 81 } },
  { id: "palco", altura: 1440, camera: { x: 62.5, y: 38.5, ax: 37, ay: 50.8, abertura: 69 } },
  { id: "dj", altura: 1440, camera: { x: 38.5, y: 50, ax: 60, ay: 50, abertura: 87 } },
  { id: "entrada", altura: 1440, camera: { x: 153, y: 45.5, ax: 104, ay: 52.5, abertura: 74 } },
  { id: "dia", altura: 1440, camera: { x: 182, y: -52, ax: 70, ay: 49, abertura: 57 } },
  { id: "topo", altura: 1830, camera: null },
];
export const LARGURA_VISTA = 2560;
