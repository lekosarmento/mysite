import type { IdPrancha, IdSecao, IdVista } from "./dados";

type Prancha = { titulo: string; problema: string; focos: [string, string, string]; alt: string };
type Vista = { titulo: string; texto: string; alt: string };

export interface TextosPulse {
  barra: { voltar: string; voltarCurto: string; aviso: string; idioma: string; tema: string; navegacao: string; secoes: Record<IdSecao, string> };
  abertura: { autoria: string; pergunta: string; alt: string };
  desafio: {
    titulo: string; p1: string; p2: string;
    desenho: string; pessoas: [string, string]; terreno: [string, string]; equipe: [string, string];
    pranchas: [string, string]; perspectivas: [string, string]; lotacao: string;
  };
  comparador: { titulo: string; texto: string; instrucao: string; planta: string; render: string; rotulo: string; altPlanta: string; altRender: string };
  pranchas: {
    titulo: string; texto: string; idiomaPlantas: string; baixar: string; telaCheia: string; inteira: string; lista: string; focos: string;
    itens: Record<IdPrancha, Prancha>;
  };
  vistas: { titulo: string; ampliar: string; mapa: string; itens: Record<IdVista, Vista> };
  metodo: { titulo: string; p1: string; p2: string; passos: { titulo: string; texto: string }[]; alts: string[] };
  fim: { titulo: string; texto: string; baixar: string; eventos: string; conversar: string; voltar: string; nota: string; whatsapp: string };
  visor: { fechar: string; anterior: string; proxima: string; mais: string; menos: string; ajuda: string; ajudaToque: string };
}

