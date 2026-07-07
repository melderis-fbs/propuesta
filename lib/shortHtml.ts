type Plan = "M1" | "M2";

type ShortHtmlInput = {
  leadName: string;
  plan: Plan;
  pagos: string;
  hasPagos: boolean;
  garantia: boolean;
};

type Pillar = { title: string; detail: string };
type Fase = { title: string; pill: string; detail: string };

const FASES: Fase[] = [
  { title: "Investigación y base del sistema", pill: "Semanas 1–2", detail: "Profundizamos en tu perfil, tus casos de éxito y cómo comunica su necesidad tu cliente ideal. Definimos el nicho y armamos la oferta empaquetada: nombre, promesa y precio que se explican solos." },
  { title: "Contenido, perfil y posicionamiento", pill: "Semana 3", detail: "El equipo produce el primer lote de contenido adaptado a tu nicho y tu estilo. Armamos tu perfil y el lead magnet que filtra al cliente ideal antes de la reunión." },
  { title: "Primeras conversaciones y cierre", pill: "Semanas 4–5", detail: "Con el contenido activo llegan las primeras consultas calificadas. Refinamos el guion de cierre adaptado a tu forma natural de vender. Tu coach está disponible en tiempo real en tus primeras llamadas." },
  { title: "Escalado y autonomía", pill: "Meses 2–4", detail: "Con el sistema probado, amplificamos con publicidad mínima. Al cuarto mes manejás el sistema con autonomía, con criterio para bajarlo a un equipo si lo decidís." },
];

const EXTRAS: Pillar[] = [
  { title: "Plataforma completa", detail: "Todo el material de Founders disponible desde el día 1." },
  { title: "Comunidad", detail: "Profesionales en crecimiento, activa todos los días." },
  { title: "Recursos y trackers", detail: "Materiales y plantillas del programa, listos para usar." },
];

const PILLARS_BASE: Pillar[] = [
  { title: "Acompañamiento con tu coach", detail: "Coach de negocios asignado y sesiones 1:1 ilimitadas, con canal de Telegram directo. Respuesta garantizada en menos de 24 hs, sin esperas ni intermediarios." },
  { title: "Mentorías especializadas", detail: "Acceso a mentores por área — contenido, ventas, anuncios, prospección y mentalidad — con espacios de consulta en vivo todos los días de la semana." },
  { title: "Done-for-you: los entregables que quedan", detail: "Todo lo que se construye — nicho, metodología, oferta, contenido, scripts y trackers — queda documentado y es tuyo. Al terminar salís con el sistema instalado, no con dependencia de nosotros." },
];

const VICKY_PILLAR: Pillar = {
  title: "Acceso directo a Vicky",
  detail: "Canal 1:1 en Telegram y Q&A quincenales en vivo con Vicky, durante los 6 meses del programa, para las decisiones estratégicas de mayor nivel.",
};

const PLAN_CONTENT: Record<Plan, {
  eyebrow: string;
  heroAccent: string;
  heroSub: string;
  heroPrice: string;
  pillars: Pillar[];
  inversionPrefix: string;
  inversionAccent: string;
  price: string;
  priceNote: string;
}> = {
  M1: {
    eyebrow: "Propuesta · Plan M1",
    heroAccent: "funcionando en 4 meses.",
    heroSub: "Sistema funcionando y primeros ingresos predecibles antes de que terminen los 4 meses. Sin perseguir clientes. Sin empezar de cero cada mes.",
    heroPrice: "Inversión total: USD 3.500",
    pillars: PILLARS_BASE,
    inversionPrefix: "Plan M1",
    inversionAccent: "cuatro meses.",
    price: "USD 3.500",
    priceNote: "Programa de 4 meses · Founders BS",
  },
  M2: {
    eyebrow: "Propuesta · Plan M2",
    heroAccent: "funcionando en 6 meses.",
    heroSub: "Todo el M1, más dos meses adicionales y acceso directo a Vicky para escalar con decisiones estratégicas de mayor nivel. Sin perseguir clientes. Sin empezar de cero cada mes.",
    heroPrice: "Inversión total: USD 6.500",
    pillars: [...PILLARS_BASE, VICKY_PILLAR],
    inversionPrefix: "Plan M2",
    inversionAccent: "seis meses.",
    price: "USD 6.500",
    priceNote: "Programa de 6 meses · Founders BS",
  },
};

