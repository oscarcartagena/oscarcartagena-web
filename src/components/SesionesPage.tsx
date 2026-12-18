import Image from "next/image";
import { Archivo, Archivo_Black } from "next/font/google";
import SesionesForm from "@/components/SesionesForm";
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

const flow = [
  { icon: icons.target, label: "Tu problema" },
  { icon: icons.database, label: "Tus datos" },
  { icon: icons.monitor, label: "Modelo local o nube" },
  { icon: icons.agents, label: "Agentes" },
  {
    icon: (
      <>
        {icons.headset}
        <circle cx="8" cy="11" r="1" fill="currentColor" />
        <circle cx="16" cy="11" r="1" fill="currentColor" />
      </>
    ),
    label: "XR si aporta",
  },
];

const work = [
  {
    icon: icons.grid,
    title: "Sistemas, no trucos de prompt",
    text: "El problema manda. Se diseña el sistema completo: datos, modelo, piezas y forma de trabajar.",
  },
  {
    icon: icons.code,
    title: "Construyo con agentes y desarrollo asistido",
    text: "Mi práctica diaria es construir con agentes y desarrollo asistido, no opinar desde afuera.",
  },
  {
    icon: icons.cloud,
    title: "Local o nube, según el caso",
    text: "Privacidad, costo e independencia deciden dónde corre tu solución. A veces la respuesta es no construir nada todavía.",
  },
];

const steps = [
  ["Tu problema, sin maquillaje", "Qué duele, cuánto cuesta hoy y qué intentaste ya."],
  ["El mapa completo", "Datos, privacidad, presupuesto, equipo y plazos sobre la mesa."],
  ["La solución", "Decidimos y armamos el sistema que tu caso necesita."],
  ["Puesta en marcha", "Qué se prototipa primero y cómo se prueba con tu equipo."],
  ["Próximos 14 días", "Qué haces, en qué orden y qué mides para saber si funciona."],
];

const problems = [
  { icon: icons.lock, title: "Datos que no pueden salir", text: "IA con modelos locales o híbridos, sin subir datos sensibles a la nube." },
  { icon: icons.person, title: "Un agente para tu equipo", text: "Pensado para las tareas, permisos y datos de un equipo concreto." },
  { icon: icons.headset, title: "Una experiencia XR con IA", text: "Criterio antes de producir: qué aporta lo inmersivo y qué no." },
  { icon: icons.clock, title: "Capacitación con simuladores", text: "Equipos que aprenden haciendo, con simulación e IA." },
  { icon: icons.bars, title: "Costos que se dispararon", text: "Qué parte del gasto en modelos se justifica y cuál se corta." },
  { icon: icons.frame, title: "¿Local o nube?", text: "Definir dónde corre tu solución, con costos y mantenimiento claros." },
  { icon: icons.wrench, title: "Prototipar una herramienta interna", text: "Probar en chico antes de encargar un desarrollo completo." },
  { icon: icons.star, title: "Una idea de producto IA o XR", text: "Decisiones técnicas y de arquitectura antes de gastar en desarrollo." },
];

const units = [
  {
    name: "Augmented Experiences",
    text: "Agencia y holding de tecnología creativa: soluciones de IA y XR para empresas, educación y sector público.",
    href: "https://augexp.com",
    tools: [
      { label: "Offscript", href: "https://offscript.augexp.com" },
      { label: "OsWaldo", href: "https://oswaldo.augexp.com" },
      { label: "freerIDE", href: "https://freeride.augexp.com" },
    ],
  },
  {
    name: "Multiversica",
    text: "Unidad EdTech: modelo y metodología de aprendizaje inmersivo y generativo para organizaciones.",
    href: "https://multiversica.com",
  },
  {
    name: "ARIADNA",
    text: "Plataforma B2B de reskilling por rol: rutas generativas personalizadas y medibles para RRHH y L&D.",
    href: "https://ariadna.multiversica.com",
  },
  {
    name: "NVIVO",
    text: "Producción de eventos digitales corporativos sin fricción.",
    href: "https://nvivo.cl",
  },
  {
    name: "SynthCaller",
    text: "Entrenamiento de vendedores con clientes sintéticos por teléfono: practicar la llamada antes de hacerla de verdad.",
    href: "https://www.synthcaller.com",
  },
  {
    name: "Posterity",
    text: "Arte fino con realidad aumentada, pioneros en Latinoamérica desde 2016.",
    href: "https://posterity.cl",
  },
];