const pt: TextosPulse = {
  barra: { voltar: "Voltar ao site", voltarCurto: "Voltar", aviso: "Projeto fictício", idioma: "Idioma", tema: "Alternar tema claro e escuro",
    navegacao: "Seções desta página", secoes: { conceito: "Conceito", implantacao: "Implantação", plantas: "Plantas", perspectivas: "Perspectivas", metodologia: "Metodologia", producao: "Produção" } },
  abertura: {
    autoria: "Um estudo de produção executiva por Leko Sarmento.",
    pergunta: "Como transformar 14 mil metros quadrados em uma experiência para 5 mil pessoas?",
    alt: "Render do palco do PULSE à noite, visto do meio do público, com feixes de luz âmbar e azul abrindo no céu",
  },
  desafio: {
    titulo: "Antes de um artista subir ao palco, milhares de decisões precisam funcionar em conjunto.",
    p1: "Onde as pessoas entram, como circulam, onde as equipes trabalham, como os equipamentos chegam e como cada estrutura se conecta à operação.",
    p2: "O PULSE nasceu como um exercício de produção executiva para explorar essas decisões em um festival de música eletrônica de médio e grande porte.",
    desenho: "Desenho do terreno de 140 por 100 metros com os 5.000 lugares do público, 4.450 na pista e 550 na área VIP",
    pessoas: ["5.000", "pessoas de público projetado. Cada ponto é uma, na posição da planta."],
    terreno: ["14.000 m²", "de terreno, 140 x 100 m"],
    equipe: ["300", "profissionais previstos"],
    pranchas: ["6", "pranchas técnicas"],
    perspectivas: ["7", "perspectivas em 3D"],
    lotacao: "Com a equipe, a lotação considerada no estudo é de 5.300 pessoas.",
  },
  comparador: {
    titulo: "Do traço à experiência",
    texto: "A mesma geometria, duas vezes. De um lado, a implantação cotada. Do outro, a vista de cima em 3D, sem perspectiva e na mesma escala.",
    instrucao: "Arraste a linha para comparar",
    planta: "Planta", render: "3D",
    rotulo: "Posição da linha entre a planta e o render",
    altPlanta: "Planta de implantação do PULSE vista de cima",
    altRender: "Render ortográfico noturno do mesmo terreno, visto de cima",
  },
  pranchas: {
    titulo: "Engenharia da operação",
    texto: "Cada prancha responde a uma pergunta que aparece antes da montagem.",
    idiomaPlantas: "",
    baixar: "Baixar as seis pranchas em PDF", telaCheia: "Abrir em tela cheia", inteira: "Ver a prancha inteira", lista: "Pranchas", focos: "Detalhes desta prancha",
    itens: {
      implantacao: { titulo: "Implantação geral", problema: "Onde fica cada coisa? Público e serviço usam acessos separados, e o backstage ocupa 44 dos 140 metros para a carga chegar sem cruzar a pista.", focos: ["Palco e backstage", "Área VIP e sanitários", "Entrada e catracas"], alt: "Prancha 01, implantação geral, com quadro de ambientes, lotação e cotas do terreno" },
      palco: { titulo: "Palco, planta, vista e corte", problema: "Quem está no fundo enxerga o DJ? O corte traça a linha de visão por cima do público e define a altura do palco, do praticável e da mesa.", focos: ["Planta do palco", "Vista frontal", "Linha de visão"], alt: "Prancha 02, palco em planta, vista frontal e corte, com ficha técnica" },
      evacuacao: { titulo: "Evacuação e emergência", problema: "Por onde cada pessoa sai? O público foi dividido entre seis saídas. O tempo na tabela é só o de passagem pelo vão da saída. Não inclui a caminhada e não representa o tempo total de evacuação. As verificações são referência de estudo, não uma certificação de segurança.", focos: ["Divisão do público", "Rota de socorro", "Critérios de referência"], alt: "Prancha 03, evacuação e emergência, com o público colorido por saída e as rotas de socorro" },
      eletrica: { titulo: "Elétrica e sonorização", problema: "E se um gerador parar? Dois geradores dividem a carga e um terceiro fica de reserva. As cargas são estimativas e dependem do rider e dos fornecedores.", focos: ["Geradores e quadro geral", "Cabos sob o público", "Diagrama unifilar"], alt: "Prancha 04, elétrica e sonorização, com geradores, quadros, cabos e abertura do som" },
      detalhes: { titulo: "Detalhes", problema: "O que se repete precisa funcionar bem. Bar, sanitário, fila, plataforma PCD, barricada e passa-cabo, desenhados em escala 1:50. A prancha também lista o que falta para um evento real.", focos: ["Plataforma PCD", "Sanitários", "O que falta"], alt: "Prancha 05, detalhes de bar, sanitários, entrada, plataforma PCD, barricada e passa-cabo" },
      perspectiva: { titulo: "Perspectiva axonométrica", problema: "Como explicar tudo isso a quem não lê planta? Volumes e nomes no lugar certo, em uma imagem só, para a primeira conversa com a equipe.", focos: ["Palco", "Camarins e docas", "Entrada"], alt: "Prancha 06, perspectiva axonométrica com os setores identificados" },
    },
  },
  vistas: {
    titulo: "Sete pontos de vista", ampliar: "Ampliar", mapa: "Posição da câmera na planta",
    itens: {
      aerea: { titulo: "Vista aérea noturna", texto: "A primeira checagem é de conjunto. Pista cheia, bordas livres e serviço funcionando fora do caminho do público.", alt: "Vista aérea noturna do festival, com a pista cheia, bares iluminados e a cidade ao fundo" },
      publico: { titulo: "Visão do público", texto: "Do meio da pista, o painel precisa aparecer por cima das mãos levantadas. É daqui que a altura do palco se justifica.", alt: "Palco visto do meio do público, com o painel de LED aceso e feixes de luz" },
      palco: { titulo: "Detalhamento do palco", texto: "Palco de 20 x 14 m, LED de 16 x 6 m e cobertura a 11,50 m. As torres de som ficam fora da boca de cena.", alt: "Palco visto de lado, com treliças, torres de som, painel de LED e cabine do DJ" },
      dj: { titulo: "Perspectiva do DJ", texto: "Quem está no palco também faz parte da experiência. A posição da cabine, a relação com o público e a organização da estrutura técnica precisam ser pensadas em conjunto.", alt: "Público visto da cabine do DJ, com os equipamentos em primeiro plano" },
      entrada: { titulo: "Entrada do evento", texto: "Dez linhas de revista e catraca. Quem passa encontra espaço livre antes de chegar aos bares e à pista.", alt: "Entrada do festival com dez catracas, bares iluminados e o palco ao fundo" },
      dia: { titulo: "Vista aérea diurna", texto: "Sem a luz de show, a logística aparece. Docas, geradores, camarins, sanitários e as seis saídas.", alt: "Vista aérea diurna do terreno inteiro, com palco, público, tendas e ruas do entorno" },
      topo: { titulo: "Vista superior", texto: "A mesma escala da prancha 01. Se algo não bate aqui, está errado no desenho ou no modelo.", alt: "Vista superior diurna do terreno, alinhada com a planta de implantação" },
    },
  },
  metodo: {
    titulo: "20 anos de experiência. Novas ferramentas.",
    p1: "Comecei a produzir eventos em 2006. Hoje, utilizo inteligência artificial, programação e modelagem tridimensional para explorar alternativas, antecipar problemas e visualizar decisões antes da montagem.",
    p2: "Neste estudo, combinei meu repertório de produção executiva com ferramentas digitais, com apoio de IA, para desenvolver uma implantação técnica e transformá-la em uma experiência tridimensional.",
    passos: [
      { titulo: "Planejamento operacional", texto: "Lotação, acessos, serviço, energia e linha de visão, antes de qualquer desenho." },
      { titulo: "Geometria e desenho técnico", texto: "Tudo em metros e a partir da mesma origem, para desenho e modelo falarem a mesma língua." },
      { titulo: "Automação com Python", texto: "O código distribui o público, divide as pessoas entre as saídas e calcula os percursos." },
      { titulo: "Arquivos CAD", texto: "As pranchas saem em DXF, organizadas em camadas, blocos e cotas, e depois em PDF A1." },
      { titulo: "Modelagem tridimensional", texto: "O Blender lê as posições do arquivo CAD e levanta os volumes no mesmo lugar." },
      { titulo: "Renderização", texto: "Luz, materiais e câmera no Cycles, o motor de render do Blender." },
      { titulo: "Visualização interativa", texto: "Esta página, onde a planta e o render viram uma coisa só." },
    ],
    alts: ["Corte do palco com a linha de visão do público", "Vista frontal do palco em desenho técnico", "Público dividido por cor conforme a saída", "Vista frontal do palco como arquivo CAD, em fundo escuro", "Modelo 3D do palco, sem materiais", "Render final do palco", "O mesmo palco, parte em desenho e parte em render"],
  },
  fim: {
    titulo: "Um evento começa muito antes do primeiro ingresso.",
    texto: "Este estudo reúne algumas das áreas que fazem parte da minha trajetória profissional. Produção, estratégia, criatividade e tecnologia.",
    baixar: "Baixar pranchas técnicas", eventos: "Conhecer meus eventos reais", conversar: "Conversar comigo", voltar: "Voltar de onde parei",
    nota: "Projeto autoral fictício desenvolvido para fins de portfólio, com apoio de inteligência artificial. As soluções técnicas apresentadas são conceituais e dependem de validação dos profissionais responsáveis antes de qualquer execução.",
    whatsapp: "Oi Leko, vi o projeto PULSE no seu site",
  },
  visor: { fechar: "Fechar", anterior: "Anterior", proxima: "Próxima", mais: "Aproximar", menos: "Afastar", ajuda: "Role para aproximar, arraste para mover, setas para trocar", ajudaToque: "Use dois dedos para aproximar" },
};

