"use client";

import { useState } from "react";
import { buildShortProposalHtml, slugify } from "@/lib/shortHtml";

const INCLUYE_PRINCIPAL = [
  { title: "Acompañamiento con tu coach", detail: "Coach de negocios asignado y sesiones 1:1 ilimitadas, con canal de Telegram directo. Respuesta garantizada en menos de 24 hs, sin esperas ni intermediarios." },
  { title: "Mentorías especializadas", detail: "Acceso a mentores por área — contenido, ventas, anuncios, prospección y mentalidad — con espacios de consulta en vivo todos los días de la semana." },
  { title: "Done-for-you: los entregables que quedan", detail: "Todo lo que se construye — nicho, metodología, oferta, contenido, scripts y trackers — queda documentado y es tuyo. Al terminar salís con el sistema instalado, no con dependencia de nosotros." },
];

const INCLUYE_EXTRAS = [
  { title: "Plataforma completa", detail: "Todo el material de Founders disponible desde el día 1." },
  { title: "Comunidad", detail: "Profesionales en crecimiento, activa todos los días." },
  { title: "Recursos y trackers", detail: "Materiales y plantillas del programa, listos para usar." },
];

const FASES_M1 = [
  { n: "01", periodo: "Semanas 1–2", title: "Investigación y base del sistema", detail: "Profundizamos en tu perfil, tus casos de éxito y cómo comunica su necesidad tu cliente ideal. Definimos el nicho y armamos la oferta empaquetada: nombre, promesa y precio que se explican solos." },
  { n: "02", periodo: "Semana 3", title: "Contenido, perfil y posicionamiento", detail: "El equipo produce el primer lote de contenido adaptado a tu nicho y tu estilo. Armamos tu perfil y el lead magnet que filtra al cliente ideal antes de la reunión." },
  { n: "03", periodo: "Semanas 4–5", title: "Primeras conversaciones y cierre", detail: "Con el contenido activo llegan las primeras consultas calificadas. Refinamos el guion de cierre adaptado a tu forma natural de vender. Tu coach está disponible en tiempo real en tus primeras llamadas." },
  { n: "04", periodo: "Meses 2–4", title: "Escalado y autonomía", detail: "Con el sistema probado, amplificamos con publicidad mínima. Al cuarto mes manejás el sistema con autonomía, con criterio para bajarlo a un equipo si lo decidís." },
];

const FASE_M2_EXTRA = { n: "05", periodo: "Meses 5–6", title: "Consolidación y escalado con Vicky", detail: "Sumás dos meses adicionales de acompañamiento y acceso directo a Vicky para decisiones estratégicas de mayor nivel." };

const SESIONES = [
  { title: "Producción", detail: "Salís con un activo terminado: oferta, copy, guion o pieza lista." },
  { title: "Desbloqueo y feedback", detail: "Traés algo hecho, tu coach lo revisa y lo corrige con vos." },
  { title: "Estrategia", detail: "Decisiones de rumbo cuando el camino no está claro." },
  { title: "Role-play", detail: "Ensayo de llamadas de venta o conversaciones difíciles antes de tenerlas de verdad." },
  { title: "Números", detail: "Revisión de tus métricas: qué está funcionando y qué hay que ajustar." },
];

const MENTORIAS = [
  { title: "Contenido", detail: "Espacio semanal en vivo para trabajar tus piezas y tu línea editorial." },
  { title: "Guion de venta", detail: "Ajustes y práctica de tu guion con mentores especializados." },
  { title: "Anuncios", detail: "Acompañamiento para activar publicidad mínima cuando el contenido ya funciona." },
  { title: "Seteo y prospección", detail: "Configuración de tu sistema y estrategia de búsqueda activa de conversaciones." },
  { title: "Ventas", detail: "Feedback sobre tus llamadas y las objeciones más frecuentes." },
  { title: "Pilares y mentalidad", detail: "Trabajo sobre los bloqueos que aparecen al momento de ejecutar." },
];

const CONSTRUCCION = [
  { title: "Identidad y autoridad", detail: "Tu historia, tu patrón de autoboicot y tu ancla personal, trabajados antes de arrancar." },
  { title: "Nicho, oferta y validación", detail: "Nicho preciso, cliente ideal y método propio, validados en el mercado real." },
  { title: "Contenido mensual", detail: "Piezas, historias, calendario y lead magnet, producidos por el equipo cada mes." },
  { title: "Sistema de captación", detail: "Contenido, un lead magnet propio y publicidad mínima que atraen conversaciones calificadas a tu DM, sin perseguir a nadie." },
  { title: "Guion de venta", detail: "Construido con tu identidad y tu oferta — no un guion genérico de Founders." },
];

const CONSTRUCCION_M2_EXTRA = { title: "Acceso directo a Vicky", detail: "Canal 1:1 en Telegram y Q&A quincenales en vivo, durante los 6 meses del programa." };

const DURACION: Record<string, string> = { M1: "4 meses", M2: "6 meses" };
const INVERSION: Record<string, string> = { M1: "USD 3.500", M2: "USD 6.500" };
const DESCRIPCION_PLAN: Record<string, string> = {
  M1: "Sistema funcionando y primeros ingresos predecibles antes de que terminen los 4 meses.",
  M2: "Todo el M1, más 2 meses adicionales y acceso directo a Vicky para escalar con decisiones estratégicas de mayor nivel.",
};

const GARANTIA_TEXTO =
  "Si al terminar el programa no recuperaste la inversión, seguimos acompañándote sin costo hasta que lo hagas, hasta 4 meses extra. Está firmado en el contrato desde el día uno.";