const faqs = [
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
];

export default function SesionesPage() {
  return (
    <div className={`ses ${archivo.variable} ${archivoBlack.variable}`}>
      <header className="hero">
        <div className="wrap">
          <h1>
            Trae un <span className="hl-red">problema</span>. Sal con un{" "}
            <span className="hl-yellow">sistema</span>.
          </h1>
          <p className="lead">
            Sesión 1 a 1 de 90 minutos con Oscar Cartagena, un creador que ha construido empresas,
            plataformas, apps y experiencias que hoy usan clientes, equipos y comunidades.{" "}
            <strong>En esta sesión creamos la tuya</strong>: nos sentamos a trabajar tu problema
            concreto y salimos con la solución definida, en la nube, en local o en una mezcla, según
            lo que tu caso necesite.
          </p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#postulacion">
              Postular a un cupo
            </a>
            <a className="btn btn-ghost" href="#precios">
              Ver precios
            </a>
            <p className="hero-facts">
              <strong>8 cupos</strong> · 21 de diciembre de 2026 al 16 de enero de 2027 ·{" "}
              <strong>$120.000 CLP / US$129</strong>
            </p>
          </div>
          <div
            className="diagram"
            role="img"
            aria-label="Diagrama del sistema que sale de la sesión: tu problema y tus datos pasan por la decisión de modelo local o en la nube, agentes y XR cuando aporta, y terminan en un prototipo y un sistema funcionando."
          >
            <p className="cap">
              Así se ve el sistema que sale de tu sesión{" "}
              <span>(cada pieza se decide por tu problema, no por la moda)</span>
            </p>
            <ul className="flow">
              {flow.map((n) => (
                <li key={n.label}>
                  <div className="node">
                    <Icon>{n.icon}</Icon>
                    <b>{n.label}</b>
                  </div>
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                </li>
              ))}
              <li>
                <div className="node out">
                  <Icon>{icons.check}</Icon>
                  <b>Sistema definido</b>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <div className="statement">
        <div className="wrap">
          <p>
            No saldrás con una lista de prompts. Saldrás con <em>un sistema aplicable</em>, una
            solución específica a tu problema.
          </p>
        </div>
      </div>

      <section aria-labelledby="como-trabajo">
        <div className="wrap">
          <h2 id="como-trabajo">Cómo trabajo</h2>
          <p className="sub">Tres decisiones que tomo en cada caso, también en el tuyo.</p>
          <ul className="workgrid">
            {work.map((w) => (
              <li key={w.title}>
                <Icon>{w.icon}</Icon>
                <h3>{w.title}</h3>
                <p>{w.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="como-es">
        <div className="wrap">
          <h2 id="como-es">Qué pasa en los 90 minutos</h2>
          <p className="sub">Un solo tema, tu problema, en cinco pasos.</p>
          <ol className="steps">
            {steps.map(([title, text], i) => (
              <li key={title}>
                <span className="dot">{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="deliver">
            <div>
              <Icon>{icons.video}</Icon>
              <div>
                <h3>Grabación completa</h3>
                <p>La sesión entera, para revisarla con tu equipo.</p>
              </div>
            </div>
            <div>
              <Icon>{icons.doc}</Icon>
              <div>
                <h3>Resumen en una página, en 24 horas</h3>
                <p>La solución definida y los próximos pasos, por escrito.</p>
              </div>
            </div>
          </div>
          <p className="note">
            El cupo se confirma solo con el pago anticipado. Primero postulas, Oscar revisa si tu
            caso calza y te responde con las instrucciones de pago.
          </p>
        </div>
      </section>

      <section aria-labelledby="problemas">
        <div className="wrap">
          <h2 id="problemas">Problemas que calzan en esta mesa</h2>
          <p className="sub">
            Si el tuyo no aparece, postula igual y cuéntalo con tus palabras. Para eso existe la
            revisión previa.
          </p>
          <article className="budget-feature" aria-labelledby="presupuesto-titulo">
            <div className="budget-main">
              <span className="label">Tema destacado de la sesión</span>
              <h3 id="presupuesto-titulo">
                ¿Te están cobrando demasiado? ¿Estás cobrando muy poco?{" "}
                <em>Trae el presupuesto y te doy mi opinión.</em>
              </h3>
              <p>
                Evaluamos un presupuesto de IA o XR, como cliente o como proveedor.{" "}
                <strong>
                  Segunda opinión independiente sobre alcance, horas, tecnología, riesgos y precio
                </strong>
                , de alguien que ha cotizado y comprado proyectos de IA y XR durante años.
              </p>
              <ul className="budget-checks" aria-label="Qué se revisa en un presupuesto">
                {["Alcance real", "Horas y equipo", "Tecnología propuesta", "Riesgos no dichos", "Precio final"].map(
                  (c) => (
                    <li key={c}>{c}</li>
                  ),
                )}
              </ul>
            </div>
            <div className="budget-sides">
              <div>
                <h4>
                  <Icon>{icons.person}</Icon> Como cliente
                </h4>
                <p>
                  Te llegó una cotización y no sabes si el precio calza con lo que te están
                  vendiendo. La desarmamos línea por línea antes de que firmes o pagues.
                </p>
              </div>
              <div>
                <h4>
                  <Icon>{icons.bars}</Icon> Como proveedor
                </h4>
                <p>
                  Vas a cotizar un proyecto y no quieres quedar corto ni espantar al cliente.
                  Revisamos si estás cobrando lo que tu trabajo y tu riesgo realmente valen.
                </p>
              </div>
            </div>
          </article>
          <ul className="mosaic">
            {problems.map((p) => (
              <li key={p.title}>
                <Icon>{p.icon}</Icon>
                <b>{p.title}</b>
                <p>{p.text}</p>
              </li>
            ))}
          </ul>
          <div className="fit">
            <div>
              <h3>Es para ti si</h3>
              <ul className="bullets">
                <li>Tienes un problema concreto y decisiones que tomar este mes.</li>
                <li>Eres founder, gerente, consultor o líder de equipo.</li>
                <li>Trabajas con datos sensibles y la privacidad no es negociable.</li>
                <li>Quieres criterio antes de gastar en IA o XR.</li>
              </ul>
            </div>
            <div>
              <h3>No es para ti si buscas</h3>
              <ul className="bullets">
                <li>Un curso de ChatGPT o de cualquier plataforma puntual.</li>
                <li>Una lista de prompts para copiar y pegar.</li>
                <li>Aprender a programar desde cero.</li>
                <li>Una charla motivacional sobre el futuro.</li>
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
                alt="Oscar Cartagena de noche en una calle de la ciudad, rodeado de estelas de luz de colores."
                width={682}
                height={1024}
                sizes="(min-width: 860px) 400px, 330px"
              />
              <figcaption>Oscar Cartagena.</figcaption>
            </figure>
            <div>
              <h2 id="quien">Quién te atiende: Oscar Cartagena</h2>
              <p className="role">
                <strong>Un creador, no un opinólogo.</strong> Lleva 27 años creando cosas con
                tecnología: empresas, plataformas, apps y experiencias que hoy usan clientes, equipos
                y comunidades en arte, publicidad, educación y eventos. Cada solución que ha
                construido nació de un problema concreto de alguien, con las restricciones del mundo
                real encima. <strong>Eso mismo hace en esta sesión: crear la tuya contigo.</strong>
              </p>
              <div className="meta-cred">
                <h3>Respaldo</h3>
                <p>
                  A través de su empresa, <strong>Augmented Experiences</strong>, trabaja como
                  contratista de Meta en inteligencia artificial y realidad extendida, en{" "}
                  <strong>proyectos de gran escala en Latinoamérica</strong>. También fue fundador y
                  expresidente de ACHEX A.G., la asociación chilena de tecnologías inmersivas.
                </p>
              </div>
              <h3 className="units-title">Las unidades desde las que crea</h3>
              <p className="units-intro">
                No es una lista de cargos: son las empresas y productos activos desde los que
                trabaja, cada uno con su sitio para que lo revises por tu cuenta.
              </p>
              <ul className="units">
                {units.map((u) => (
                  <li key={u.name}>
                    <span className="mark">
                      <span className="lockup">{u.name}</span>
                    </span>
                    <div className="ubody">
                      <h3>{u.name}</h3>
                      <p>{u.text}</p>
                      {u.tools ? (
                        <p className="tools">
                          De aquí salen sus herramientas de IA local:{" "}
                          {u.tools.map((t, i) => (
                            <span key={t.href}>
                              <a href={t.href} target="_blank" rel="noopener">
                                {t.label}
                              </a>
                              {i < u.tools.length - 2 ? ", " : i === u.tools.length - 2 ? " y " : "."}
                            </span>
                          ))}
                        </p>
                      ) : null}
                    </div>
                    <a className="btn-unit" href={u.href} target="_blank" rel="noopener">
                      Visitar sitio
                    </a>
                  </li>
                ))}
              </ul>
              <p className="role" style={{ marginTop: 22 }}>
                He creado empresas, plataformas, apps y experiencias para clientes, equipos y
                comunidades. <strong>En esta sesión creamos la tuya.</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="precios" aria-labelledby="precios-titulo">
        <div className="wrap">
          <h2 id="precios-titulo">Precios de la cohorte fundadora</h2>
          <p className="sub">
            8 cupos en total entre el 21 de diciembre de 2026 y el 16 de enero de 2027. Se reserva
            pagando por anticipado. Quien no pagó, no tiene cupo.
          </p>
          <div className="plans">
            <article className="plan main">
              <span className="tag">8 cupos · cohorte fundadora</span>
              <h3>Sesión 1 a 1</h3>
              <p className="desc">90 minutos online, tu problema como único tema.</p>
              <div className="price">
                $120.000 <small>CLP / US$129</small>
              </div>
              <ul className="bullets">
                <li>Tu problema mapeado completo, con sus restricciones</li>
                <li>La solución definida y armada en la sesión</li>
                <li>Puesta en marcha: qué se prototipa primero y cómo se prueba</li>
                <li>Próximos pasos para tus siguientes 14 días</li>
                <li>Grabación y resumen de la solución en 24 horas</li>
              </ul>
              <a className="btn btn-primary" href="#postulacion">
                Postular a la sesión
              </a>
            </article>
            <article className="plan">
              <h3>Implementación</h3>
              <p className="desc">
                4 sesiones de 60 minutos en 30 días, para implementar y ajustar con resultados
                reales.
              </p>
              <div className="price">
                $390.000 <small>CLP / US$429</small>
              </div>
              <ul className="bullets">
                <li>Incluye todo lo de la sesión única</li>
                <li>4 sesiones de 60 minutos en 30 días</li>
                <li>Acompañamiento asincrónico en horario hábil entre sesiones</li>
                <li>Revisión del prototipo y ajuste de la solución</li>
                <li>Prioridad de agenda</li>
              </ul>
              <a className="btn btn-ghost" href="#postulacion">
                Postular a Implementación
              </a>
            </article>
          </div>
          <ul className="facts">
            <li>
              <b>Agenda:</b> 21 de diciembre de 2026 al 16 de enero de 2027
            </li>
            <li>
              <b>Cupos:</b> 8 en total para ambos planes
            </li>
            <li>
              <b>Reserva:</b> solo con pago anticipado
            </li>
            <li>
              <b>Pago:</b> transferencia en Chile, PayPal fuera de Chile
            </li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="faq">
        <div className="wrap">
          <h2 id="faq">Preguntas frecuentes</h2>
          <p className="sub">Las dudas reales que aparecen antes de reservar, respondidas sin vueltas.</p>
          <div className="faq">
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
          <div className="terms">
            <h3>Condiciones claras, antes de postular</h3>
            <ul className="bullets">
              <li>
                <strong>Pago anticipado siempre.</strong> Sin pago no hay agenda ni cupo confirmado.
              </li>
              <li>
                <strong>Revisión previa del caso.</strong> Oscar responde con las instrucciones de
                pago solo si tu caso calza con la sesión.
              </li>
              <li>
                <strong>Garantía de los primeros 15 minutos.</strong> Si al partir vemos que tu caso
                no calza, se corta y se devuelve el pago.
              </li>
              <li>
                <strong>Reagendar:</strong> con 24 horas de anticipación, una sola vez.
              </li>
              <li>
                <strong>No-show:</strong> si no te presentas, pierdes la sesión.
              </li>
              <li>
                <strong>Acompañamiento asincrónico:</strong> solo en el plan Implementación, en
                horario hábil.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="form-section" id="postulacion" aria-labelledby="form-titulo">
        <div className="wrap">
          <h2 id="form-titulo">Postula a tu cupo</h2>
          <p className="sub">
            Completa el formulario con tu problema real. Oscar revisa cada postulación y responde
            con las instrucciones de pago si tu caso calza.
          </p>
          <SesionesForm />
        </div>
      </section>
    </div>
  );
}