const en: TextosPulse = {
  barra: { voltar: "Back to the site", voltarCurto: "Back", aviso: "Fictional project", idioma: "Language", tema: "Switch between light and dark theme",
    navegacao: "Sections on this page", secoes: { conceito: "Concept", implantacao: "Site plan", plantas: "Drawings", perspectivas: "Views", metodologia: "Method", producao: "Production" } },
  abertura: {
    autoria: "An executive production study by Leko Sarmento.",
    pergunta: "How do you turn 14,000 square metres into an experience for 5,000 people?",
    alt: "Render of the PULSE stage at night, seen from the middle of the crowd, with amber and blue beams opening into the sky",
  },
  desafio: {
    titulo: "Before an artist walks on stage, thousands of decisions have to work together.",
    p1: "Where people come in, how they move around, where crews work, how equipment arrives and how each structure connects to the operation.",
    p2: "PULSE began as an executive production exercise to explore those decisions in a medium to large electronic music festival.",
    desenho: "Drawing of the 140 by 100 metre site with all 5,000 audience positions, 4,450 on the dance floor and 550 in the VIP area",
    pessoas: ["5,000", "people in the planned audience. Each dot is one of them, placed as in the plan."],
    terreno: ["14,000 m²", "of land, 140 x 100 m"],
    equipe: ["300", "crew members planned"],
    pranchas: ["6", "technical drawings"],
    perspectivas: ["7", "3D viewpoints"],
    lotacao: "Including crew, the study plans for a total capacity of 5,300 people.",
  },
  comparador: {
    titulo: "From Blueprint to Live Experience",
    texto: "The same geometry, twice. On one side, the dimensioned site plan. On the other, the 3D view from above, with no perspective and at the same scale.",
    instrucao: "Drag the line to compare",
    planta: "Plan", render: "3D",
    rotulo: "Position of the line between plan and render",
    altPlanta: "PULSE site plan seen from above",
    altRender: "Orthographic night render of the same site, seen from above",
  },
  pranchas: {
    titulo: "Engineering the Operation",
    texto: "Each drawing answers a question that comes up before load-in.",
    idiomaPlantas: "The drawings are in Portuguese.",
    baixar: "Download all six drawings as a PDF", telaCheia: "Open full screen", inteira: "See the full drawing", lista: "Drawings", focos: "Details in this drawing",
    itens: {
      implantacao: { titulo: "Site plan", problema: "Where does everything go? Audience and service traffic have separate entrances, and backstage takes up 44 of the 140 metres so trucks can load in without crossing the dance floor.", focos: ["Stage and backstage", "VIP area and toilets", "Entrance and turnstiles"], alt: "Drawing 01, general site plan, with room schedule, capacity and site dimensions" },
      palco: { titulo: "Stage plan, elevation and section", problema: "Can people at the back see the DJ? The section traces the sightline over the crowd and sets the height of the stage, the riser and the booth.", focos: ["Stage plan", "Front elevation", "Sightline"], alt: "Drawing 02, stage plan, front elevation and section, with specification table" },
      evacuacao: { titulo: "Evacuation and emergency", problema: "Which way does each person leave? The audience is split across six exits. The time in the table only covers passing through the exit opening. It leaves out the walk and is not the total evacuation time. The checks are study references, not a safety certification.", focos: ["Audience split", "Emergency route", "Reference criteria"], alt: "Drawing 03, evacuation and emergency, with the audience coloured by exit and the emergency routes" },
      eletrica: { titulo: "Power and sound", problema: "What if a generator stops? Two generators share the load and a third stands by. Loads are estimates and depend on the rider and the suppliers.", focos: ["Generators and main panel", "Cables under the crowd", "Single-line diagram"], alt: "Drawing 04, power and sound, with generators, panels, cables and sound coverage" },
      detalhes: { titulo: "Details", problema: "Whatever repeats has to work well. Bar, toilets, queue, accessible platform, barricade and cable ramp, drawn at 1:50. It also lists what a real event would still need.", focos: ["Accessible platform", "Toilets", "What is missing"], alt: "Drawing 05, details of the bar, toilets, entrance, accessible platform, barricade and cable ramp" },
      perspectiva: { titulo: "Axonometric view", problema: "How do you explain all this to someone who does not read plans? Volumes and names in the right place, in a single image, for the first meeting with the crew.", focos: ["Stage", "Dressing rooms and loading docks", "Entrance"], alt: "Drawing 06, axonometric view with each area labelled" },
    },
  },
  vistas: {
    titulo: "Seven Points of View", ampliar: "Enlarge", mapa: "Camera position on the plan",
    itens: {
      aerea: { titulo: "Aerial view at night", texto: "The first check is the whole picture. A full dance floor, clear edges and services running out of the audience's way.", alt: "Aerial night view of the festival, with a full dance floor, lit bars and the city behind" },
      publico: { titulo: "From the crowd", texto: "From the middle of the floor, the screen has to show above the raised hands. This is where the stage height makes sense.", alt: "Stage seen from the middle of the crowd, with the LED screen on and light beams" },
      palco: { titulo: "The stage up close", texto: "A 20 x 14 m stage, a 16 x 6 m LED screen and a roof at 11.50 m. The sound towers stay outside the stage opening.", alt: "Stage seen from the side, with trusses, sound towers, LED screen and DJ booth" },
      dj: { titulo: "The DJ's view", texto: "Whoever is on stage is part of the experience too. The booth position, the relationship with the crowd and the technical setup have to be planned together.", alt: "Crowd seen from the DJ booth, with the equipment in the foreground" },
      entrada: { titulo: "The entrance", texto: "Ten search and turnstile lanes. People who get through find open space before reaching the bars and the dance floor.", alt: "Festival entrance with ten turnstiles, lit bars and the stage in the distance" },
      dia: { titulo: "Aerial view by day", texto: "Without show lighting, the logistics appear. Loading docks, generators, dressing rooms, toilets and the six exits.", alt: "Aerial day view of the whole site, with stage, audience, tents and surrounding streets" },
      topo: { titulo: "View from above", texto: "The same scale as drawing 01. If something does not match here, it is wrong in the drawing or in the model.", alt: "Day view of the site from above, aligned with the site plan" },
    },
  },
  metodo: {
    titulo: "20 years of experience. New tools.",
    p1: "I started producing events in 2006. Today I use artificial intelligence, programming and 3D modelling to explore alternatives, anticipate problems and visualise decisions before load-in.",
    p2: "In this study I combined my executive production background with digital tools, with AI support, to develop a technical site plan and turn it into a three-dimensional experience.",
    passos: [
      { titulo: "Operational planning", texto: "Capacity, access, services, power and sightlines, before any drawing." },
      { titulo: "Geometry and technical drawing", texto: "Everything in metres and from the same origin, so drawing and model speak the same language." },
      { titulo: "Automation with Python", texto: "The code places the audience, splits people across the exits and works out the walking distances." },
      { titulo: "CAD files", texto: "The drawings come out as DXF, organised in layers, blocks and dimensions, and then as A1 PDF." },
      { titulo: "3D modelling", texto: "Blender reads the positions from the CAD file and raises the volumes in the same place." },
      { titulo: "Rendering", texto: "Light, materials and camera in Cycles, Blender's render engine." },
      { titulo: "Interactive visualisation", texto: "This page, where plan and render become one thing." },
    ],
    alts: ["Stage section with the audience sightline", "Front elevation of the stage as a technical drawing", "Audience coloured by exit", "Front elevation of the stage as a CAD file, on a dark background", "3D model of the stage, without materials", "Final render of the stage", "The same stage, part drawing and part render"],
  },
  fim: {
    titulo: "An event starts long before the first ticket.",
    texto: "This study brings together some of the areas that make up my career. Production, strategy, creativity and technology.",
    baixar: "Download the technical drawings", eventos: "See my real events", conversar: "Talk to me", voltar: "Back to where I was",
    nota: "Original fictional project developed for portfolio purposes, with the support of artificial intelligence. The technical solutions shown are conceptual and require validation by the responsible professionals before any execution.",
    whatsapp: "Hi Leko, I saw the PULSE project on your website",
  },
  visor: { fechar: "Close", anterior: "Previous", proxima: "Next", mais: "Zoom in", menos: "Zoom out", ajuda: "Scroll to zoom, drag to move, arrow keys to switch", ajudaToque: "Use two fingers to zoom" },
};

