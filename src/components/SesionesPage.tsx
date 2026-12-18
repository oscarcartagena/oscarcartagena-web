import Image from "next/image";
import { Archivo, Archivo_Black } from "next/font/google";
import SesionesForm from "@/components/SesionesForm";
import type { Locale } from "@/lib/content";
import "./sesiones.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin", "latin-ext"],
});

const archivoBlack = Archivo_Black({
  variable: "--font-archivo-black",
  subsets: ["latin", "latin-ext"],
  weight: "400",
});

function Icon({ children }: { children: React.ReactNode }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {children}
    </svg>
  );
}

const icons = {
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="3.5" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
      <path d="M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13" />
      <path d="M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="5" width="18" height="12" rx="2" />
      <path d="M9 21h6M12 17v4" />
    </>
  ),
  agents: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5 5l2.8 2.8M16.2 16.2L19 19M19 5l-2.8 2.8M7.8 16.2L5 19" />
    </>
  ),
  headset: (
    <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a4 4 0 0 1-4 4h-2.2a2 2 0 0 1-1.6-.8L12 15.8l-1.2 1.4a2 2 0 0 1-1.6.8H7a4 4 0 0 1-4-4z" />
  ),
  check: <path d="M20 6L9 17l-5-5" />,
  grid: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  code: <path d="M8 6l-5 6 5 6M16 6l5 6-5 6" />,
  cloud: (
    <>
      <path d="M7 18a4.5 4.5 0 1 1 .6-8.96A5.5 5.5 0 0 1 18.3 11 3.5 3.5 0 0 1 17.5 18z" />
      <path d="M12 12v9M9.5 18.5L12 21l2.5-2.5" />
    </>
  ),
  video: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M10 9.5l5 2.5-5 2.5z" />
    </>
  ),
  doc: (
    <>
      <path d="M6 2.5h9L19 6.5v15H6z" />
      <path d="M14.5 2.5v4.5H19M9 12h6M9 15.5h6" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20c.8-3.4 3.6-5 7-5s6.2 1.6 7 5" />
    </>
  ),
  bars: <path d="M4 19V9M9.5 19V5M15 19v-8M20 19V7" />,
  lock: (
    <>
      <rect x="4.5" y="10" width="15" height="10" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      <circle cx="12" cy="15" r="1.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  frame: (
    <>
      <path d="M8 3H6a2 2 0 0 0-2 2v4M16 3h2a2 2 0 0 1 2 2v4M8 21H6a2 2 0 0 1-2-2v-4M16 21h2a2 2 0 0 0 2-2v-4" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  wrench: (
    <path d="M14.5 6.5a4 4 0 0 1 5.6-4.4l-2.3 2.3 1 2.7 2.7 1 2.3-2.3a4 4 0 0 1-5.6 5.3L8 21.4a2 2 0 0 1-2.8 0l-2.6-2.6a2 2 0 0 1 0-2.8z" />
  ),
  star: <path d="M12 3l2.4 4.9 5.4.8-3.9 3.8 1 5.4-4.9-2.6-4.9 2.6 1-5.4L4.2 8.7l5.4-.8z" />,
};

const flowIcons = [
  icons.target,
  icons.database,
  icons.monitor,
  icons.agents,
  <>
    {icons.headset}
    <circle cx="8" cy="11" r="1" fill="currentColor" />
    <circle cx="16" cy="11" r="1" fill="currentColor" />
  </>,
];
const workIcons = [icons.grid, icons.code, icons.cloud];
const problemIcons = [
  icons.lock,
  icons.person,
  icons.headset,
  icons.clock,
  icons.bars,
  icons.frame,
  icons.wrench,
  icons.star,
];

const unitLinks = [
  {
    name: "Augmented Experiences",
    href: "https://augexp.com",
    tools: [
      { label: "Offscript", href: "https://offscript.augexp.com" },
      { label: "OsWaldo", href: "https://oswaldo.augexp.com" },
      { label: "freerIDE", href: "https://freeride.augexp.com" },
    ],
  },
  { name: "Multiversica", href: "https://multiversica.com" },
  { name: "ARIADNA", href: "https://ariadna.multiversica.com" },
  { name: "NVIVO", href: "https://nvivo.cl" },
  { name: "SynthCaller", href: "https://www.synthcaller.com" },
  { name: "Posterity", href: "https://posterity.cl" },
];

