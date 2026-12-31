type Assunto = { nome: string; frase: string; itens?: [string, string][]; carta?: string[]; nota?: string };

export interface TextosProducao { titulo: string; texto: string; aviso: string; assuntos: Assunto[] }

/** Exemplo de contato técnico. Fica em inglês nos três idiomas, porque é o que ele demonstra. */
const CARTA = [
  "Hi team,",
  "Could you confirm whether a 10:30 pm to 12:15 am slot works for your artist? The set would end on 17 October, São Paulo time.",
  "Please send your latest technical and hospitality riders, including the booth layout, mixer and player models, and backup options. Could you also confirm the touring party size and which travel costs are included in the fee?",
  "I'll send you the changeover plan once our stage manager reviews the setup.",
  "Best regards, Leko Sarmento",
];

const pt: TextosProducao = {
  titulo: "Produção executiva",
  texto: "A planta mostra onde tudo fica. Esta parte mostra como o festival sairia do papel, da escolha do local à prestação de contas.",
  aviso: "Tudo aqui é simulação. Nenhum artista foi contratado, nenhum fornecedor foi consultado, nenhuma licença foi obtida e nenhum orçamento foi aprovado.",
  assuntos: [
    { nome: "Premissas", frase: "O que precisa estar definido antes da primeira conta.", itens: [
      ["Evento", "Festival fictício de música eletrônica, ao ar livre, em São Paulo"], ["Data proposta", "16 de outubro de 2027, das 16h às 2h"],
      ["Público", "5.000 pessoas, 4.450 na pista e 550 na área VIP"], ["Terreno", "14.000 m², em um local ainda a escolher"],
      ["Ponto crítico", "Confirmar se o endereço permite som até as 2h. Se não permitir, estudar a janela das 12h às 22h"]] },
    { nome: "Orçamento", frase: "Primeiro o escopo, depois o preço.", itens: [
      ["Como monto", "Cada custo pertence a um pacote, com quantidade, unidade e responsável"], ["Como comparo", "Três propostas por pacote, com escopo e exclusões por escrito"],
      ["Reserva", "Separada dos custos, para imprevistos, câmbio e mudanças de rider"], ["O que não corto", "Saúde, segurança e acessibilidade, em qualquer cenário"]],
      nota: "Os valores do estudo ainda dependem de cotação, por isso não aparecem nesta página." },
    { nome: "Cenários", frase: "O mesmo festival, com três caminhos de programação.", itens: [
      ["A, nacional", "Só artistas do Brasil. Menor exposição a câmbio, vistos e voos longos"], ["B, misto", "Uma âncora nacional e nomes internacionais de porte médio. Pede mais logística e reserva cambial"],
      ["C, internacional", "Atrações principais de fora. Maior investimento e maior dependência de agenda, viagem e rider"]] },
    { nome: "Cronograma", frase: "Nove meses entre a primeira decisão e a abertura.", itens: [
      ["11 jan 2027", "Escolha do cenário"], ["18 jan", "Consulta de zoneamento, ruído e datas"], ["15 mar", "Local definido"], ["12 abr", "Orçamento detalhado"],
      ["30 abr", "Contratos principais"], ["17 maio", "Anúncio e início das vendas"], ["5 jul", "Projeto executivo"], ["19 jul", "Pedidos de alvará e trânsito"], ["16 ago", "Pacotes críticos contratados"],
      ["24 set", "Riders e escala fechados"], ["10 out", "Início da montagem"], ["15 out", "Ensaio, vistoria e simulado"], ["16 out", "Evento"], ["18 out", "Fim da desmontagem"], ["15 nov", "Prestação de contas"]] },
    { nome: "Fornecedores", frase: "Dezessete pacotes, todos a cotar.", itens: [
      ["Local e papelada", "Local, licenças, projetos e responsabilidade técnica, seguros"], ["Palco e show", "Estruturas, som e cabine, luz e efeitos, LED e vídeo"],
      ["Infraestrutura", "Energia, conectividade, câmeras e rádios, limpeza, sanitários e água"], ["Pessoas", "Segurança, brigada e saúde, equipe e carga, alimentação e transporte da equipe"],
      ["Público e artistas", "Acesso e credenciamento, campanha, artistas e viagens"]] },
    { nome: "Artístico", frase: "A noite cresce, chega ao pico e termina sem susto.", itens: [
      ["16h", "Abertura com talento local"], ["17h45", "Aquecimento, com nome emergente"], ["19h30", "Primeira âncora"], ["21h", "Ponte melódica"], ["22h30", "Segunda âncora e pico da noite"], ["0h15", "Encerramento"]],
      nota: "Antes do convite, entram na conta o rider, a viagem, a agenda e a exclusividade de cada artista." },
    { nome: "Run of show", frase: "Quem faz o quê, e a que horas.", itens: [
      ["14h", "Reunião de líderes, testes e canais de rádio"], ["15h30", "Conferência das liberações"], ["16h", "Portões abertos, com fluxo monitorado"], ["17h45", "Primeira troca de DJ e revisão das filas"],
      ["19h30", "Cabine reserva conferida"], ["21h", "Chegada do próximo artista confirmada até as 22h"], ["22h30", "Pico, com equipes em posição"], ["0h15", "Última troca e transporte de retorno"], ["2h", "Som encerrado, saída do público e desmontagem só após liberação"]] },
    { nome: "Contingências", frase: "A resposta combinada antes, para ninguém improvisar.", itens: [
      ["15h30, laudo pendente", "Portões fechados, direção técnica acionada e fila informada. Só abre com as liberações registradas"],
      ["22h, DJ atrasado", "O palco pergunta se o DJ atual estende o set. Se não puder, entra a alternativa já aprovada. O horário final não muda"],
      ["23h10, tempestade", "Responsáveis pelo plano de emergência acionados, show interrompido e público orientado. A volta depende de liberação formal"],
      ["Antes do evento", "Riscos acompanhados desde o início: ruído até as 2h, licenças, câmbio, energia, preço acima do previsto e cancelamento"]] },
    { nome: "Artistas de fora", frase: "O primeiro contato técnico, em inglês.", carta: CARTA, nota: "Exemplo escrito para o estudo. Não foi enviado a ninguém." },
  ],
};