const GARANTIA_TEXTO =
  "Si al terminar el programa no recuperaste la inversión, seguimos acompañándote sin costo hasta que lo hagas, hasta 4 meses extra. Está firmado en el contrato desde el día uno.";

function esc(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function slugify(s: string) {
  return s
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function buildShortProposalHtml({ leadName, plan, pagos, hasPagos, garantia }: ShortHtmlInput) {
  const c = PLAN_CONTENT[plan];
  const name = leadName.trim();

  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Founders BS — Propuesta${name ? " — " + esc(name) : ""}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..600;1,9..144,300..600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<style>
  :root{
    --dark:#0a0a0a;
    --dark-2:#050505;
    --cream:#ece6d9;
    --cream-2:#f2ede2;
    --gold:#c79a3b;
    --gold-soft:#b89230;
    --ink:#1a1510;
    --offwhite:#f4efe6;
    --muted-dark:#9b9388;
    --muted-cream:#6f685c;
    --card:#fbf9f4;
    --card-border:#e2dccd;
  }
  *{margin:0;padding:0;box-sizing:border-box;}
  html{scroll-behavior:smooth;}
  body{font-family:'Inter',sans-serif;color:var(--ink);background:var(--cream);-webkit-font-smoothing:antialiased;}

  .section{padding:120px 8vw;position:relative;overflow:hidden;}
  .section-dark{background:var(--dark);color:var(--offwhite);}
  .section-dark::before{
    content:'';position:absolute;inset:0;pointer-events:none;
    background-image:linear-gradient(rgba(255,255,255,.028) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.028) 1px,transparent 1px);
    background-size:150px 150px;
  }
  .section-cream{background:var(--cream);color:var(--ink);}
  .inner{max-width:1180px;margin:0 auto;position:relative;z-index:1;}

  .eyebrow{font-size:12px;letter-spacing:.22em;text-transform:uppercase;color:var(--gold-soft);font-weight:600;margin-bottom:26px;}
  .eyebrow.dash::before{content:'— ';}

  h1{font-family:'Fraunces',serif;font-weight:400;font-size:clamp(48px,8vw,116px);line-height:1.02;letter-spacing:-.01em;}
  h1 .accent{color:var(--gold);font-style:italic;display:block;}
  h2{font-family:'Fraunces',serif;font-weight:400;font-size:clamp(34px,5vw,60px);line-height:1.08;letter-spacing:-.01em;color:inherit;}
  h2 .accent{color:var(--gold);font-style:italic;}

  .hero-line{width:70px;height:2px;background:var(--gold);margin:38px 0 34px;}
  .hero-sub{font-size:clamp(15px,1.4vw,18px);line-height:1.7;color:var(--muted-dark);max-width:560px;}
  .hero-meta{margin-top:26px;font-size:14px;color:var(--muted-dark);}
  .hero-price{margin-top:10px;font-family:'Fraunces',serif;font-size:22px;color:var(--gold);}
  .hero-foot{display:flex;justify-content:space-between;align-items:flex-end;margin-top:90px;padding-top:26px;border-top:1px solid rgba(255,255,255,.09);}
  .hero-foot .brand{font-family:'Fraunces',serif;font-size:20px;color:var(--gold);}
  .hero-foot .tag{font-family:'Fraunces',serif;font-style:italic;font-size:14px;color:var(--muted-dark);}

  .lead-in{font-size:clamp(15px,1.5vw,18px);line-height:1.75;color:var(--muted-cream);max-width:620px;margin-top:20px;}
  .section-dark .lead-in{color:var(--muted-dark);}

  .pillars{display:grid;grid-template-columns:1fr;gap:16px;margin-top:52px;}
  .pillar{background:var(--card);border:1px solid var(--card-border);border-radius:4px;padding:34px 38px;display:flex;gap:30px;align-items:flex-start;}
  .pillar .num{font-family:'Fraunces',serif;font-size:34px;color:#d8cdb4;line-height:1;flex-shrink:0;min-width:46px;}
  .pillar .p-title{font-family:'Fraunces',serif;font-size:22px;color:var(--ink);margin-bottom:9px;}
  .pillar .p-detail{font-size:14.5px;line-height:1.7;color:var(--muted-cream);max-width:760px;}

  .extras{display:flex;flex-direction:column;gap:12px;margin-top:18px;}
  .extra{background:var(--card);border:1px solid var(--card-border);border-radius:4px;padding:20px 30px;display:flex;align-items:baseline;gap:16px;flex-wrap:wrap;}
  .extra .e-title{font-family:'Fraunces',serif;font-size:18px;color:var(--ink);white-space:nowrap;}
  .extra .e-title::before{content:'';display:inline-block;width:6px;height:6px;border-radius:50%;background:var(--gold);margin-right:13px;transform:translateY(-2px);}
  .extra .e-detail{font-size:14px;line-height:1.6;color:var(--muted-cream);}

  .fases{margin-top:56px;}
  .fase{display:grid;grid-template-columns:90px 1fr;gap:20px;padding:34px 0;border-top:1px solid rgba(255,255,255,.1);}
  .fase:first-child{border-top:none;}
  .fase .f-num{font-family:'Fraunces',serif;font-size:40px;color:var(--gold);line-height:1;}
  .fase .f-head{display:flex;align-items:center;gap:16px;flex-wrap:wrap;margin-bottom:12px;}
  .fase .f-title{font-family:'Fraunces',serif;font-size:23px;color:var(--offwhite);}
  .fase .f-pill{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--gold);border:1px solid rgba(199,154,59,.4);background:rgba(199,154,59,.1);padding:5px 12px;border-radius:3px;font-weight:600;}
  .fase .f-detail{font-size:14.5px;line-height:1.75;color:var(--muted-dark);max-width:880px;}

  .price-big{font-family:'Fraunces',serif;font-size:clamp(40px,6vw,72px);color:var(--ink);margin:30px 0 6px;}
  .price-note{font-size:14px;color:var(--gold-soft);letter-spacing:.04em;}
  .box{background:var(--cream-2);border:1px solid var(--card-border);border-radius:4px;padding:26px 30px;margin-top:34px;}
  .box .box-label{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--gold-soft);font-weight:600;margin-bottom:10px;}
  .box .box-text{font-size:15px;line-height:1.7;color:var(--ink);white-space:pre-wrap;}

  .garantia{display:flex;gap:30px;align-items:flex-start;max-width:980px;}
  .lock{flex-shrink:0;width:52px;height:52px;border-radius:8px;background:rgba(199,154,59,.14);border:1px solid rgba(199,154,59,.4);display:flex;align-items:center;justify-content:center;}
  .lock svg{width:24px;height:24px;stroke:var(--gold);}
  .garantia h3{font-family:'Fraunces',serif;font-weight:400;font-size:26px;color:var(--offwhite);margin-bottom:12px;}
  .garantia p{font-size:14.5px;line-height:1.75;color:var(--muted-dark);}
  .foot-row{display:flex;justify-content:space-between;align-items:flex-end;margin-top:80px;padding-top:26px;border-top:1px solid rgba(255,255,255,.09);}
  .foot-row .brand{font-family:'Fraunces',serif;font-size:20px;color:var(--gold);}
  .foot-row .tag{font-family:'Fraunces',serif;font-style:italic;font-size:14px;color:var(--muted-dark);}

  .reveal{opacity:0;transform:translateY(26px);transition:opacity .8s cubic-bezier(.22,.61,.36,1),transform .8s cubic-bezier(.22,.61,.36,1);}
  .reveal.visible{opacity:1;transform:none;}

  @media(max-width:860px){
    .section{padding:76px 26px;}
    .pillar{flex-direction:column;gap:12px;padding:26px 24px;}
    .pillar .num{font-size:28px;}
    .fase{grid-template-columns:1fr;gap:8px;}
    .hero-foot,.foot-row{flex-direction:column;align-items:flex-start;gap:12px;}
  }
</style>
</head>
<body>

<section class="section section-dark">
  <div class="inner">
    <p class="eyebrow dash reveal">${esc(c.eyebrow)}</p>
    <h1 class="reveal">Tu sistema de captación<span class="accent">${esc(c.heroAccent)}</span></h1>
    <div class="hero-line reveal"></div>
    <p class="hero-sub reveal">${esc(c.heroSub)}</p>
    ${name ? `<p class="hero-meta reveal">Preparado para ${esc(name)}</p>` : ""}
    <p class="hero-price reveal">${esc(c.heroPrice)}</p>
    <div class="hero-foot reveal">
      <span class="brand">Founders BS</span>
      <span class="tag">Hay otra forma de hacer las cosas.</span>
    </div>
  </div>
</section>

<section class="section section-cream">
  <div class="inner">
    <p class="eyebrow reveal">Qué incluye</p>
    <h2 class="reveal">Todo lo que <span class="accent">te llevás.</span></h2>
    <p class="lead-in reveal">Después de ${plan === "M1" ? "4" : "6"} meses, esto es lo que te llevás con vos.</p>

    <div class="pillars">
      ${c.pillars
        .map(
          (p, i) => `<div class="pillar reveal">
        <span class="num">${String(i + 1).padStart(2, "0")}</span>
        <div>
          <p class="p-title">${esc(p.title)}</p>
          <p class="p-detail">${esc(p.detail)}</p>
        </div>
      </div>`
        )
        .join("\n      ")}
    </div>

    <div class="extras">
      ${EXTRAS.map((e) => `<div class="extra reveal"><span class="e-title">${esc(e.title)}</span><span class="e-detail">${esc(e.detail)}</span></div>`).join("\n      ")}
    </div>
  </div>
</section>

<section class="section section-dark">
  <div class="inner">
    <p class="eyebrow reveal">El proceso</p>
    <h2 class="reveal">Cómo se <span class="accent">construye todo.</span></h2>
    <p class="lead-in reveal">Cada etapa tiene un objetivo claro y un entregable concreto.</p>

    <div class="fases">
      ${FASES.map(
        (f, i) => `<div class="fase reveal">
        <span class="f-num">${String(i + 1).padStart(2, "0")}</span>
        <div>
          <div class="f-head"><span class="f-title">${esc(f.title)}</span><span class="f-pill">${esc(f.pill)}</span></div>
          <p class="f-detail">${esc(f.detail)}</p>
        </div>
      </div>`
      ).join("\n      ")}
    </div>
  </div>
</section>

<section class="section section-cream">
  <div class="inner">
    <p class="eyebrow reveal">Inversión</p>
    <h2 class="reveal">${esc(c.inversionPrefix)} — <span class="accent">${esc(c.inversionAccent)}</span></h2>
    <p class="price-big reveal">${esc(c.price)}</p>
    <p class="price-note reveal">${esc(c.priceNote)}</p>
    ${
      hasPagos
        ? `<div class="box reveal">
      <p class="box-label">Plan de pagos</p>
      <p class="box-text">${esc(pagos)}</p>
    </div>`
        : ""
    }
  </div>
</section>

<section class="section section-dark">
  <div class="inner">
    ${
      garantia
        ? `<div class="garantia reveal">
      <div class="lock">
        <svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>
      </div>
      <div>
        <h3>Garantía contractual — Cláusula 7</h3>
        <p>${esc(GARANTIA_TEXTO)}</p>
      </div>
    </div>`
        : ""
    }
    <div class="foot-row reveal">
      <span class="brand">Founders BS</span>
      <span class="tag">Hay otra forma de hacer las cosas.</span>
    </div>
  </div>
</section>

<script>
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if(e.isIntersecting){ e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, {threshold:0.12, rootMargin:'0px 0px -8% 0px'});
  document.querySelectorAll('.reveal').forEach(function(el,i){
    el.style.transitionDelay = ((i % 6) * 0.06) + 's';
    io.observe(el);
  });
</script>

</body>
</html>
`;
}