const es = {
  hero: {
    title: (
      <>
        Trae un <span className="hl-red">problema</span>. Sal con un{" "}
        <span className="hl-yellow">sistema</span>.
      </>
    ),
    lead: (
      <>
        Sesión 1 a 1 de 90 minutos con Oscar Cartagena, un creador que ha construido empresas,
        plataformas, apps y experiencias que hoy usan clientes, equipos y comunidades.{" "}
        <strong>En esta sesión creamos la tuya</strong>: nos sentamos a trabajar tu problema
        concreto y salimos con la solución definida, en la nube, en local o en una mezcla, según lo
        que tu caso necesite.
      </>
    ),
    apply: "Postular a un cupo",
    prices: "Ver precios",
    facts: (
      <>
        <strong>8 cupos</strong> · 21 de diciembre de 2026 al 16 de enero de 2027 ·{" "}
        <del>$160.000</del> <strong>$120.000 CLP / US$129</strong>
      </>
    ),
    diagramLabel:
      "Diagrama del sistema que sale de la sesión: tu problema y tus datos pasan por la decisión de modelo local o en la nube, agentes y XR cuando aporta, y terminan en un prototipo y un sistema funcionando.",
    diagramCap: "Así se ve el sistema que sale de tu sesión",
    diagramNote: "(cada pieza se decide por tu problema, no por la moda)",
    flow: ["Tu problema", "Tus datos", "Modelo local o nube", "Agentes", "XR si aporta"],
    flowOut: "Sistema definido",
  },
  statement: (
    <>
      No saldrás con una lista de prompts. Saldrás con <em>un sistema aplicable</em>, una solución
      específica a tu problema.
    </>
  ),
  work: {
    title: "Cómo trabajo",
    sub: "Tres decisiones que tomo en cada caso, también en el tuyo.",
    items: [
      [
        "Sistemas, no trucos de prompt",
        "El problema manda. Se diseña el sistema completo: datos, modelo, piezas y forma de trabajar.",
      ],
      [
        "Construyo con agentes y desarrollo asistido",
        "Mi práctica diaria es construir con agentes y desarrollo asistido, no opinar desde afuera.",
      ],
      [
        "Local o nube, según el caso",
        "Privacidad, costo e independencia deciden dónde corre tu solución. A veces la respuesta es no construir nada todavía.",
      ],
    ],
  },
  steps: {
    title: "Qué pasa en los 90 minutos",
    sub: "Un solo tema, tu problema, en cinco pasos.",
    items: [
      ["Tu problema, sin maquillaje", "Qué duele, cuánto cuesta hoy y qué intentaste ya."],
      ["El mapa completo", "Datos, privacidad, presupuesto, equipo y plazos sobre la mesa."],
      ["La solución", "Decidimos y armamos el sistema que tu caso necesita."],
      ["Puesta en marcha", "Qué se prototipa primero y cómo se prueba con tu equipo."],
      ["Próximos 14 días", "Qué haces, en qué orden y qué mides para saber si funciona."],
    ],
    deliver: [
      ["Grabación completa", "La sesión entera, para revisarla con tu equipo."],
      ["Resumen en una página, en 24 horas", "La solución definida y los próximos pasos, por escrito."],
    ],
    note: "El cupo se confirma solo con el pago anticipado. Primero postulas, Oscar revisa si tu caso calza y te responde con las instrucciones de pago.",
  },
  problems: {
    title: "Problemas que calzan en esta mesa",
    sub: "Si el tuyo no aparece, postula igual y cuéntalo con tus palabras. Para eso existe la revisión previa.",
    budgetLabel: "Tema destacado de la sesión",
    budgetTitle: (
      <>
        ¿Te están cobrando demasiado? ¿Estás cobrando muy poco?{" "}
        <em>Trae el presupuesto y te doy mi opinión.</em>
      </>
    ),
    budgetText: (
      <>
        Evaluamos un presupuesto de IA o XR, como cliente o como proveedor.{" "}
        <strong>
          Segunda opinión independiente sobre alcance, horas, tecnología, riesgos y precio
        </strong>
        , de alguien que ha cotizado y comprado proyectos de IA y XR durante años.
      </>
    ),
    budgetChecksLabel: "Qué se revisa en un presupuesto",
    budgetChecks: [
      "Alcance real",
      "Horas y equipo",
      "Tecnología propuesta",
      "Riesgos no dichos",
      "Precio final",
    ],
    sides: [
      [
        "Como cliente",
        "Te llegó una cotización y no sabes si el precio calza con lo que te están vendiendo. La desarmamos línea por línea antes de que firmes o pagues.",
      ],
      [
        "Como proveedor",
        "Vas a cotizar un proyecto y no quieres quedar corto ni espantar al cliente. Revisamos si estás cobrando lo que tu trabajo y tu riesgo realmente valen.",
      ],
    ],
    items: [
      ["Datos que no pueden salir", "IA con modelos locales o híbridos, sin subir datos sensibles a la nube."],
      ["Un agente para tu equipo", "Pensado para las tareas, permisos y datos de un equipo concreto."],
      ["Una experiencia XR con IA", "Criterio antes de producir: qué aporta lo inmersivo y qué no."],
      ["Capacitación con simuladores", "Equipos que aprenden haciendo, con simulación e IA."],
      ["Costos que se dispararon", "Qué parte del gasto en modelos se justifica y cuál se corta."],
      ["¿Local o nube?", "Definir dónde corre tu solución, con costos y mantenimiento claros."],
      ["Prototipar una herramienta interna", "Probar en chico antes de encargar un desarrollo completo."],
      ["Una idea de producto IA o XR", "Decisiones técnicas y de arquitectura antes de gastar en desarrollo."],
    ],
    forTitle: "Es para ti si",
    forItems: [
      "Tienes un problema concreto y decisiones que tomar este mes.",
      "Eres founder, gerente, consultor o líder de equipo.",
      "Trabajas con datos sensibles y la privacidad no es negociable.",
      "Quieres criterio antes de gastar en IA o XR.",
    ],
    notForTitle: "No es para ti si buscas",
    notForItems: [
      "Un curso de ChatGPT o de cualquier plataforma puntual.",
      "Una lista de prompts para copiar y pegar.",
      "Aprender a programar desde cero.",
      "Una charla motivacional sobre el futuro.",
    ],
  },
  who: {
    portraitAlt:
      "Oscar Cartagena de noche en una calle de la ciudad, rodeado de estelas de luz de colores.",
    title: "Quién te atiende: Oscar Cartagena",
    role: (
      <>
        <strong>Un creador, no un opinólogo.</strong> Lleva 27 años creando cosas con tecnología:
        empresas, plataformas, apps y experiencias que hoy usan clientes, equipos y comunidades en
        arte, publicidad, educación y eventos. Cada solución que ha construido nació de un problema
        concreto de alguien, con las restricciones del mundo real encima.{" "}
        <strong>Eso mismo hace en esta sesión: crear la tuya contigo.</strong>
      </>
    ),
    credTitle: "Respaldo",
    cred: (
      <>
        A través de su empresa, <strong>Augmented Experiences</strong>, trabaja como contratista de
        Meta en inteligencia artificial y realidad extendida, en{" "}
        <strong>proyectos de gran escala en Latinoamérica</strong>. También fue fundador y
        expresidente de ACHEX A.G., la asociación chilena de tecnologías inmersivas.
      </>
    ),
    unitsTitle: "Las unidades desde las que crea",
    unitsIntro:
      "No es una lista de cargos: son las empresas y productos activos desde los que trabaja, cada uno con su sitio para que lo revises por tu cuenta.",
    units: [
      "Agencia y holding de tecnología creativa: soluciones de IA y XR para empresas, educación y sector público.",
      "Unidad EdTech: modelo y metodología de aprendizaje inmersivo y generativo para organizaciones.",
      "Plataforma B2B de reskilling por rol: rutas generativas personalizadas y medibles para RRHH y L&D.",
      "Producción de eventos digitales corporativos sin fricción.",
      "Entrenamiento de vendedores con clientes sintéticos por teléfono: practicar la llamada antes de hacerla de verdad.",
      "Arte fino con realidad aumentada, pioneros en Latinoamérica desde 2016.",
    ],
    toolsIntro: "De aquí salen sus herramientas de IA local: ",
    and: " y ",
    visit: "Visitar sitio",
    closing: (
      <>
        He creado empresas, plataformas, apps y experiencias para clientes, equipos y comunidades.{" "}
        <strong>En esta sesión creamos la tuya.</strong>
      </>
    ),
  },
  pricing: {
    title: "Precios de la cohorte fundadora",
    sub: "8 cupos en total entre el 21 de diciembre de 2026 y el 16 de enero de 2027. Se reserva pagando por anticipado. Quien no pagó, no tiene cupo.",
    main: {
      tag: "8 cupos · cohorte fundadora",
      name: "Sesión 1 a 1",
      desc: "90 minutos online, tu problema como único tema.",
      was: "$160.000 CLP / US$179",
      wasLabel: "Precio desde la 2ª cohorte:",
      save: "Ahorras $40.000",
      price: "$120.000",
      priceAlt: "CLP / US$129",
      items: [
        "Tu problema mapeado completo, con sus restricciones",
        "La solución definida y armada en la sesión",
        "Puesta en marcha: qué se prototipa primero y cómo se prueba",
        "Próximos pasos para tus siguientes 14 días",
        "Grabación y resumen de la solución en 24 horas",
      ],
      cta: "Postular a la sesión",
    },
    impl: {
      name: "Implementación",
      desc: "4 sesiones de 60 minutos en 30 días, para implementar y ajustar con resultados reales.",
      was: "$520.000 CLP / US$572",
      wasLabel: "Precio desde la 2ª cohorte:",
      save: "Ahorras $130.000",
      price: "$390.000",
      priceAlt: "CLP / US$429",
      items: [
        "Incluye todo lo de la sesión única",
        "4 sesiones de 60 minutos en 30 días",
        "Acompañamiento asincrónico en horario hábil entre sesiones",
        "Revisión del prototipo y ajuste de la solución",
        "Prioridad de agenda",
      ],
      cta: "Postular a Implementación",
    },
    facts: [
      ["Agenda:", "21 de diciembre de 2026 al 16 de enero de 2027"],
      ["Cupos:", "8 en total para ambos planes"],
      ["Reserva:", "solo con pago anticipado"],
      ["Pago:", "transferencia en Chile, PayPal fuera de Chile"],
    ],
  },
  faq: {
    title: "Preguntas frecuentes",
    sub: "Las dudas reales que aparecen antes de reservar, respondidas sin vueltas.",
    items: [
      [
        "¿Esto es un curso de IA o de alguna plataforma?",
        "No. No hay temario ni plataforma oficial. La sesión gira en torno a tu problema concreto y a resolverlo: en la nube, en local o en una mezcla, con agentes y con XR cuando aporta. Si tu solución usa una plataforma conocida, la usamos como medio, no como tema.",
      ],
      [
        "¿Necesito saber programar o tener equipo técnico?",
        "No. Necesitas conocer tu problema y tus restricciones. La solución se explica en términos de decisiones, costos y pasos concretos, y la puesta en marcha considera el equipo que tienes, no el que deberías tener.",
      ],
      [
        "¿Todo tiene que funcionar en la nube?",
        "No, y esa es una de las decisiones centrales de la sesión. Hay casos donde un modelo local es la respuesta correcta, por privacidad, por costo o por independencia. En la sesión definimos dónde corre tu solución y por qué.",
      ],
      [
        "¿Sales con el producto construido?",
        "No, y cualquiera que te lo prometa en 90 minutos te está vendiendo humo. Sales con tu problema entendido, la solución definida y el orden de trabajo para ponerla en marcha en 14 días. Si quieres acompañamiento para implementarla, para eso está el plan Implementación.",
      ],
      [
        "No tengo tiempo en diciembre, ¿pierdo el cupo?",
        "No. Reservas ahora con el pago y agendas tu sesión en cualquier fecha hasta el 16 de enero de 2027. El cupo y el precio de la cohorte fundadora quedan tomados desde la reserva.",
      ],
      [
        "¿Me garantizas resultados?",
        "Te garantizo claridad y una solución fundamentada, con grabación y resumen de una página. Y algo concreto: si en los primeros 15 minutos vemos que tu caso no calza conmigo, cortamos la sesión y te devuelvo el pago.",
      ],
      [
        "¿Cómo se confirma mi cupo?",
        "Postulas con el formulario de esta página. Oscar revisa tu caso y, si calza, te responde con las instrucciones de pago: transferencia si estás en Chile, PayPal si estás fuera. El cupo queda confirmado solo cuando el pago anticipado está hecho.",
      ],
      [
        "¿Puedo reagendar?",
        "Sí, una vez, avisando con al menos 24 horas de anticipación. Si no te presentas a la sesión, la sesión se pierde.",
      ],
      [
        "¿Trabajas con información sensible de mi organización?",
        "En el formulario cuentas qué información es sensible y qué no puede salir de tu computador o de tu organización. El mapa del problema parte por ese límite y la solución se define respetándolo. Por eso la opción local es parte seria de la conversación, no un adorno.",
      ],
    ],
    termsTitle: "Condiciones claras, antes de postular",
    terms: [
      ["Pago anticipado siempre.", "Sin pago no hay agenda ni cupo confirmado."],
      [
        "Revisión previa del caso.",
        "Oscar responde con las instrucciones de pago solo si tu caso calza con la sesión.",
      ],
      [
        "Garantía de los primeros 15 minutos.",
        "Si al partir vemos que tu caso no calza, se corta y se devuelve el pago.",
      ],
      ["Reagendar:", "con 24 horas de anticipación, una sola vez."],
      ["No-show:", "si no te presentas, pierdes la sesión."],
      ["Acompañamiento asincrónico:", "solo en el plan Implementación, en horario hábil."],
    ],
  },
  form: {
    title: "Postula a tu cupo",
    sub: "Completa el formulario con tu problema real. Oscar revisa cada postulación y responde con las instrucciones de pago si tu caso calza.",
  },
};