const FAQ = [
  { q: "¿Puedo arrancar sin perfil activo en redes?", a: "Sí. Muchos de nuestros clientes arrancaron sin Instagram, sin seguidores y sin haber publicado nada. El sistema está diseñado para construir desde cero." },
  { q: "¿Cuánto tiempo le tengo que dedicar?", a: "Entre 3 y 5 horas semanales para ejecutar lo que el coach te indica. El equipo produce el contenido — vos publicás y respondés consultas." },
  { q: "¿Cómo es el proceso de pago?", a: "Se puede pagar en pesos o dólares, por transferencia bancaria o tarjeta de crédito. Incluye una seña para formalizar el alta — el acceso queda activo en 24 horas." },
  { q: "¿Son una empresa registrada?", a: "Sí. Operamos como Firma SRL, empresa legalmente constituida. Para quienes lo requieran, emitimos Factura A." },
];

const PH_TITULAR = "Tenés la experiencia — todavía no tiene forma de producto, nicho ni ticket.";
const PH_DIAGNOSTICO = `La identidad profesional no tiene forma
Tu experiencia genera ruido en lugar de claridad. El resultado: una propuesta que no cierra.
"¿Qué es? ¿Es consultor, es coach, es formador?"

La experiencia existe — el nicho no
Podés ayudar a muchos perfiles distintos. Pero sin nicho definido, la comunicación no llega a nadie.

La estrategia necesita un sistema
Tenés resultados, pero sin un sistema de captación funcionando, todo depende de que alguien te recomiende.`;
const PH_CASOS = `David Canteros — Coach de CEOs
Desarrolló su marca como consultor con menos de 500 seguidores. Empezó sin video, se fue soltando a su ritmo.
→ Ticket USD 6.000–8.000 por consultoría

Evelyn — Asesora de PyMEs familiares
Veinte años en la pyme familiar. Estructuró su propuesta de a poco y hoy casi no usa redes para captar.
→ Captación sin exposición en redes`;
const PH_NOTA = "Construiste experiencia real durante años. El sistema para convertir eso en un negocio propio todavía no existe. Ese es exactamente el trabajo que hacemos juntos.";

const STEP_OPTIONS = [
  { value: "segunda_reunion", label: "Segunda reunión" },
  { value: "llamada_seguimiento", label: "Llamada de seguimiento" },
  { value: "firma_contrato", label: "Firma de contrato" },
  { value: "pago_sena", label: "Pago de seña" },
  { value: "otro", label: "Otro" },
];

function fmtLong(d: Date) {
  return d.toLocaleDateString("es-AR", { day: "2-digit", month: "long", year: "numeric" });
}

function fmtStepDate(dateStr: string) {
  const d = new Date(dateStr + "T00:00:00");
  const s = d.toLocaleDateString("es-AR", { weekday: "long", day: "numeric", month: "long" });
  return s.charAt(0).toUpperCase() + s.slice(1);
}

type ParsedLine = { text: string; isQuote: boolean; isHighlight: boolean };
type ParsedBlock = { title: string; rest: ParsedLine[] };

function parseBlocks(text: string): ParsedBlock[] {
  return text
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean)
    .map((block) => {
      const rawLines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      const title = rawLines[0] || "";
      const rest = rawLines.slice(1).map((line) => {
        const isQuote = /^["“].*["”]$/.test(line);
        const isHighlight = /^→/.test(line);
        return { text: isQuote || isHighlight ? line.replace(/^→\s*/, "") : line, isQuote, isHighlight };
      });
      return { title, rest };
    });
}

