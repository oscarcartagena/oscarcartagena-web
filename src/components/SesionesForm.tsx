"use client";

import { useState } from "react";
import type { Locale } from "@/lib/content";

type FieldBase = {
  name: string;
  required?: boolean;
  full?: boolean;
  kind?: "input" | "textarea" | "select";
  type?: string;
  autoComplete?: string;
};

type FieldText = {
  label: string;
  summary: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  options?: string[];
  emptyOption?: string;
};

type FieldDef = FieldBase & FieldText;

const BASE: FieldBase[] = [
  { name: "nombre", required: true, autoComplete: "name" },
  { name: "correo", required: true, type: "email", autoComplete: "email" },
  { name: "whatsapp", type: "tel", autoComplete: "tel" },
  { name: "lugar", required: true },
  { name: "plan", required: true, full: true, kind: "select" },
  { name: "profesion", required: true, full: true },
  { name: "problema", required: true, full: true, kind: "textarea" },
  { name: "contexto", required: true, full: true, kind: "textarea" },
  { name: "sensible", required: true, full: true, kind: "textarea" },
  { name: "restricciones", required: true, full: true, kind: "textarea" },
  { name: "resultado", required: true, full: true, kind: "textarea" },
  { name: "disponibilidad", required: true },
  { name: "pago", required: true, kind: "select" },
];