const es: TextosPulse = {
  barra: { voltar: "Volver al sitio", voltarCurto: "Volver", aviso: "Proyecto ficticio", idioma: "Idioma", tema: "Cambiar entre tema claro y oscuro",
    navegacao: "Secciones de esta página", secoes: { conceito: "Concepto", implantacao: "Implantación", plantas: "Planos", perspectivas: "Perspectivas", metodologia: "Metodología", producao: "Producción" } },
  abertura: {
    autoria: "Un estudio de producción ejecutiva por Leko Sarmento.",
    pergunta: "¿Cómo transformar 14 mil metros cuadrados en una experiencia para 5 mil personas?",
    alt: "Render del escenario de PULSE de noche, visto desde el medio del público, con haces de luz ámbar y azul abriéndose en el cielo",
  },
  desafio: {
    titulo: "Antes de que un artista suba al escenario, miles de decisiones tienen que funcionar en conjunto.",
    p1: "Por dónde entra la gente, cómo circula, dónde trabajan los equipos, cómo llega el material y cómo cada estructura se conecta con la operación.",
    p2: "PULSE nació como un ejercicio de producción ejecutiva para explorar esas decisiones en un festival de música electrónica de mediano y gran porte.",
    desenho: "Dibujo del terreno de 140 por 100 metros con los 5.000 lugares del público, 4.450 en la pista y 550 en la zona VIP",
    pessoas: ["5.000", "personas de público proyectado. Cada punto es una, en la posición del plano."],
    terreno: ["14.000 m²", "de terreno, 140 x 100 m"],
    equipe: ["300", "profesionales previstos"],
    pranchas: ["6", "láminas técnicas"],
    perspectivas: ["7", "perspectivas en 3D"],
    lotacao: "Con el equipo, el aforo considerado en el estudio es de 5.300 personas.",
  },
  comparador: {
    titulo: "Del trazo a la experiencia",
    texto: "La misma geometría, dos veces. De un lado, la implantación acotada. Del otro, la vista superior en 3D, sin perspectiva y en la misma escala.",
    instrucao: "Arrastra la línea para comparar",
    planta: "Plano", render: "3D",
    rotulo: "Posición de la línea entre el plano y el render",
    altPlanta: "Plano de implantación de PULSE visto desde arriba",
    altRender: "Render ortográfico nocturno del mismo terreno, visto desde arriba",
  },
  pranchas: {
    titulo: "Ingeniería de la operación",
    texto: "Cada lámina responde a una pregunta que aparece antes del montaje.",
    idiomaPlantas: "Los planos están en portugués.",
    baixar: "Descargar las seis láminas en PDF", telaCheia: "Abrir en pantalla completa", inteira: "Ver la lámina completa", lista: "Láminas", focos: "Detalles de esta lámina",
    itens: {
      implantacao: { titulo: "Implantación general", problema: "¿Dónde va cada cosa? Público y servicio usan accesos separados, y el backstage ocupa 44 de los 140 metros para que la carga llegue sin cruzar la pista.", focos: ["Escenario y backstage", "Zona VIP y sanitarios", "Entrada y torniquetes"], alt: "Lámina 01, implantación general, con cuadro de ambientes, aforo y cotas del terreno" },
      palco: { titulo: "Escenario, planta, alzado y corte", problema: "¿Quien está al fondo ve al DJ? El corte traza la línea de visión por encima del público y define la altura del escenario, de la tarima y de la mesa.", focos: ["Planta del escenario", "Alzado frontal", "Línea de visión"], alt: "Lámina 02, escenario en planta, alzado frontal y corte, con ficha técnica" },
      evacuacao: { titulo: "Evacuación y emergencia", problema: "¿Por dónde sale cada persona? El público se dividió entre seis salidas. El tiempo de la tabla es solo el de paso por el vano de la salida. No incluye la caminata y no representa el tiempo total de evacuación. Las verificaciones son referencia de estudio, no una certificación de seguridad.", focos: ["División del público", "Ruta de socorro", "Criterios de referencia"], alt: "Lámina 03, evacuación y emergencia, con el público coloreado por salida y las rutas de socorro" },
      eletrica: { titulo: "Electricidad y sonido", problema: "¿Y si un generador se detiene? Dos generadores reparten la carga y un tercero queda de reserva. Las cargas son estimaciones y dependen del rider y de los proveedores.", focos: ["Generadores y cuadro general", "Cables bajo el público", "Diagrama unifilar"], alt: "Lámina 04, electricidad y sonido, con generadores, cuadros, cables y cobertura del sonido" },
      detalhes: { titulo: "Detalles", problema: "Lo que se repite tiene que funcionar bien. Barra, sanitarios, fila, plataforma accesible, vallado y pasacables, dibujados a escala 1:50. La lámina también indica lo que faltaría para un evento real.", focos: ["Plataforma accesible", "Sanitarios", "Lo que falta"], alt: "Lámina 05, detalles de barra, sanitarios, entrada, plataforma accesible, vallado y pasacables" },
      perspectiva: { titulo: "Perspectiva axonométrica", problema: "¿Cómo explicar todo esto a quien no lee planos? Volúmenes y nombres en su lugar, en una sola imagen, para la primera charla con el equipo.", focos: ["Escenario", "Camerinos y muelles", "Entrada"], alt: "Lámina 06, perspectiva axonométrica con los sectores identificados" },
    },
  },
  vistas: {
    titulo: "Siete puntos de vista", ampliar: "Ampliar", mapa: "Posición de la cámara en el plano",
    itens: {
      aerea: { titulo: "Vista aérea nocturna", texto: "La primera revisión es de conjunto. Pista llena, bordes libres y servicios funcionando fuera del camino del público.", alt: "Vista aérea nocturna del festival, con la pista llena, barras iluminadas y la ciudad al fondo" },
      publico: { titulo: "Visión del público", texto: "Desde el medio de la pista, la pantalla tiene que verse por encima de las manos levantadas. Desde aquí se justifica la altura del escenario.", alt: "Escenario visto desde el medio del público, con la pantalla LED encendida y haces de luz" },
      palco: { titulo: "El escenario en detalle", texto: "Escenario de 20 x 14 m, LED de 16 x 6 m y cubierta a 11,50 m. Las torres de sonido quedan fuera de la boca de escena.", alt: "Escenario visto de lado, con estructuras, torres de sonido, pantalla LED y cabina del DJ" },
      dj: { titulo: "Perspectiva del DJ", texto: "Quien está en el escenario también es parte de la experiencia. La posición de la cabina, la relación con el público y la organización técnica tienen que pensarse en conjunto.", alt: "Público visto desde la cabina del DJ, con los equipos en primer plano" },
      entrada: { titulo: "Entrada del evento", texto: "Diez líneas de control y torniquete. Quien pasa encuentra espacio libre antes de llegar a las barras y a la pista.", alt: "Entrada del festival con diez torniquetes, barras iluminadas y el escenario al fondo" },
      dia: { titulo: "Vista aérea diurna", texto: "Sin la luz del show, aparece la logística. Muelles, generadores, camerinos, sanitarios y las seis salidas.", alt: "Vista aérea diurna del terreno completo, con escenario, público, carpas y calles del entorno" },
      topo: { titulo: "Vista superior", texto: "La misma escala de la lámina 01. Si algo no coincide aquí, está mal en el dibujo o en el modelo.", alt: "Vista superior diurna del terreno, alineada con el plano de implantación" },
    },
  },
  metodo: {
    titulo: "20 años de experiencia. Nuevas herramientas.",
    p1: "Empecé a producir eventos en 2006. Hoy utilizo inteligencia artificial, programación y modelado tridimensional para explorar alternativas, anticipar problemas y visualizar decisiones antes del montaje.",
    p2: "En este estudio combiné mi experiencia en producción ejecutiva con herramientas digitales, con apoyo de IA, para desarrollar una implantación técnica y transformarla en una experiencia tridimensional.",
    passos: [
      { titulo: "Planificación operativa", texto: "Aforo, accesos, servicios, energía y línea de visión, antes de cualquier dibujo." },
      { titulo: "Geometría y dibujo técnico", texto: "Todo en metros y desde el mismo origen, para que dibujo y modelo hablen el mismo idioma." },
      { titulo: "Automatización con Python", texto: "El código distribuye al público, reparte a las personas entre las salidas y calcula los recorridos." },
      { titulo: "Archivos CAD", texto: "Las láminas salen en DXF, organizadas en capas, bloques y cotas, y después en PDF A1." },
      { titulo: "Modelado tridimensional", texto: "Blender lee las posiciones del archivo CAD y levanta los volúmenes en el mismo lugar." },
      { titulo: "Renderizado", texto: "Luz, materiales y cámara en Cycles, el motor de render de Blender." },
      { titulo: "Visualización interactiva", texto: "Esta página, donde el plano y el render se vuelven una sola cosa." },
    ],
    alts: ["Corte del escenario con la línea de visión del público", "Alzado frontal del escenario en dibujo técnico", "Público dividido por color según la salida", "Alzado frontal del escenario como archivo CAD, en fondo oscuro", "Modelo 3D del escenario, sin materiales", "Render final del escenario", "El mismo escenario, parte en dibujo y parte en render"],
  },
  fim: {
    titulo: "Un evento empieza mucho antes de la primera entrada.",
    texto: "Este estudio reúne algunas de las áreas que forman parte de mi trayectoria profesional. Producción, estrategia, creatividad y tecnología.",
    baixar: "Descargar láminas técnicas", eventos: "Conocer mis eventos reales", conversar: "Conversar conmigo", voltar: "Volver a donde estaba",
    nota: "Proyecto autoral ficticio desarrollado con fines de portafolio, con apoyo de inteligencia artificial. Las soluciones técnicas presentadas son conceptuales y dependen de la validación de los profesionales responsables antes de cualquier ejecución.",
    whatsapp: "Hola Leko, vi el proyecto PULSE en tu sitio",
  },
  visor: { fechar: "Cerrar", anterior: "Anterior", proxima: "Siguiente", mais: "Acercar", menos: "Alejar", ajuda: "Usa la rueda para acercar, arrastra para mover, flechas para cambiar", ajudaToque: "Usa dos dedos para acercar" },
};

export const TEXTOS = { "pt-BR": pt, en, es };