const en: typeof es = {
  hero: {
    title: (
      <>
        Bring a <span className="hl-red">problem</span>. Leave with a{" "}
        <span className="hl-yellow">system</span>.
      </>
    ),
    lead: (
      <>
        A 90-minute 1-on-1 session with Oscar Cartagena, a builder who has created companies,
        platforms, apps and experiences used today by clients, teams and communities.{" "}
        <strong>In this session we build yours</strong>: we sit down to work on your specific
        problem and leave with the solution defined, in the cloud, local or a mix, depending on
        what your case needs.
      </>
    ),
    apply: "Apply for a spot",
    prices: "See pricing",
    facts: (
      <>
        <strong>8 spots</strong> · December 21, 2026 to January 16, 2027 ·{" "}
        <del>US$179</del> <strong>US$129 / $120,000 CLP</strong>
      </>
    ),
    diagramLabel:
      "Diagram of the system that comes out of the session: your problem and your data go through the choice of a local or cloud model, agents and XR when it adds value, and end in a prototype and a working system.",
    diagramCap: "This is what the system from your session looks like",
    diagramNote: "(every piece is chosen by your problem, not by hype)",
    flow: ["Your problem", "Your data", "Local or cloud model", "Agents", "XR if it helps"],
    flowOut: "System defined",
  },
  statement: (
    <>
      You won&apos;t leave with a list of prompts. You&apos;ll leave with{" "}
      <em>an applicable system</em>, a specific solution to your problem.
    </>
  ),
  work: {
    title: "How I work",
    sub: "Three decisions I make in every case, including yours.",
    items: [
      [
        "Systems, not prompt tricks",
        "The problem leads. We design the whole system: data, model, components and way of working.",
      ],
      [
        "I build with agents and assisted development",
        "My daily practice is building with agents and assisted development, not commenting from the sidelines.",
      ],
      [
        "Local or cloud, case by case",
        "Privacy, cost and independence decide where your solution runs. Sometimes the answer is not to build anything yet.",
      ],
    ],
  },
  steps: {
    title: "What happens in the 90 minutes",
    sub: "One topic, your problem, in five steps.",
    items: [
      ["Your problem, unfiltered", "What hurts, what it costs today and what you've already tried."],
      ["The full map", "Data, privacy, budget, team and deadlines on the table."],
      ["The solution", "We decide and assemble the system your case needs."],
      ["Getting started", "What gets prototyped first and how it's tested with your team."],
      ["Next 14 days", "What you do, in what order and what you measure to know it works."],
    ],
    deliver: [
      ["Full recording", "The entire session, to review with your team."],
      ["One-page summary within 24 hours", "The defined solution and next steps, in writing."],
    ],
    note: "Your spot is confirmed only with payment in advance. First you apply, Oscar checks whether your case is a fit and replies with payment instructions.",
  },
  problems: {
    title: "Problems that fit this table",
    sub: "If yours isn't listed, apply anyway and describe it in your own words. That's what the prior review is for.",
    budgetLabel: "Featured session topic",
    budgetTitle: (
      <>
        Are you being overcharged? Are you charging too little?{" "}
        <em>Bring the quote and I&apos;ll give you my opinion.</em>
      </>
    ),
    budgetText: (
      <>
        We evaluate an AI or XR quote, as a client or as a provider.{" "}
        <strong>
          An independent second opinion on scope, hours, technology, risks and price
        </strong>
        , from someone who has quoted and bought AI and XR projects for years.
      </>
    ),
    budgetChecksLabel: "What gets reviewed in a quote",
    budgetChecks: ["Real scope", "Hours and team", "Proposed technology", "Unstated risks", "Final price"],
    sides: [
      [
        "As a client",
        "You received a quote and don't know if the price matches what they're selling you. We take it apart line by line before you sign or pay.",
      ],
      [
        "As a provider",
        "You're about to quote a project and don't want to undercharge or scare the client away. We check whether you're charging what your work and your risk are really worth.",
      ],
    ],
    items: [
      ["Data that can't leave", "AI with local or hybrid models, without uploading sensitive data to the cloud."],
      ["An agent for your team", "Designed for the tasks, permissions and data of a specific team."],
      ["An XR experience with AI", "Judgment before producing: what immersion adds and what it doesn't."],
      ["Training with simulators", "Teams that learn by doing, with simulation and AI."],
      ["Costs that skyrocketed", "Which part of your model spend is justified and which gets cut."],
      ["Local or cloud?", "Define where your solution runs, with clear costs and maintenance."],
      ["Prototype an internal tool", "Test small before commissioning a full build."],
      ["An AI or XR product idea", "Technical and architecture decisions before spending on development."],
    ],
    forTitle: "It's for you if",
    forItems: [
      "You have a specific problem and decisions to make this month.",
      "You're a founder, manager, consultant or team lead.",
      "You work with sensitive data and privacy is non-negotiable.",
      "You want sound judgment before spending on AI or XR.",
    ],
    notForTitle: "It's not for you if you're looking for",
    notForItems: [
      "A course on ChatGPT or any single platform.",
      "A list of prompts to copy and paste.",
      "Learning to code from scratch.",
      "A motivational talk about the future.",
    ],
  },
  who: {
    portraitAlt:
      "Oscar Cartagena at night on a city street, surrounded by colorful light trails.",
    title: "Who you'll work with: Oscar Cartagena",
    role: (
      <>
        <strong>A builder, not a pundit.</strong> He has spent 27 years creating things with
        technology: companies, platforms, apps and experiences used today by clients, teams and
        communities in art, advertising, education and events. Every solution he has built started
        from someone&apos;s concrete problem, with real-world constraints on top.{" "}
        <strong>That&apos;s exactly what he does in this session: build yours with you.</strong>
      </>
    ),
    credTitle: "Track record",
    cred: (
      <>
        Through his company, <strong>Augmented Experiences</strong>, he works as a Meta contractor
        in artificial intelligence and extended reality, on{" "}
        <strong>large-scale projects in Latin America</strong>. He was also the founder and former
        president of ACHEX A.G., the Chilean immersive technology association.
      </>
    ),
    unitsTitle: "The units he builds from",
    unitsIntro:
      "This isn't a list of titles: these are the active companies and products he works from, each with its own site so you can check them yourself.",
    units: [
      "Creative technology agency and holding: AI and XR solutions for companies, education and the public sector.",
      "EdTech unit: an immersive and generative learning model and methodology for organizations.",
      "B2B role-based reskilling platform: personalized, measurable generative learning paths for HR and L&D.",
      "Frictionless corporate digital event production.",
      "Sales training with synthetic customers over the phone: practice the call before making it for real.",
      "Fine art with augmented reality, pioneers in Latin America since 2016.",
    ],
    toolsIntro: "This is where his local AI tools come from: ",
    and: " and ",
    visit: "Visit site",
    closing: (
      <>
        I&apos;ve created companies, platforms, apps and experiences for clients, teams and
        communities. <strong>In this session we build yours.</strong>
      </>
    ),
  },
  pricing: {
    title: "Founding cohort pricing",
    sub: "8 spots in total between December 21, 2026 and January 16, 2027. Booking requires payment in advance. No payment, no spot.",
    main: {
      tag: "8 spots · founding cohort",
      name: "1-on-1 session",
      desc: "90 minutes online, your problem as the only topic.",
      was: "US$179 / $160,000 CLP",
      wasLabel: "Price from the 2nd cohort:",
      save: "You save US$50",
      price: "US$129",
      priceAlt: "/ $120,000 CLP",
      items: [
        "Your problem fully mapped, with its constraints",
        "The solution defined and assembled in the session",
        "Getting started: what gets prototyped first and how it's tested",
        "Next steps for the following 14 days",
        "Recording and solution summary within 24 hours",
      ],
      cta: "Apply for the session",
    },
    impl: {
      name: "Implementation",
      desc: "4 sessions of 60 minutes over 30 days, to implement and adjust with real results.",
      was: "US$572 / $520,000 CLP",
      wasLabel: "Price from the 2nd cohort:",
      save: "You save US$143",
      price: "US$429",
      priceAlt: "/ $390,000 CLP",
      items: [
        "Everything in the single session",
        "4 sessions of 60 minutes over 30 days",
        "Asynchronous support during business hours between sessions",
        "Prototype review and solution adjustments",
        "Scheduling priority",
      ],
      cta: "Apply for Implementation",
    },
    facts: [
      ["Schedule:", "December 21, 2026 to January 16, 2027"],
      ["Spots:", "8 in total across both plans"],
      ["Booking:", "only with payment in advance"],
      ["Payment:", "bank transfer in Chile, PayPal outside Chile"],
    ],
  },
  faq: {
    title: "Frequently asked questions",
    sub: "The real questions that come up before booking, answered straight.",
    items: [
      [
        "Is this an AI course or a course on some platform?",
        "No. There's no syllabus and no official platform. The session revolves around your specific problem and solving it: in the cloud, local or a mix, with agents and with XR when it adds value. If your solution uses a well-known platform, we use it as a means, not as the topic.",
      ],
      [
        "Do I need to know how to code or have a technical team?",
        "No. You need to know your problem and your constraints. The solution is explained in terms of decisions, costs and concrete steps, and the rollout considers the team you have, not the one you should have.",
      ],
      [
        "Does everything have to run in the cloud?",
        "No, and that's one of the central decisions of the session. There are cases where a local model is the right answer, for privacy, cost or independence. In the session we define where your solution runs and why.",
      ],
      [
        "Do you leave with the product built?",
        "No, and anyone who promises that in 90 minutes is selling you smoke. You leave with your problem understood, the solution defined and the work order to get it running in 14 days. If you want support implementing it, that's what the Implementation plan is for.",
      ],
      [
        "I don't have time in December, do I lose my spot?",
        "No. You book now with payment and schedule your session on any date until January 16, 2027. Your spot and the founding cohort price are locked in from the moment you book.",
      ],
      [
        "Do you guarantee results?",
        "I guarantee clarity and a well-founded solution, with a recording and a one-page summary. And something concrete: if in the first 15 minutes we see your case isn't a fit for me, we end the session and I refund your payment.",
      ],
      [
        "How is my spot confirmed?",
        "You apply with the form on this page. Oscar reviews your case and, if it's a fit, replies with payment instructions: bank transfer if you're in Chile, PayPal if you're abroad. Your spot is confirmed only once the advance payment is made.",
      ],
      [
        "Can I reschedule?",
        "Yes, once, with at least 24 hours' notice. If you don't show up to the session, the session is lost.",
      ],
      [
        "Do you work with my organization's sensitive information?",
        "In the form you describe which information is sensitive and what can't leave your computer or your organization. The problem map starts from that boundary and the solution is defined respecting it. That's why the local option is a serious part of the conversation, not decoration.",
      ],
    ],
    termsTitle: "Clear terms, before you apply",
    terms: [
      ["Payment in advance, always.", "No payment means no schedule and no confirmed spot."],
      [
        "Prior case review.",
        "Oscar replies with payment instructions only if your case is a fit for the session.",
      ],
      [
        "First-15-minutes guarantee.",
        "If at the start we see your case isn't a fit, we stop and your payment is refunded.",
      ],
      ["Rescheduling:", "with 24 hours' notice, once only."],
      ["No-show:", "if you don't show up, you lose the session."],
      ["Asynchronous support:", "only in the Implementation plan, during business hours."],
    ],
  },
  form: {
    title: "Apply for your spot",
    sub: "Fill in the form with your real problem. Oscar reviews every application and replies with payment instructions if your case is a fit.",
  },
};

