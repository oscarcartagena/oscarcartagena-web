"use client";

import { useState } from "react";

const PLANS = [
  "Sesión única: 90 minutos online, $120.000 CLP / US$129",
  "Implementación: 4 sesiones de 60 minutos en 30 días, $390.000 CLP / US$429",
];

const PAYMENTS = ["Transferencia en Chile", "PayPal", "Otro"];

type FieldDef = {
  name: string;
  label: string;
  summary: string;
  required?: boolean;
  full?: boolean;
  kind?: "input" | "textarea" | "select";
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  hint?: string;
  error?: string;
  options?: string[];
  emptyOption?: string;
};

const FIELDS: FieldDef[] = [
  {
    name: "nombre",
    label: "Nombre completo",
    summary: "Nombre completo",
    required: true,
    autoComplete: "name",
    placeholder: "Tu nombre y apellido",
    error: "Escribe tu nombre.",
  },
  {
    name: "correo",
    label: "Correo",
    summary: "Correo",
    required: true,
    type: "email",
    autoComplete: "email",
    placeholder: "tu@correo.com",
    error: "Escribe un correo válido.",
  },
  {
    name: "whatsapp",
    label: "WhatsApp",
    summary: "WhatsApp",
    type: "tel",
    autoComplete: "tel",
    placeholder: "+56 9 1234 5678",
  },
  {
    name: "lugar",
    label: "País y ciudad",
    summary: "País y ciudad",
    required: true,
    placeholder: "Chile, Santiago",
    error: "Indica tu país y ciudad.",
  },
  {
    name: "plan",
    label: "Plan elegido",
    summary: "Plan elegido",
    required: true,
    full: true,
    kind: "select",
    options: PLANS,
    emptyOption: "Selecciona un plan",
    error: "Elige un plan.",
  },
  {
    name: "profesion",
    label: "Profesión o rol y organización",
    summary: "Profesión o rol y organización",
    required: true,
    full: true,
    placeholder: "Ejemplo: gerenta de operaciones en una empresa de servicios",
    error: "Cuéntanos tu profesión o rol y tu organización.",
  },
  {
    name: "problema",
    label: "El problema concreto que quieres resolver",
    summary: "Problema concreto a resolver",
    required: true,
    full: true,
    kind: "textarea",
    hint: "Ejemplo: trae un presupuesto de IA o XR para evaluarlo, si te están cobrando demasiado como cliente o si estás cobrando muy poco como proveedor.",
    placeholder:
      "Ejemplo: quiero que evalúes este presupuesto de IA o XR y me digas si el precio calza. O describe el problema puntual que quieres resolver, con el detalle que puedas dar",
    error: "Describe tu problema concreto.",
  },
  {
    name: "contexto",
    label: "Contexto y qué has intentado",
    summary: "Contexto y qué ha intentado",
    required: true,
    full: true,
    kind: "textarea",
    placeholder: "Cómo llegaste a este problema, qué probaste ya y qué pasó",
    error: "Cuéntanos el contexto y qué has intentado.",
  },
  {
    name: "sensible",
    label: "Datos sensibles y límites de privacidad",
    summary: "Datos sensibles y límites de privacidad",
    required: true,
    full: true,
    kind: "textarea",
    placeholder:
      "Qué datos no pueden salir de tu computador o de tu organización. Si no aplica, escribe: no aplica.",
    error: "Indica tus límites de privacidad, o escribe que no aplica.",
  },
  {
    name: "restricciones",
    label: "Restricciones de presupuesto, tiempo y equipo",
    summary: "Restricciones de presupuesto, tiempo y equipo",
    required: true,
    full: true,
    kind: "textarea",
    placeholder:
      "Presupuesto disponible, plazos que no se mueven y con qué equipo cuentas para implementar",
    error: "Describe tus restricciones de presupuesto, tiempo y equipo.",
  },
  {
    name: "resultado",
    label: "Resultado que necesitas y para cuándo",
    summary: "Resultado que necesita y para cuándo",
    required: true,
    full: true,
    kind: "textarea",
    hint: "Si la sesión sale perfecta, ¿qué queda decidido o funcionando, y para qué fecha lo necesitas?",
    placeholder:
      "Sé concreto: qué se decide, qué se prueba o qué empieza a funcionar, y en qué plazo",
    error: "Describe el resultado que necesitas y su plazo.",
  },
  {
    name: "disponibilidad",
    label: "Disponibilidad preferida",
    summary:
      "Disponibilidad preferida (21 de diciembre de 2026 al 16 de enero de 2027)",
    required: true,
    hint: "Entre el 21 de diciembre de 2026 y el 16 de enero de 2027.",
    placeholder:
      "Ejemplo: martes y jueves después de las 18:00, o la semana del 5 de enero en las mañanas",
    error: "Indica tu disponibilidad preferida.",
  },
  {
    name: "pago",
    label: "Medio de pago preferido",
    summary: "Medio de pago preferido",
    required: true,
    kind: "select",
    options: PAYMENTS,
    emptyOption: "Selecciona una opción",
    error: "Elige un medio de pago.",
  },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isInvalid(field: FieldDef, value: string) {
  if (field.required && !value) return true;
  return field.name === "correo" && !!value && !EMAIL_RE.test(value);
}

export default function SesionesForm() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [invalid, setInvalid] = useState<Set<string>>(new Set());
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");

  const val = (name: string) => (values[name] ?? "").trim();

  function validate() {
    const bad = new Set(FIELDS.filter((f) => isInvalid(f, val(f.name))).map((f) => f.name));
    setInvalid(bad);
    if (bad.size) {
      const first = FIELDS.find((f) => bad.has(f.name));
      const el = first && document.getElementById(`f-${first.name}`);
      el?.focus();
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }
    return true;
  }

  function buildSummary() {
    return [
      "Postulación: Sesiones 1 a 1 de IA y XR con Oscar Cartagena",
      "",
      ...FIELDS.map((f) => `${f.summary}: ${val(f.name) || "(sin respuesta)"}`),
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
      {FIELDS.map((f) => {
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
                <span className="opt">(opcional)</span>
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
          {status === "sending" ? "Enviando..." : "Enviar postulación"}
        </button>
      </div>
      <p className="note" style={{ gridColumn: "1 / -1" }}>
        El cupo se confirma solo con el pago anticipado, una vez que Oscar confirme que tu caso
        calza.
      </p>

      {status === "ok" ? (
        <div className="form-status" role="status" aria-live="polite">
          <h3>Postulación enviada</h3>
          <p>Gracias. Oscar revisará tu caso y te responderá con las instrucciones de pago si calza.</p>
        </div>
      ) : null}
      {status === "error" ? (
        <div className="form-status" role="alert">
          <h3>No se pudo enviar</h3>
          <p>Inténtalo de nuevo o escríbeme a oscar at augexp.com</p>
        </div>
      ) : null}
    </form>
  );
}