const en: TextosProducao = {
  titulo: "Executive production",
  texto: "The site plan shows where everything goes. This part shows how the festival would get built, from choosing the site to closing the accounts.",
  aviso: "Everything here is a simulation. No artist was booked, no supplier was contacted, no permit was obtained and no budget was approved.",
  assuntos: [
    { nome: "Assumptions", frase: "What has to be settled before the first sum.", itens: [
      ["Event", "Fictional open-air electronic music festival in São Paulo"], ["Proposed date", "16 October 2027, from 4 pm to 2 am"],
      ["Audience", "5,000 people, 4,450 on the dance floor and 550 in the VIP area"], ["Land", "14,000 m², at a site still to be chosen"],
      ["Critical point", "Confirm that the address allows sound until 2 am. If not, study a 12 pm to 10 pm window"]] },
    { nome: "Budget", frase: "Scope first, price second.", itens: [
      ["How I build it", "Every cost belongs to a package, with quantity, unit and owner"], ["How I compare", "Three proposals per package, with scope and exclusions in writing"],
      ["Reserve", "Kept apart from costs, for surprises, exchange rates and rider changes"], ["What I do not cut", "Health, safety and accessibility, in any scenario"]],
      nota: "The figures in the study still depend on quotes, so they are not shown on this page." },
    { nome: "Scenarios", frase: "The same festival, with three line-up routes.", itens: [
      ["A, national", "Brazilian artists only. Less exposure to exchange rates, visas and long flights"], ["B, mixed", "One national headliner and mid-size international names. Needs more logistics and a currency reserve"],
      ["C, international", "International headliners. Higher investment and more dependence on calendars, travel and riders"]] },
    { nome: "Schedule", frase: "Nine months between the first decision and doors.", itens: [
      ["11 Jan 2027", "Scenario chosen"], ["18 Jan", "Zoning, noise and date enquiries"], ["15 Mar", "Site confirmed"], ["12 Apr", "Detailed budget"],
      ["30 Apr", "Main contracts"], ["17 May", "Announcement and ticket sales"], ["5 Jul", "Final technical design"], ["19 Jul", "Permit and traffic applications"], ["16 Aug", "Critical packages contracted"],
      ["24 Sep", "Riders and crew schedule closed"], ["10 Oct", "Build starts"], ["15 Oct", "Rehearsal, inspection and drill"], ["16 Oct", "Event"], ["18 Oct", "Load-out ends"], ["15 Nov", "Final accounts"]] },
    { nome: "Suppliers", frase: "Seventeen packages, all still to be quoted.", itens: [
      ["Site and paperwork", "Site, permits, technical design and responsibility, insurance"], ["Stage and show", "Structures, sound and booth, lighting and effects, LED and video"],
      ["Infrastructure", "Power, connectivity, cameras and radios, cleaning, toilets and water"], ["People", "Security, fire crew and health, crew and loading, crew catering and transport"],
      ["Audience and artists", "Access and accreditation, campaign, artists and travel"]] },
    { nome: "Line-up", frase: "The night builds, peaks and lands smoothly.", itens: [
      ["4 pm", "Opening with local talent"], ["5:45 pm", "Warm-up with an emerging name"], ["7:30 pm", "First headliner"], ["9 pm", "Melodic bridge"], ["10:30 pm", "Second headliner and peak"], ["12:15 am", "Closing set"]],
      nota: "Before any offer, each artist's rider, travel, calendar and exclusivity go into the numbers." },
    { nome: "Run of show", frase: "Who does what, and when.", itens: [
      ["2 pm", "Team leads meeting, tests and radio channels"], ["3:30 pm", "Clearances checked"], ["4 pm", "Doors open, with crowd flow monitored"], ["5:45 pm", "First DJ changeover and queue review"],
      ["7:30 pm", "Backup booth checked"], ["9 pm", "Next artist's arrival confirmed by 10 pm"], ["10:30 pm", "Peak, with teams in position"], ["12:15 am", "Last changeover and return transport"], ["2 am", "Sound off, audience exit, load-out only after clearance"]] },
    { nome: "Contingencies", frase: "The answer agreed beforehand, so nobody improvises.", itens: [
      ["3:30 pm, report missing", "Doors stay closed, technical direction is called and the queue is informed. Opening only with clearances on record"],
      ["10 pm, DJ running late", "The stage asks the current DJ to extend. If not possible, the approved alternative goes on. The end time does not change"],
      ["11:10 pm, storm", "Emergency plan leads are called, the show stops and the audience is guided. Restart depends on formal clearance"],
      ["Before the event", "Risks tracked from day one: noise until 2 am, permits, exchange rates, power, prices above forecast and cancellation"]] },
    { nome: "International artists", frase: "The first technical contact.", carta: CARTA, nota: "Example written for the study. It was not sent to anyone." },
  ],
};