const TEXT: Record<Locale, Record<string, FieldText>> = {
  es: {
    nombre: {
      label: "Nombre completo",
      summary: "Nombre completo",
      placeholder: "Tu nombre y apellido",
      error: "Escribe tu nombre.",
    },
    correo: {
      label: "Correo",
      summary: "Correo",
      placeholder: "tu@correo.com",
      error: "Escribe un correo válido.",
    },
    whatsapp: { label: "WhatsApp", summary: "WhatsApp", placeholder: "+56 9 1234 5678" },
    lugar: {
      label: "País y ciudad",
      summary: "País y ciudad",
      placeholder: "Chile, Santiago",
      error: "Indica tu país y ciudad.",
    },
    plan: {
      label: "Plan elegido",
      summary: "Plan elegido",
      options: [
        "Sesión única: 90 minutos online, $120.000 CLP / US$129 (precio cohorte fundadora)",
        "Implementación: 4 sesiones de 60 minutos en 30 días, $390.000 CLP / US$429 (precio cohorte fundadora)",
      ],
      emptyOption: "Selecciona un plan",
      error: "Elige un plan.",
    },
    profesion: {
      label: "Profesión o rol y organización",
      summary: "Profesión o rol y organización",
      placeholder: "Ejemplo: gerenta de operaciones en una empresa de servicios",
      error: "Cuéntanos tu profesión o rol y tu organización.",
    },
    problema: {
      label: "El problema concreto que quieres resolver",
      summary: "Problema concreto a resolver",
      hint: "Ejemplo: trae un presupuesto de IA o XR para evaluarlo, si te están cobrando demasiado como cliente o si estás cobrando muy poco como proveedor.",
      placeholder:
        "Ejemplo: quiero que evalúes este presupuesto de IA o XR y me digas si el precio calza. O describe el problema puntual que quieres resolver, con el detalle que puedas dar",
      error: "Describe tu problema concreto.",
    },
    contexto: {
      label: "Contexto y qué has intentado",
      summary: "Contexto y qué ha intentado",
      placeholder: "Cómo llegaste a este problema, qué probaste ya y qué pasó",
      error: "Cuéntanos el contexto y qué has intentado.",
    },
    sensible: {
      label: "Datos sensibles y límites de privacidad",
      summary: "Datos sensibles y límites de privacidad",
      placeholder:
        "Qué datos no pueden salir de tu computador o de tu organización. Si no aplica, escribe: no aplica.",
      error: "Indica tus límites de privacidad, o escribe que no aplica.",
    },
    restricciones: {
      label: "Restricciones de presupuesto, tiempo y equipo",
      summary: "Restricciones de presupuesto, tiempo y equipo",
      placeholder:
        "Presupuesto disponible, plazos que no se mueven y con qué equipo cuentas para implementar",
      error: "Describe tus restricciones de presupuesto, tiempo y equipo.",
    },
    resultado: {
      label: "Resultado que necesitas y para cuándo",
      summary: "Resultado que necesita y para cuándo",
      hint: "Si la sesión sale perfecta, ¿qué queda decidido o funcionando, y para qué fecha lo necesitas?",
      placeholder:
        "Sé concreto: qué se decide, qué se prueba o qué empieza a funcionar, y en qué plazo",
      error: "Describe el resultado que necesitas y su plazo.",
    },
    disponibilidad: {
      label: "Disponibilidad preferida",
      summary: "Disponibilidad preferida (21 de diciembre de 2026 al 16 de enero de 2027)",
      hint: "Entre el 21 de diciembre de 2026 y el 16 de enero de 2027.",
      placeholder:
        "Ejemplo: martes y jueves después de las 18:00, o la semana del 5 de enero en las mañanas",
      error: "Indica tu disponibilidad preferida.",
    },
    pago: {
      label: "Medio de pago preferido",
      summary: "Medio de pago preferido",
      options: ["Transferencia en Chile", "PayPal", "Otro"],
      emptyOption: "Selecciona una opción",
      error: "Elige un medio de pago.",
    },
  },
  en: {
    nombre: {
      label: "Full name",
      summary: "Full name",
      placeholder: "Your first and last name",
      error: "Enter your name.",
    },
    correo: {
      label: "Email",
      summary: "Email",
      placeholder: "you@email.com",
      error: "Enter a valid email.",
    },
    whatsapp: { label: "WhatsApp", summary: "WhatsApp", placeholder: "+1 555 123 4567" },
    lugar: {
      label: "Country and city",
      summary: "Country and city",
      placeholder: "Mexico, Mexico City",
      error: "Enter your country and city.",
    },
    plan: {
      label: "Chosen plan",
      summary: "Chosen plan",
      options: [
        "Single session: 90 minutes online, US$129 / $120,000 CLP (founding cohort price)",
        "Implementation: 4 sessions of 60 minutes over 30 days, US$429 / $390,000 CLP (founding cohort price)",
      ],
      emptyOption: "Select a plan",
      error: "Choose a plan.",
    },
    profesion: {
      label: "Profession or role and organization",
      summary: "Profession or role and organization",
      placeholder: "Example: operations manager at a services company",
      error: "Tell us your profession or role and your organization.",
    },
    problema: {
      label: "The specific problem you want to solve",
      summary: "Specific problem to solve",
      hint: "Example: bring an AI or XR quote to evaluate, whether you're being overcharged as a client or charging too little as a provider.",
      placeholder:
        "Example: I want you to evaluate this AI or XR quote and tell me if the price makes sense. Or describe the specific problem you want to solve, in as much detail as you can",
      error: "Describe your specific problem.",
    },
    contexto: {
      label: "Context and what you've tried",
      summary: "Context and what they've tried",
      placeholder: "How you got to this problem, what you've already tried and what happened",
      error: "Tell us the context and what you've tried.",
    },
    sensible: {
      label: "Sensitive data and privacy limits",
      summary: "Sensitive data and privacy limits",
      placeholder:
        "What data can't leave your computer or your organization. If it doesn't apply, write: not applicable.",
      error: "State your privacy limits, or write that it doesn't apply.",
    },
    restricciones: {
      label: "Budget, time and team constraints",
      summary: "Budget, time and team constraints",
      placeholder:
        "Available budget, deadlines that won't move and what team you have to implement",
      error: "Describe your budget, time and team constraints.",
    },
    resultado: {
      label: "Result you need and by when",
      summary: "Result needed and by when",
      hint: "If the session goes perfectly, what is decided or working, and by what date do you need it?",
      placeholder:
        "Be specific: what gets decided, what gets tested or what starts working, and by when",
      error: "Describe the result you need and its deadline.",
    },
    disponibilidad: {
      label: "Preferred availability",
      summary: "Preferred availability (December 21, 2026 to January 16, 2027)",
      hint: "Between December 21, 2026 and January 16, 2027.",
      placeholder:
        "Example: Tuesdays and Thursdays after 6 pm (Chile time), or the week of January 5 in the mornings",
      error: "Enter your preferred availability.",
    },
    pago: {
      label: "Preferred payment method",
      summary: "Preferred payment method",
      options: ["Bank transfer in Chile", "PayPal", "Other"],
      emptyOption: "Select an option",
      error: "Choose a payment method.",
    },
  },
};