const copy: Record<Locale, typeof es> = { es, en };

export default function SesionesPage({ locale }: { locale: Locale }) {
  const c = copy[locale];

  return (
    <div className={`ses ${archivo.variable} ${archivoBlack.variable}`}>
      <header className="hero">
        <div className="wrap">
          <h1>{c.hero.title}</h1>
          <p className="lead">{c.hero.lead}</p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#postulacion">
              {c.hero.apply}
            </a>
            <a className="btn btn-ghost" href="#precios">
              {c.hero.prices}
            </a>
            <p className="hero-facts">{c.hero.facts}</p>
          </div>
          <div className="diagram" role="img" aria-label={c.hero.diagramLabel}>
            <p className="cap">
              {c.hero.diagramCap} <span>{c.hero.diagramNote}</span>
            </p>
            <ul className="flow">
              {c.hero.flow.map((label, i) => (
                <li key={label}>
                  <div className="node">
                    <Icon>{flowIcons[i]}</Icon>
                    <b>{label}</b>
                  </div>
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </li>
              ))}
              <li>
                <div className="node out">
                  <Icon>{icons.check}</Icon>
                  <b>{c.hero.flowOut}</b>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <div className="statement">
        <div className="wrap">
          <p>{c.statement}</p>
        </div>
      </div>

      <section aria-labelledby="como-trabajo">
        <div className="wrap">
          <h2 id="como-trabajo">{c.work.title}</h2>
          <p className="sub">{c.work.sub}</p>
          <ul className="workgrid">
            {c.work.items.map(([title, text], i) => (
              <li key={title}>
                <Icon>{workIcons[i]}</Icon>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="como-es">
        <div className="wrap">
          <h2 id="como-es">{c.steps.title}</h2>
          <p className="sub">{c.steps.sub}</p>
          <ol className="steps">
            {c.steps.items.map(([title, text], i) => (
              <li key={title}>
                <span className="dot">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="deliver">
            {c.steps.deliver.map(([title, text], i) => (
              <div key={title}>
                <Icon>{i === 0 ? icons.video : icons.doc}</Icon>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="note">{c.steps.note}</p>
        </div>
      </section>

      <section aria-labelledby="problemas">
        <div className="wrap">
          <h2 id="problemas">{c.problems.title}</h2>
          <p className="sub">{c.problems.sub}</p>
          <article className="budget-feature" aria-labelledby="presupuesto-titulo">
            <div className="budget-main">
              <span className="label">{c.problems.budgetLabel}</span>
              <h3 id="presupuesto-titulo">{c.problems.budgetTitle}</h3>
              <p>{c.problems.budgetText}</p>
              <ul className="budget-checks" aria-label={c.problems.budgetChecksLabel}>
                {c.problems.budgetChecks.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="budget-sides">
              {c.problems.sides.map(([title, text], i) => (
                <div key={title}>
                  <h4>
                    <Icon>{i === 0 ? icons.person : icons.bars}</Icon> {title}
                  </h4>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </article>
          <ul className="mosaic">
            {c.problems.items.map(([title, text], i) => (
              <li key={title}>
                <Icon>{problemIcons[i]}</Icon>
                <b>{title}</b>
                <p>{text}</p>
              </li>
            ))}
          </ul>
          <div className="fit">
            <div>
              <h3>{c.problems.forTitle}</h3>
              <ul className="bullets">
                {c.problems.forItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{c.problems.notForTitle}</h3>
              <ul className="bullets">
                {c.problems.notForItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="quien">
        <div className="wrap">
          <div className="profile">
            <figure className="portrait">
              <Image
                src="/images/sesiones-oscar.webp"
                alt={c.who.portraitAlt}
                width={682}
                height={1024}
                sizes="(min-width: 860px) 400px, 330px"
              />
              <figcaption>Oscar Cartagena.</figcaption>
            </figure>
            <div>
              <h2 id="quien">{c.who.title}</h2>
              <p className="role">{c.who.role}</p>
              <div className="meta-cred">
                <h3>{c.who.credTitle}</h3>
                <p>{c.who.cred}</p>
              </div>
              <h3 className="units-title">{c.who.unitsTitle}</h3>
              <p className="units-intro">{c.who.unitsIntro}</p>
              <ul className="units">
                {unitLinks.map((u, idx) => (
                  <li key={u.name}>
                    <span className="mark">
                      <span className="lockup">{u.name}</span>
                    </span>
                    <div className="ubody">
                      <h3>{u.name}</h3>
                      <p>{c.who.units[idx]}</p>
                      {u.tools ? (
                        <p className="tools">
                          {c.who.toolsIntro}
                          {u.tools.map((t, i) => (
                            <span key={t.href}>
                              <a href={t.href} target="_blank" rel="noopener">
                                {t.label}
                              </a>
                              {i < u.tools.length - 2
                                ? ", "
                                : i === u.tools.length - 2
                                  ? c.who.and
                                  : "."}
                            </span>
                          ))}
                        </p>
                      ) : null}
                    </div>
                    <a className="btn-unit" href={u.href} target="_blank" rel="noopener">
                      {c.who.visit}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="role" style={{ marginTop: 22 }}>
                {c.who.closing}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="precios" aria-labelledby="precios-titulo">
        <div className="wrap">
          <h2 id="precios-titulo">{c.pricing.title}</h2>
          <p className="sub">{c.pricing.sub}</p>
          <div className="plans">
            {[c.pricing.main, c.pricing.impl].map((plan, i) => (
              <article key={plan.name} className={i === 0 ? "plan main" : "plan"}>
                {i === 0 ? <span className="tag">{c.pricing.main.tag}</span> : null}
                <h3>{plan.name}</h3>
                <p className="desc">{plan.desc}</p>
                <p className="was">
                  {plan.wasLabel} <del>{plan.was}</del>
                </p>
                <div className="price">
                  {plan.price} <small>{plan.priceAlt}</small>
                </div>
                <span className="save">{plan.save}</span>
                <ul className="bullets">
                  {plan.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className={`btn ${i === 0 ? "btn-primary" : "btn-ghost"}`} href="#postulacion">
                  {plan.cta}
                </a>
              </article>
            ))}
          </div>
          <ul className="facts">
            {c.pricing.facts.map(([label, text]) => (
              <li key={label}>
                <b>{label}</b> {text}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq">
        <div className="wrap">
          <h2 id="faq">{c.faq.title}</h2>
          <p className="sub">{c.faq.sub}</p>
          <div className="faq">
            {c.faq.items.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <div className="terms">
            <h3>{c.faq.termsTitle}</h3>
            <ul className="bullets">
              {c.faq.terms.map(([lead, text]) => (
                <li key={lead}>
                  <strong>{lead}</strong> {text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="form-section" id="postulacion" aria-labelledby="form-titulo">
        <div className="wrap">
          <h2 id="form-titulo">{c.form.title}</h2>
          <p className="sub">{c.form.sub}</p>
          <SesionesForm locale={locale} />
        </div>
      </section>
    </div>
  );
}