const es: TextosProducao = {
  titulo: "Producción ejecutiva",
  texto: "El plano muestra dónde va cada cosa. Esta parte muestra cómo el festival saldría del papel, de la elección del lugar a la rendición de cuentas.",
  aviso: "Todo aquí es simulación. No se contrató a ningún artista, no se consultó a ningún proveedor, no se obtuvo ninguna licencia y no se aprobó ningún presupuesto.",
  assuntos: [
    { nome: "Premisas", frase: "Lo que debe estar definido antes de la primera cuenta.", itens: [
      ["Evento", "Festival ficticio de música electrónica, al aire libre, en São Paulo"], ["Fecha propuesta", "16 de octubre de 2027, de 16 h a 2 h"],
      ["Público", "5.000 personas, 4.450 en la pista y 550 en el área VIP"], ["Terreno", "14.000 m², en un lugar todavía por elegir"],
      ["Punto crítico", "Confirmar si la dirección permite sonido hasta las 2 h. Si no, estudiar la franja de 12 h a 22 h"]] },
    { nome: "Presupuesto", frase: "Primero el alcance, después el precio.", itens: [
      ["Cómo lo armo", "Cada costo pertenece a un paquete, con cantidad, unidad y responsable"], ["Cómo comparo", "Tres propuestas por paquete, con alcance y exclusiones por escrito"],
      ["Reserva", "Separada de los costos, para imprevistos, cambio y ajustes de rider"], ["Lo que no recorto", "Salud, seguridad y accesibilidad, en cualquier escenario"]],
      nota: "Los valores del estudio todavía dependen de cotización, por eso no aparecen en esta página." },
    { nome: "Escenarios", frase: "El mismo festival, con tres caminos de programación.", itens: [
      ["A, nacional", "Solo artistas de Brasil. Menor exposición a cambio, visas y vuelos largos"], ["B, mixto", "Un nombre nacional principal e internacionales de porte medio. Pide más logística y reserva cambiaria"],
      ["C, internacional", "Artistas principales de afuera. Mayor inversión y más dependencia de agenda, viaje y rider"]] },
    { nome: "Cronograma", frase: "Nueve meses entre la primera decisión y la apertura.", itens: [
      ["11 ene 2027", "Elección del escenario"], ["18 ene", "Consulta de zonificación, ruido y fechas"], ["15 mar", "Lugar definido"], ["12 abr", "Presupuesto detallado"],
      ["30 abr", "Contratos principales"], ["17 may", "Anuncio e inicio de ventas"], ["5 jul", "Proyecto ejecutivo"], ["19 jul", "Pedidos de licencia y tránsito"], ["16 ago", "Paquetes críticos contratados"],
      ["24 sep", "Riders y turnos cerrados"], ["10 oct", "Inicio del montaje"], ["15 oct", "Ensayo, inspección y simulacro"], ["16 oct", "Evento"], ["18 oct", "Fin del desmontaje"], ["15 nov", "Rendición de cuentas"]] },
    { nome: "Proveedores", frase: "Diecisiete paquetes, todos por cotizar.", itens: [
      ["Lugar y papeles", "Lugar, licencias, proyectos y responsabilidad técnica, seguros"], ["Escenario y show", "Estructuras, sonido y cabina, luz y efectos, LED y video"],
      ["Infraestructura", "Energía, conectividad, cámaras y radios, limpieza, sanitarios y agua"], ["Personas", "Seguridad, brigada y salud, equipo y carga, comida y transporte del equipo"],
      ["Público y artistas", "Acceso y acreditación, campaña, artistas y viajes"]] },
    { nome: "Artístico", frase: "La noche crece, llega al pico y termina sin sustos.", itens: [
      ["16 h", "Apertura con talento local"], ["17:45", "Calentamiento, con un nombre emergente"], ["19:30", "Primer nombre principal"], ["21 h", "Puente melódico"], ["22:30", "Segundo nombre principal y pico de la noche"], ["0:15", "Cierre"]],
      nota: "Antes de la invitación entran en la cuenta el rider, el viaje, la agenda y la exclusividad de cada artista." },
    { nome: "Run of show", frase: "Quién hace qué, y a qué hora.", itens: [
      ["14 h", "Reunión de líderes, pruebas y canales de radio"], ["15:30", "Revisión de las autorizaciones"], ["16 h", "Puertas abiertas, con flujo monitoreado"], ["17:45", "Primer cambio de DJ y revisión de filas"],
      ["19:30", "Cabina de reserva revisada"], ["21 h", "Llegada del próximo artista confirmada antes de las 22 h"], ["22:30", "Pico, con los equipos en posición"], ["0:15", "Último cambio y transporte de regreso"], ["2 h", "Fin del sonido, salida del público y desmontaje solo con autorización"]] },
    { nome: "Contingencias", frase: "La respuesta acordada antes, para que nadie improvise.", itens: [
      ["15:30, informe pendiente", "Puertas cerradas, dirección técnica avisada y fila informada. Solo se abre con las autorizaciones registradas"],
      ["22 h, DJ atrasado", "El escenario pregunta si el DJ actual extiende el set. Si no puede, entra la alternativa ya aprobada. La hora final no cambia"],
      ["23:10, tormenta", "Responsables del plan de emergencia avisados, show interrumpido y público orientado. La vuelta depende de autorización formal"],
      ["Antes del evento", "Riesgos seguidos desde el inicio: ruido hasta las 2 h, licencias, cambio, energía, precio sobre lo previsto y cancelación"]] },
    { nome: "Artistas del exterior", frase: "El primer contacto técnico, en inglés.", carta: CARTA, nota: "Ejemplo escrito para el estudio. No se envió a nadie." },
  ],
};

export const PRODUCAO = { "pt-BR": pt, en, es };