export default function BrochureGenerator() {
  const [modo, setModo] = useState("generica");
  const [leadName, setLeadName] = useState("");
  const [ubicacion, setUbicacion] = useState("");
  const [plan, setPlan] = useState("M1");
  const [paymentPlan, setPaymentPlan] = useState("");
  const [garantia, setGarantia] = useState(true);
  const [closerName, setCloserName] = useState("");
  const [closerEmail, setCloserEmail] = useState("");
  const [stepType, setStepType] = useState("");
  const [stepCustom, setStepCustom] = useState("");
  const [stepDate, setStepDate] = useState("");
  const [stepTime, setStepTime] = useState("");
  const [copied, setCopied] = useState(false);

  const [titular, setTitular] = useState("");
  const [diagnostico, setDiagnostico] = useState("");
  const [casos, setCasos] = useState("");
  const [notaPersonal, setNotaPersonal] = useState("");

  const [transcript, setTranscript] = useState("");
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState("");
  const [esBorrador, setEsBorrador] = useState(false);

  const esPerso = modo === "personalizada";
  const esInter = modo === "intermedia";
  const hasLeadName = leadName.trim().length > 0;
  const displayName = leadName.trim();
  const hasCloserName = closerName.trim().length > 0;
  const displayCloser = closerName.trim();
  const hasPagos = paymentPlan.trim().length > 0;
  const pagos = paymentPlan.trim();
  const today = new Date();

  const stepLabel = stepType === "otro" ? stepCustom.trim() : STEP_OPTIONS.find((o) => o.value === stepType)?.label || "";
  const hasProximoPaso = Boolean(stepDate && stepLabel);
  const stepDateTimeText = stepDate ? `${fmtStepDate(stepDate)}${stepTime ? " · " + stepTime + " hs" : ""}` : "";

  const dispTitular = esPerso ? (titular.trim() || PH_TITULAR) : `Tu sistema de captación funcionando en ${DURACION[plan]}.`;
  const diagBlocks = esPerso ? parseBlocks(diagnostico.trim() || PH_DIAGNOSTICO) : [];
  const casoBlocks = esPerso ? parseBlocks(casos.trim() || PH_CASOS) : [];
  const dispNota = notaPersonal.trim() || PH_NOTA;

  async function generarConClaude() {
    if (!transcript.trim()) {
      setGenError("Pegá la transcripción de la llamada primero.");
      return;
    }
    setGenerating(true);
    setGenError("");

    try {
      const res = await fetch("/api/generar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          transcript: transcript.trim(),
          plan,
          leadName: displayName,
          closerName: displayCloser,
          closerEmail: closerEmail.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error(`API respondió ${res.status}`);
      }

      const json = await res.json();

      if (json.titular) setTitular(json.titular);
      if (Array.isArray(json.diagnostico)) {
        setDiagnostico(
          json.diagnostico
            .map((b: { title?: string; body?: string; quote?: string }) => {
              let s = (b.title || "").trim();
              if (b.body) s += "\n" + b.body.trim();
              if (b.quote) s += '\n"' + b.quote.trim().replace(/^["“]|["”]$/g, "") + '"';
              return s;
            })
            .join("\n\n")
        );
      }
      if (Array.isArray(json.casos)) {
        setCasos(
          json.casos
            .map((b: { title?: string; body?: string; highlight?: string }) => {
              let s = (b.title || "").trim();
              if (b.body) s += "\n" + b.body.trim();
              if (b.highlight) s += "\n→ " + b.highlight.trim().replace(/^→\s*/, "");
              return s;
            })
            .join("\n\n")
        );
      }
      if (json.nota) setNotaPersonal(json.nota);
      setEsBorrador(true);
    } catch (err) {
      setGenError("No se pudo generar. Revisá la transcripción e intentá de nuevo.");
    } finally {
      setGenerating(false);
    }
  }

  function buildPlainText() {
    const lines: string[] = [];
    lines.push("FOUNDERS BS — PROPUESTA");
    lines.push(`${hasLeadName ? `Preparado para ${displayName}${esPerso && ubicacion.trim() ? " · " + ubicacion.trim() : ""} · ` : ""}${fmtLong(today)}`);
    lines.push("");
    lines.push(dispTitular.toUpperCase());
    lines.push("");
    lines.push(`PLAN ${plan} — ${DURACION[plan]} — ${INVERSION[plan]}`);
    lines.push(DESCRIPCION_PLAN[plan]);
    if (esPerso) {
      lines.push("");
      lines.push("LO QUE ESTÁ FRENANDO EL SIGUIENTE PASO");
      diagBlocks.forEach((b) => {
        lines.push(b.title);
        b.rest.forEach((r) => lines.push(r.isQuote ? r.text : r.isHighlight ? "→ " + r.text : r.text));
        lines.push("");
      });
    }
    lines.push("");
    lines.push("QUÉ INCLUYE EL PROGRAMA");
    if (esInter) {
      lines.push("Sesiones con tu coach:");
      SESIONES.forEach((s) => lines.push(`  - ${s.title}: ${s.detail}`));
      lines.push("Mentorías especializadas:");
      MENTORIAS.forEach((m) => lines.push(`  - ${m.title}: ${m.detail}`));
      lines.push("Todo lo que construimos con vos:");
      CONSTRUCCION.forEach((m) => lines.push(`  - ${m.title}: ${m.detail}`));
      if (plan === "M2") lines.push(`  - ${CONSTRUCCION_M2_EXTRA.title}: ${CONSTRUCCION_M2_EXTRA.detail}`);
      INCLUYE_EXTRAS.forEach((r) => lines.push(`- ${r.title}: ${r.detail}`));
    } else {
      INCLUYE_PRINCIPAL.forEach((r) => lines.push(`- ${r.title}: ${r.detail}`));
      INCLUYE_EXTRAS.forEach((r) => lines.push(`- ${r.title}: ${r.detail}`));
    }
    lines.push("");
    lines.push("FASES DEL PROGRAMA");
    FASES_M1.forEach((f) => lines.push(`${f.n}. ${f.title} (${f.periodo}): ${f.detail}`));
    if (plan === "M2") lines.push(`${FASE_M2_EXTRA.n}. ${FASE_M2_EXTRA.title} (${FASE_M2_EXTRA.periodo}): ${FASE_M2_EXTRA.detail}`);
    lines.push("");
    if (hasPagos) {
      lines.push("PLAN DE PAGOS");
      lines.push(pagos);
      lines.push("");
    }
    if (esInter) {
      lines.push("PREGUNTAS FRECUENTES");
      FAQ.forEach((f) => {
        lines.push(f.q);
        lines.push(f.a);
        lines.push("");
      });
    }
    if (esPerso && casoBlocks.length) {
      lines.push("PERFILES QUE YA RECORRIERON EL CAMINO");
      casoBlocks.forEach((b) => {
        lines.push(b.title);
        b.rest.forEach((r) => lines.push(r.isHighlight ? "→ " + r.text : r.text));
        lines.push("");
      });
    }
    if (hasProximoPaso) {
      lines.push("PRÓXIMOS PASOS");
      lines.push(stepLabel);
      lines.push(stepDateTimeText);
      lines.push("");
    }
    if (esPerso) {
      lines.push(hasLeadName ? `PARA ${displayName.toUpperCase()}` : "NOTA");
      lines.push(dispNota);
      lines.push("");
    }
    if (garantia) {
      lines.push("GARANTÍA — CLÁUSULA 7");
      lines.push(GARANTIA_TEXTO);
      lines.push("");
    }
    lines.push("Cualquier duda, estoy a un mensaje de distancia.");
    if (hasCloserName) lines.push(displayCloser);
    if (closerEmail.trim()) lines.push(closerEmail.trim());
    return lines.join("\n");
  }

  async function handleCopy() {
    const text = buildPlainText();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {}
      document.body.removeChild(ta);
    }
  }

  function handleDownloadPdf() {
    const original = document.title;
    document.title = `Founders BS — Propuesta${hasLeadName ? " " + displayName : ""}`.trim();
    const restore = () => {
      document.title = original;
      window.removeEventListener("afterprint", restore);
    };
    window.addEventListener("afterprint", restore);
    window.print();
  }

  function handleDownloadHtml() {
    const html = buildShortProposalHtml({
      leadName: displayName,
      plan: plan as "M1" | "M2",
      pagos,
      hasPagos,
      garantia,
    });
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `propuesta-${plan.toLowerCase()}${hasLeadName ? "-" + slugify(displayName) : ""}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <div className="fbg-root">
      <style>{`
        .fbg-root {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          display: flex;
          min-height: 640px;
          background: #EDE7D9;
          border-radius: 14px;
          overflow: hidden;
        }
        @media (max-width: 900px) {
          .fbg-root { flex-direction: column; min-height: 0; }
          .fbg-panel { width: 100% !important; border-right: none !important; border-bottom: 1px solid #E4DECE; }
        }
        .fbg-panel {
          width: 320px;
          flex-shrink: 0;
          background: #FBF9F3;
          padding: 26px 22px;
          box-sizing: border-box;
          border-right: 1px solid #E4DECE;
          overflow-y: auto;
        }
        .fbg-eyebrow { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #8A6A2E; font-weight: 600; margin: 0 0 4px; }
        .fbg-panel h1 { font-family: 'Fraunces', Georgia, serif; font-size: 19px; font-weight: 600; color: #12171F; margin: 0 0 22px; }
        .fbg-field { margin-bottom: 15px; }
        .fbg-field label { display: block; font-size: 12px; font-weight: 600; color: #4B5563; margin-bottom: 6px; }
        .fbg-field input[type="text"], .fbg-field input[type="date"], .fbg-field input[type="time"], .fbg-field textarea, .fbg-field select {
          width: 100%; box-sizing: border-box; border: 1px solid #E4DECE; border-radius: 8px;
          padding: 9px 10px; font-size: 13px; font-family: inherit; background: #FFFFFF; color: #12171F;
        }
        .fbg-field input[type="text"]:focus, .fbg-field input[type="date"]:focus, .fbg-field input[type="time"]:focus, .fbg-field textarea:focus, .fbg-field select:focus {
          outline: 2px solid #B08A3E; outline-offset: 1px; border-color: #B08A3E;
        }
        .fbg-field textarea { min-height: 54px; resize: vertical; }
        .fbg-daterow { display: flex; gap: 10px; }
        .fbg-daterow > div { flex: 1; }
        .fbg-field textarea.tall { min-height: 120px; }
        .fbg-modetoggle, .fbg-plantoggle { display: flex; gap: 8px; }
        .fbg-modetoggle { margin-bottom: 20px; }
        .fbg-modetoggle button, .fbg-plantoggle button {
          flex: 1; padding: 8px 0; border-radius: 8px; border: 1px solid #E4DECE;
          background: #FFFFFF; color: #4B5563; font-size: 13px; font-weight: 600; cursor: pointer;
        }
        .fbg-modetoggle button.active, .fbg-plantoggle button.active { background: #12171F; border-color: #12171F; color: #EAD9B4; }
        .fbg-modetoggle button:focus-visible, .fbg-plantoggle button:focus-visible { outline: 2px solid #B08A3E; outline-offset: 2px; }
        .fbg-divider { border: none; border-top: 1px solid #E4DECE; margin: 4px 0 18px; }
        .fbg-group-label { font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase; color: #8A6A2E; font-weight: 600; margin: 0 0 14px; }
        .fbg-genbox { background: #12171F; border-radius: 10px; padding: 16px; margin-bottom: 18px; }
        .fbg-genbox label { color: #EAD9B4; }
        .fbg-genbox textarea { background: #1E2530; border: 1px solid #2E3542; color: #F4EFE4; }
        .fbg-genbox textarea::placeholder { color: #7A828F; }
        .fbg-genbtn { width: 100%; margin-top: 10px; padding: 10px 0; border-radius: 8px; border: none; background: #B08A3E; color: #12171F; font-size: 13px; font-weight: 600; cursor: pointer; }
        .fbg-genbtn:disabled { opacity: 0.6; cursor: default; }
        .fbg-genbtn:focus-visible { outline: 2px solid #EAD9B4; outline-offset: 2px; }
        .fbg-gennote { font-size: 11px; color: #9AA1AC; margin: 10px 0 0; line-height: 1.5; }
        .fbg-generror { font-size: 12px; color: #F0997B; margin: 8px 0 0; }
        .fbg-draft-banner { background: #FAEEDA; border: 1px solid #EF9F27; border-radius: 8px; padding: 10px 12px; font-size: 12px; color: #854F0B; margin-bottom: 16px; line-height: 1.5; }
        .fbg-checkrow { display: flex; align-items: center; gap: 8px; }
        .fbg-checkrow label { margin: 0; font-size: 12px; font-weight: 600; color: #4B5563; }
        .fbg-btnrow { display: flex; flex-direction: column; gap: 8px; margin-top: 4px; }
        .fbg-pdfbtn, .fbg-copybtn, .fbg-htmlbtn { width: 100%; padding: 11px 0; border-radius: 8px; border: none; font-size: 13px; font-weight: 600; cursor: pointer; }
        .fbg-pdfbtn { background: #12171F; color: #EAD9B4; }
        .fbg-pdfbtn:focus-visible { outline: 2px solid #B08A3E; outline-offset: 2px; }
        .fbg-copybtn { background: #B08A3E; color: #FBF9F3; }
        .fbg-copybtn:focus-visible { outline: 2px solid #12171F; outline-offset: 2px; }
        .fbg-copybtn.copied { background: #4F7A52; color: #FFFFFF; }
        .fbg-htmlbtn { background: #FFFFFF; color: #12171F; border: 1px solid #E4DECE !important; }
        .fbg-htmlbtn:focus-visible { outline: 2px solid #B08A3E; outline-offset: 2px; }
        .fbg-hint { font-size: 11px; color: #8A6A2E; margin: 8px 0 0; line-height: 1.5; }

        .fbg-preview { flex: 1; background: #E4DECE; padding: 28px; box-sizing: border-box; overflow-y: auto; }
        .fbg-page {
          max-width: 640px; margin: 0 auto; background: #FDFBF6; border: 1px solid #E4DECE;
          border-radius: 4px; padding: 48px 52px 52px; box-sizing: border-box; color: #12171F;
          position: relative;
        }
        .fbg-ribbon {
          position: absolute; top: 16px; right: -6px; background: #EF9F27; color: #412402;
          font-size: 10px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase;
          padding: 5px 12px; border-radius: 3px;
        }
        .fbg-brand { font-family: 'Fraunces', Georgia, serif; font-size: 22px; font-weight: 600; color: #12171F; margin: 0; }
        .fbg-brand-sub { font-size: 10px; letter-spacing: 0.12em; text-transform: uppercase; color: #8A6A2E; font-weight: 600; margin: 2px 0 14px; }
        .fbg-watermark { position: absolute; top: 20px; right: 20px; width: 34px; height: auto; opacity: 0.08; pointer-events: none; }
        .fbg-para-line { font-size: 12.5px; color: #8A6A2E; margin: 0; }
        .fbg-rule { border: none; border-top: 1px solid #E4DECE; margin: 18px 0 32px; }
        .fbg-hola { font-size: 13px; letter-spacing: 0.04em; text-transform: uppercase; color: #8A6A2E; font-weight: 600; margin: 0 0 10px; }
        .fbg-page h2 { font-family: 'Fraunces', Georgia, serif; font-size: 30px; line-height: 1.28; font-weight: 600; color: #12171F; margin: 0 0 10px; }
        .fbg-inversion { font-size: 15px; font-weight: 600; color: #8A6A2E; margin: 0 0 12px; }
        .fbg-plansub { font-size: 14px; color: #4B5563; line-height: 1.7; margin: 0 0 34px; max-width: 480px; }

        .fbg-resumen-title { font-family: 'Fraunces', Georgia, serif; font-size: 17px; font-weight: 600; color: #12171F; margin: 0 0 4px; }
        .fbg-resumen-sub { font-size: 13px; color: #4B5563; margin: 0 0 18px; }
        .fbg-incluye-principal { display: flex; flex-direction: column; gap: 10px; margin-bottom: 16px; }
        .fbg-incluye-big { background: #F2EEE3; border-radius: 10px; padding: 16px 20px; break-inside: avoid; }
        .fbg-incluye-big-title { font-size: 15px; font-weight: 600; color: #12171F; margin: 0 0 5px; }
        .fbg-incluye-big-detail { font-size: 13px; color: #4B5563; line-height: 1.6; margin: 0; }
        .fbg-incluye-secundario { list-style: none; margin: 0 0 40px; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .fbg-incluye-small { background: #F2EEE3; border-radius: 10px; padding: 14px 15px; break-inside: avoid; }
        .fbg-incluye-small-title { font-size: 13px; font-weight: 600; color: #12171F; margin: 0 0 4px; }
        .fbg-incluye-small-detail { font-size: 12px; color: #4B5563; line-height: 1.5; margin: 0; }

        .fbg-fases { display: flex; flex-direction: column; }
        .fbg-fase-item { display: flex; gap: 16px; padding-bottom: 18px; margin-bottom: 18px; border-bottom: 1px solid #E4DECE; break-inside: avoid; }
        .fbg-fase-item:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
        .fbg-fase-num { font-family: 'Fraunces', Georgia, serif; font-size: 20px; font-weight: 600; color: #B08A3E; margin: 0; min-width: 30px; }
        .fbg-fase-periodo { font-size: 10.5px; letter-spacing: 0.06em; text-transform: uppercase; color: #8A6A2E; font-weight: 600; margin: 2px 0 4px; }
        .fbg-fase-title { font-size: 14px; font-weight: 600; color: #12171F; margin: 0 0 4px; }
        .fbg-fase-detail { font-size: 13px; color: #4B5563; line-height: 1.6; margin: 0; }

        .fbg-section { margin-bottom: 28px; break-inside: avoid; }
        .fbg-inter-block { margin-bottom: 20px; }
        .fbg-inter-block:last-child { margin-bottom: 0; }
        .fbg-inter-block-title { font-size: 14px; font-weight: 600; color: #12171F; margin: 0 0 4px; }
        .fbg-inter-block-intro { font-size: 12.5px; color: #8A6A2E; margin: 0 0 12px; font-style: italic; }
        .fbg-section-title {
          font-family: 'Fraunces', Georgia, serif; font-size: 15px; font-weight: 600; color: #12171F;
          margin: 0 0 6px; padding-bottom: 8px; border-bottom: 1px solid #E4DECE;
        }
        .fbg-section-intro { font-size: 12.5px; color: #8A6A2E; margin: 10px 0 16px; font-style: italic; }

        .fbg-modgrid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; }
        .fbg-modcard { border: 1px solid #E4DECE; border-radius: 8px; padding: 12px 13px; break-inside: avoid; }
        .fbg-modtitle { font-size: 13px; font-weight: 600; color: #12171F; margin: 0 0 3px; }
        .fbg-moddetail { font-size: 12px; color: #4B5563; line-height: 1.55; margin: 0; }

        .fbg-diag-item { padding-bottom: 16px; margin-bottom: 16px; border-bottom: 1px solid #E4DECE; break-inside: avoid; }
        .fbg-diag-item:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
        .fbg-diag-title { font-size: 15px; font-weight: 600; color: #12171F; margin: 0 0 6px; }
        .fbg-diag-body { font-size: 13px; color: #4B5563; line-height: 1.65; margin: 0 0 6px; }
        .fbg-diag-quote { font-family: 'Fraunces', Georgia, serif; font-size: 14px; font-style: italic; color: #8A6A2E; margin: 8px 0 0; padding-left: 14px; border-left: 2px solid #B08A3E; line-height: 1.55; }
        .fbg-diag-highlight { font-size: 13px; font-weight: 600; color: #B08A3E; margin: 6px 0 0; }

        .fbg-caso-item { padding-bottom: 16px; margin-bottom: 16px; border-bottom: 1px solid #E4DECE; break-inside: avoid; }
        .fbg-caso-item:last-child { border-bottom: none; margin-bottom: 0; padding-bottom: 0; }
        .fbg-caso-title { font-size: 14px; font-weight: 600; color: #12171F; margin: 0 0 5px; }
        .fbg-caso-body { font-size: 13px; color: #4B5563; line-height: 1.6; margin: 0 0 5px; }

        .fbg-pagos-box { font-size: 14px; line-height: 1.7; color: #12171F; background: #F2EEE3; border: 1px solid #E4DECE; border-radius: 8px; padding: 16px 18px; white-space: pre-wrap; }

        .fbg-garantia-box { background: #F2EEE3; border: 1px solid #E4DECE; border-radius: 8px; padding: 20px; }
        .fbg-garantia-box p { margin: 0; font-size: 13px; line-height: 1.75; color: #12171F; }
        .fbg-garantia-aclaracion { margin: 12px 0 0 !important; font-size: 12px; color: #8A6A2E; font-style: italic; }

        .fbg-faq-item { border-bottom: 1px solid #E4DECE; padding: 14px 0; }
        .fbg-faq-item:last-child { border-bottom: none; }
        .fbg-faq-q { font-size: 14px; font-weight: 600; color: #12171F; margin: 0 0 5px; }
        .fbg-faq-a { font-size: 13px; color: #4B5563; margin: 0; line-height: 1.65; }

        .fbg-proximos-box { border: 1px solid #E4DECE; border-radius: 8px; padding: 16px 18px; background: #FDFBF6; }
        .fbg-proximos-box p { margin: 0; font-size: 14px; color: #12171F; font-weight: 500; }
        .fbg-proximos-tipo { font-size: 15px; font-weight: 600; color: #12171F; margin: 0 0 4px !important; }
        .fbg-proximos-fecha { font-size: 13px; font-weight: 600; color: #B08A3E; margin: 0 !important; }

        .fbg-nota-box { background: #12171F; border-radius: 10px; padding: 24px 26px; }
        .fbg-nota-label { font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; color: #B08A3E; font-weight: 600; margin: 0 0 10px; }
        .fbg-nota-text { font-family: 'Fraunces', Georgia, serif; font-size: 16px; line-height: 1.55; color: #FDFBF6; margin: 0; font-style: italic; }

        .fbg-footer { margin-top: 40px; padding-top: 22px; border-top: 1px solid #E4DECE; text-align: center; }
        .fbg-cta { font-family: 'Fraunces', Georgia, serif; font-size: 18px; font-weight: 600; color: #12171F; margin: 0 0 8px; }
        .fbg-signature-name { font-size: 14px; font-weight: 600; color: #12171F; margin: 20px 0 0; }
        .fbg-signature-email { font-size: 12.5px; color: #8A6A2E; margin: 3px 0 0; }

        @media print {
          .fbg-panel { display: none !important; }
          .fbg-ribbon { display: none !important; }
          .fbg-root { display: block; background: #fff; border-radius: 0; min-height: 0; }
          .fbg-preview { background: #fff; padding: 0; overflow: visible; }
          .fbg-page { border: none; border-radius: 0; max-width: none; padding: 0; }
          @page { margin: 1.6cm; }
        }
      `}</style>

      <div className="fbg-panel">
        <p className="fbg-eyebrow">Founders BS</p>
        <h1>Generador de propuesta</h1>

        <div className="fbg-modetoggle" role="group" aria-label="Modo de propuesta">
          <button type="button" className={modo === "generica" ? "active" : ""} onClick={() => setModo("generica")} aria-pressed={modo === "generica"}>Genérica</button>
          <button type="button" className={modo === "intermedia" ? "active" : ""} onClick={() => setModo("intermedia")} aria-pressed={modo === "intermedia"}>Intermedia</button>
          <button type="button" className={modo === "personalizada" ? "active" : ""} onClick={() => setModo("personalizada")} aria-pressed={modo === "personalizada"}>Personalizada</button>
        </div>

        {esPerso && esBorrador && (
          <div className="fbg-draft-banner">
            Borrador generado por Claude. Leé y ajustá el texto antes de enviarlo — el aviso de borrador no aparece en el PDF.
          </div>
        )}

        <div className="fbg-field">
          <label htmlFor="fbg-lead">Nombre del lead</label>
          <input id="fbg-lead" type="text" value={leadName} onChange={(e) => setLeadName(e.target.value)} placeholder="Ej: Verónica" />
        </div>

        {esPerso && (
          <div className="fbg-field">
            <label htmlFor="fbg-ubic">Ubicación (opcional)</label>
            <input id="fbg-ubic" type="text" value={ubicacion} onChange={(e) => setUbicacion(e.target.value)} placeholder="Ej: Concordia, Entre Ríos" />
          </div>
        )}

        <div className="fbg-field">
          <label>Plan</label>
          <div className="fbg-plantoggle" role="group" aria-label="Elegir plan">
            <button type="button" className={plan === "M1" ? "active" : ""} onClick={() => setPlan("M1")} aria-pressed={plan === "M1"}>M1</button>
            <button type="button" className={plan === "M2" ? "active" : ""} onClick={() => setPlan("M2")} aria-pressed={plan === "M2"}>M2</button>
          </div>
        </div>

        {esPerso && (
          <>
            <hr className="fbg-divider" />
            <p className="fbg-group-label">Parte personalizada</p>

            <div className="fbg-genbox">
              <div className="fbg-field" style={{ marginBottom: 0 }}>
                <label htmlFor="fbg-transcript">Transcripción de la llamada</label>
                <textarea id="fbg-transcript" className="tall" value={transcript} onChange={(e) => setTranscript(e.target.value)} placeholder="Pegá acá la transcripción completa de la llamada con el lead." />
              </div>
              <button type="button" className="fbg-genbtn" onClick={generarConClaude} disabled={generating}>
                {generating ? "Generando con Claude…" : "Generar texto con Claude"}
              </button>
              {genError && <p className="fbg-generror">{genError}</p>}
              <p className="fbg-gennote">Claude completa titular, diagnóstico, casos y nota a partir de la transcripción. Revisá y editá todo antes de enviar.</p>
            </div>

            <div className="fbg-field">
              <label htmlFor="fbg-titular">Titular de diagnóstico</label>
              <textarea id="fbg-titular" value={titular} onChange={(e) => setTitular(e.target.value)} placeholder={PH_TITULAR} />
            </div>

            <div className="fbg-field">
              <label htmlFor="fbg-diag">Diagnóstico (los bloques)</label>
              <textarea id="fbg-diag" className="tall" value={diagnostico} onChange={(e) => setDiagnostico(e.target.value)} placeholder={"Título del bloque\nDescripción.\n\"Cita del lead\"\n\n(bloques separados por línea en blanco)"} />
            </div>

            <div className="fbg-field">
              <label htmlFor="fbg-casos">Casos / perfiles similares</label>
              <textarea id="fbg-casos" className="tall" value={casos} onChange={(e) => setCasos(e.target.value)} placeholder={"Claude los completa si los mencionaste en la llamada.\nSi no, pegalos desde la biblioteca de clientes.\n\nNombre — Rol\nDescripción del caso.\n→ Dato destacado"} />
            </div>

            <div className="fbg-field">
              <label htmlFor="fbg-nota">Nota personal de cierre</label>
              <textarea id="fbg-nota" value={notaPersonal} onChange={(e) => setNotaPersonal(e.target.value)} placeholder={PH_NOTA} />
            </div>
            <hr className="fbg-divider" />
          </>
        )}

        <div className="fbg-field">
          <label htmlFor="fbg-pagos">Plan de pagos ofrecido</label>
          <textarea id="fbg-pagos" value={paymentPlan} onChange={(e) => setPaymentPlan(e.target.value)} placeholder={`Ej: Seña de USD 500 + 3 cuotas de USD 1.000 (total ${INVERSION[plan]})`} />
        </div>

        <div className="fbg-field fbg-checkrow">
          <input id="fbg-garantia" type="checkbox" checked={garantia} onChange={(e) => setGarantia(e.target.checked)} />
          <label htmlFor="fbg-garantia">Incluye garantía Cláusula 7</label>
        </div>

        <div className="fbg-field">
          <label htmlFor="fbg-proximo-tipo">Próximo paso</label>
          <select id="fbg-proximo-tipo" value={stepType} onChange={(e) => setStepType(e.target.value)}>
            <option value="">Seleccionar…</option>
            {STEP_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        {stepType === "otro" && (
          <div className="fbg-field">
            <label htmlFor="fbg-proximo-custom">Detalle del paso</label>
            <input id="fbg-proximo-custom" type="text" value={stepCustom} onChange={(e) => setStepCustom(e.target.value)} placeholder="Ej: Videollamada de cierre" />
          </div>
        )}

        <div className="fbg-field fbg-daterow">
          <div>
            <label htmlFor="fbg-proximo-fecha">Fecha</label>
            <input id="fbg-proximo-fecha" type="date" value={stepDate} onChange={(e) => setStepDate(e.target.value)} />
          </div>
          <div>
            <label htmlFor="fbg-proximo-hora">Hora</label>
            <input id="fbg-proximo-hora" type="time" value={stepTime} onChange={(e) => setStepTime(e.target.value)} />
          </div>
        </div>

        <div className="fbg-field">
          <label htmlFor="fbg-closer">Tu nombre (closer)</label>
          <input id="fbg-closer" type="text" value={closerName} onChange={(e) => setCloserName(e.target.value)} placeholder="Ej: Braian" />
        </div>

        <div className="fbg-field">
          <label htmlFor="fbg-closeremail">Tu mail (opcional)</label>
          <input id="fbg-closeremail" type="text" value={closerEmail} onChange={(e) => setCloserEmail(e.target.value)} placeholder="Ej: braian@foundersbs.com" />
        </div>

        <div className="fbg-btnrow">
          <button type="button" className="fbg-pdfbtn" onClick={handleDownloadPdf}>Descargar PDF</button>
          <button type="button" className={"fbg-copybtn" + (copied ? " copied" : "")} onClick={handleCopy}>
            {copied ? "Copiado" : "Copiar como texto"}
          </button>
          <button type="button" className="fbg-htmlbtn" onClick={handleDownloadHtml}>Descargar HTML (landing)</button>
        </div>
        <p className="fbg-hint">"Descargar PDF" abre el diálogo de impresión — elegí "Guardar como PDF" como destino.</p>
        <p className="fbg-hint">"Descargar HTML" genera una página lista para subir a Netlify (arrastrala a app.netlify.com/drop). Usa nombre, plan de pagos y garantía cargados arriba.</p>
      </div>

      <div className="fbg-preview">
        <div className="fbg-page">
          {esPerso && esBorrador && <span className="fbg-ribbon">Borrador</span>}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" alt="" aria-hidden="true" className="fbg-watermark" />
          <p className="fbg-brand">Founders BS</p>
          <p className="fbg-brand-sub">Propuesta</p>
          <p className="fbg-para-line">{hasLeadName && `Preparado para ${displayName}${esPerso && ubicacion.trim() ? " · " + ubicacion.trim() : ""} · `}{fmtLong(today)}</p>
          <hr className="fbg-rule" />

          <p className="fbg-hola">Plan {plan} · {DURACION[plan]}</p>
          <h2>{dispTitular}</h2>
          <p className="fbg-inversion">Inversión total: {INVERSION[plan]}</p>
          <p className="fbg-plansub">{DESCRIPCION_PLAN[plan]}</p>

          {esPerso && (
            <div className="fbg-section">
              <p className="fbg-section-title">Lo que está frenando el siguiente paso</p>
              {diagBlocks.map((b, i) => (
                <div className="fbg-diag-item" key={i}>
                  <p className="fbg-diag-title">{b.title}</p>
                  {b.rest.map((r, j) =>
                    r.isQuote ? (
                      <p className="fbg-diag-quote" key={j}>{r.text}</p>
                    ) : r.isHighlight ? (
                      <p className="fbg-diag-highlight" key={j}>→ {r.text}</p>
                    ) : (
                      <p className="fbg-diag-body" key={j}>{r.text}</p>
                    )
                  )}
                </div>
              ))}
            </div>
          )}

          <div className="fbg-section">
            <p className="fbg-resumen-title">Qué incluye el programa</p>
            <p className="fbg-resumen-sub">Después de {DURACION[plan]}, esto es lo que te llevás.</p>
            {esInter ? (
              <>
                <div className="fbg-inter-block">
                  <p className="fbg-inter-block-title">Sesiones con tu coach</p>
                  <p className="fbg-inter-block-intro">Sesiones 1:1 ilimitadas con tu coach de negocios, coordinadas a medida que avanza tu proceso.</p>
                  <div className="fbg-modgrid">
                    {SESIONES.map((s, i) => (
                      <div className="fbg-modcard" key={i}>
                        <p className="fbg-modtitle">{s.title}</p>
                        <p className="fbg-moddetail">{s.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="fbg-inter-block">
                  <p className="fbg-inter-block-title">Mentorías especializadas</p>
                  <p className="fbg-inter-block-intro">Espacios en vivo por área, todos los días de la semana, además de tu coach asignado.</p>
                  <div className="fbg-modgrid">
                    {MENTORIAS.map((m, i) => (
                      <div className="fbg-modcard" key={i}>
                        <p className="fbg-modtitle">{m.title}</p>
                        <p className="fbg-moddetail">{m.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="fbg-inter-block">
                  <p className="fbg-inter-block-title">Todo lo que construimos con vos</p>
                  <p className="fbg-inter-block-intro">Las áreas de trabajo que se atienden en simultáneo durante todo el programa.</p>
                  <div className="fbg-modgrid">
                    {CONSTRUCCION.map((m, i) => (
                      <div className="fbg-modcard" key={i}>
                        <p className="fbg-modtitle">{m.title}</p>
                        <p className="fbg-moddetail">{m.detail}</p>
                      </div>
                    ))}
                    {plan === "M2" && (
                      <div className="fbg-modcard">
                        <p className="fbg-modtitle">{CONSTRUCCION_M2_EXTRA.title}</p>
                        <p className="fbg-moddetail">{CONSTRUCCION_M2_EXTRA.detail}</p>
                      </div>
                    )}
                  </div>
                </div>
                <ul className="fbg-incluye-secundario">
                  {INCLUYE_EXTRAS.map((r, i) => (
                    <li className="fbg-incluye-small" key={i}>
                      <p className="fbg-incluye-small-title">{r.title}</p>
                      <p className="fbg-incluye-small-detail">{r.detail}</p>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <div className="fbg-incluye-principal">
                  {INCLUYE_PRINCIPAL.map((r, i) => (
                    <div className="fbg-incluye-big" key={i}>
                      <p className="fbg-incluye-big-title">{r.title}</p>
                      <p className="fbg-incluye-big-detail">{r.detail}</p>
                    </div>
                  ))}
                </div>
                <ul className="fbg-incluye-secundario">
                  {INCLUYE_EXTRAS.map((r, i) => (
                    <li className="fbg-incluye-small" key={i}>
                      <p className="fbg-incluye-small-title">{r.title}</p>
                      <p className="fbg-incluye-small-detail">{r.detail}</p>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="fbg-section">
            <p className="fbg-section-title">Fases del programa</p>
            <div className="fbg-fases">
              {FASES_M1.map((f, i) => (
                <div className="fbg-fase-item" key={i}>
                  <p className="fbg-fase-num">{f.n}</p>
                  <div>
                    <p className="fbg-fase-periodo">{f.periodo}</p>
                    <p className="fbg-fase-title">{f.title}</p>
                    <p className="fbg-fase-detail">{f.detail}</p>
                  </div>
                </div>
              ))}
              {plan === "M2" && (
                <div className="fbg-fase-item">
                  <p className="fbg-fase-num">{FASE_M2_EXTRA.n}</p>
                  <div>
                    <p className="fbg-fase-periodo">{FASE_M2_EXTRA.periodo}</p>
                    <p className="fbg-fase-title">{FASE_M2_EXTRA.title}</p>
                    <p className="fbg-fase-detail">{FASE_M2_EXTRA.detail}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {hasPagos && (
            <div className="fbg-section">
              <p className="fbg-section-title">Plan de pagos</p>
              <p className="fbg-pagos-box">{pagos}</p>
            </div>
          )}

          {esInter && (
            <div className="fbg-section">
              <p className="fbg-section-title">Preguntas frecuentes</p>
              {FAQ.map((f, i) => (
                <div className="fbg-faq-item" key={i}>
                  <p className="fbg-faq-q">{f.q}</p>
                  <p className="fbg-faq-a">{f.a}</p>
                </div>
              ))}
            </div>
          )}

          {esPerso && casoBlocks.length > 0 && (
            <div className="fbg-section">
              <p className="fbg-section-title">Perfiles que ya recorrieron el camino</p>
              {casoBlocks.map((b, i) => (
                <div className="fbg-caso-item" key={i}>
                  <p className="fbg-caso-title">{b.title}</p>
                  {b.rest.map((r, j) =>
                    r.isHighlight ? (
                      <p className="fbg-diag-highlight" key={j}>→ {r.text}</p>
                    ) : (
                      <p className="fbg-caso-body" key={j}>{r.text}</p>
                    )
                  )}
                </div>
              ))}
            </div>
          )}

          {hasProximoPaso && (
            <div className="fbg-section">
              <p className="fbg-section-title">Próximos pasos</p>
              <div className="fbg-proximos-box">
                <p className="fbg-proximos-tipo">{stepLabel}</p>
                <p className="fbg-proximos-fecha">{stepDateTimeText}</p>
              </div>
            </div>
          )}

          {esPerso && (
            <div className="fbg-section">
              <div className="fbg-nota-box">
                <p className="fbg-nota-label">{hasLeadName ? `Para ${displayName}` : "Nota"}</p>
                <p className="fbg-nota-text">{dispNota}</p>
              </div>
            </div>
          )}

          {garantia && (
            <div className="fbg-section">
              <p className="fbg-section-title">Garantía — Cláusula 7</p>
              <div className="fbg-garantia-box">
                <p>{GARANTIA_TEXTO}</p>
              </div>
            </div>
          )}

          <div className="fbg-footer">
            <p className="fbg-cta">Cualquier duda, estoy a un mensaje de distancia.</p>
            {hasCloserName && <p className="fbg-signature-name">{displayCloser}</p>}
            {closerEmail.trim() && <p className="fbg-signature-email">{closerEmail.trim()}</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