const UI = {
  es: {
    subject: "Postulación: Sesiones 1 a 1 de IA y XR con Oscar Cartagena",
    empty: "(sin respuesta)",
    optional: "(opcional)",
    sending: "Enviando...",
    submit: "Enviar postulación",
    note: "El cupo se confirma solo con el pago anticipado, una vez que Oscar confirme que tu caso calza.",
    okTitle: "Postulación enviada",
    okText: "Gracias. Oscar revisará tu caso y te responderá con las instrucciones de pago si calza.",
    errTitle: "No se pudo enviar",
    errText: "Inténtalo de nuevo o escríbeme a oscar at augexp.com",
  },
  en: {
    subject: "Application: 1-on-1 AI and XR sessions with Oscar Cartagena",
    empty: "(no answer)",
    optional: "(optional)",
    sending: "Sending...",
    submit: "Send application",
    note: "Your spot is confirmed only with payment in advance, once Oscar confirms your case is a fit.",
    okTitle: "Application sent",
    okText: "Thank you. Oscar will review your case and reply with payment instructions if it's a fit.",
    errTitle: "Couldn't send",
    errText: "Please try again or write to me at oscar at augexp.com",
  },
} satisfies Record<Locale, Record<string, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isInvalid(field: FieldDef, value: string) {
  if (field.required && !value) return true;
  return field.name === "correo" && !!value && !EMAIL_RE.test(value);
}

export default function SesionesForm({ locale }: { locale: Locale }) {
  const fields: FieldDef[] = BASE.map((f) => ({ ...f, ...TEXT[locale][f.name] }));
  const ui = UI[locale];
  const [values, setValues] = useState<Record<string, string>>({});
  const [invalid, setInvalid] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const val = (name: string) => (values[name] ?? "").trim();

  function validate() {
    const bad = new Set(fields.filter((f) => isInvalid(f, val(f.name))).map((f) => f.name));
    setInvalid(bad);
    if (bad.size) {
      const first = fields.find((f) => bad.has(f.name));
      const el = first && document.getElementById(`f-${first.name}`);
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  }

  function buildSummary() {
    return [
      ui.subject,
      "",
      ...fields.map((f) => `${f.summary}: ${val(f.name) || ui.empty}`),
    ].join("\n");
  }

  function update(name: string, value: string) {
    setValues((prev) => ({ ...prev, [name]: value }));
    if (invalid.has(name)) {
      setInvalid((prev) => {
        const next = new Set(prev);
        next.delete(name);
        return next;
      });
    }
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: val("nombre"),
          email: val("correo"),
          message: buildSummary(),
        }),
      });
      if (!res.ok) throw new Error("fail");
      setStatus("ok");
      setValues({});
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="apply" noValidate onSubmit={onSubmit}>
      {fields.map((f) => {
        const id = `f-${f.name}`;
        const common = {
          id,
          name: f.name,
          required: f.required,
          value: values[f.name] ?? "",
          "aria-invalid": invalid.has(f.name) || undefined,
        };
        return (
          <div
            key={f.name}
            className={`field${f.full ? " full" : ""}${invalid.has(f.name) ? " invalid" : ""}`}
          >
            <label htmlFor={id}>
              {f.label}{" "}
              {f.required ? (
                <span className="req" aria-hidden="true">
                  *
                </span>
              ) : (
                <span className="opt">{ui.optional}</span>
              )}
            </label>
            {f.hint ? <p className="hint">{f.hint}</p> : null}
            {f.kind === "select" ? (
              <select {...common} onChange={(e) => update(f.name, e.target.value)}>
                <option value="">{f.emptyOption}</option>
                {f.options?.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            ) : f.kind === "textarea" ? (
              <textarea
                {...common}
                placeholder={f.placeholder}
                onChange={(e) => update(f.name, e.target.value)}
              />
            ) : (
              <input
                {...common}
                type={f.type ?? "text"}
                autoComplete={f.autoComplete}
                placeholder={f.placeholder}
                onChange={(e) => update(f.name, e.target.value)}
              />
            )}
            {f.error && invalid.has(f.name) ? <p className="error">{f.error}</p> : null}
          </div>
        );
      })}

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={status === "sending"}>
          {status === "sending" ? ui.sending : ui.submit}
        </button>
      </div>
      <p className="note" style={{ gridColumn: "1 / -1" }}>
        {ui.note}
      </p>

      {status === "ok" ? (
        <div className="form-status" role="status" aria-live="polite">
          <h3>{ui.okTitle}</h3>
          <p>{ui.okText}</p>
        </div>
      ) : null}
      {status === "error" ? (
        <div className="form-status" role="alert">
          <h3>{ui.errTitle}</h3>
          <p>{ui.errText}</p>
        </div>
      ) : null}
    </form>
  );
}
