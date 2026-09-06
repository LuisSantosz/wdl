'use strict';
const nav = document.querySelector('#navigation');
const menu = document.querySelector('.menu-toggle');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Abrir menu'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
const theme = document.querySelector('#theme-toggle');
function updateTheme(dark) { document.body.classList.toggle('dark', dark); theme.setAttribute('aria-label', dark ? 'Ativar tema claro' : 'Ativar tema escuro'); theme.setAttribute('aria-pressed', String(dark)); }
try { updateTheme(localStorage.getItem('wdl-theme') === 'dark'); } catch { updateTheme(false); }
theme.addEventListener('click', () => { const dark = !document.body.classList.contains('dark'); updateTheme(dark); try { localStorage.setItem('wdl-theme', dark ? 'dark' : 'light'); } catch {} });
const whatsapp = document.querySelector('.whatsapp-link');
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  const service = link.dataset.service;
  document.querySelector('#project-type').value = service;
  whatsapp.href = 'https://wa.me/5511948038444?text=' + encodeURIComponent(`Olá, Luis! Vi o site da WDL e tenho interesse em ${service.toLowerCase()}. Vamos conversar sobre minha ideia?`);
}));
const dialog = document.querySelector('#preview-dialog');
const frame = document.querySelector('#preview-frame');
let trigger;
let previewTimer;
const previewStatus = document.querySelector('#preview-status');
frame.addEventListener('load', () => {
  if (!dialog.open || !frame.getAttribute('src')) return;
  clearTimeout(previewTimer);
  previewStatus.hidden = true;
});
document.querySelectorAll('[data-preview]').forEach(button => button.addEventListener('click', () => {
  trigger = button;
  document.querySelector('#preview-title').textContent = button.dataset.title;
  clearTimeout(previewTimer);
  previewStatus.textContent = 'Carregando a experiência…';
  previewStatus.hidden = false;
  frame.title = 'Prévia: ' + button.dataset.title;
  frame.src = button.dataset.preview;
  dialog.showModal();
  previewTimer = setTimeout(() => { previewStatus.textContent = 'A experiência está demorando para carregar. Feche e tente novamente.'; }, 18000);
}));
document.querySelector('#preview-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { clearTimeout(previewTimer); frame.removeAttribute('src'); trigger?.focus(); });
document.querySelector('#preview-contact').addEventListener('click', () => {
  const project = trigger?.dataset.title || 'um dos modelos';
  whatsapp.href = 'https://wa.me/5511948038444?text=' + encodeURIComponent(`Olá, Luis! Gostei do projeto ${project} no site da WDL e quero criar algo com a minha identidade.`);
  dialog.close();
  document.querySelector('#contato').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  whatsapp.focus({ preventScroll: true });
});
document.querySelector('#year').textContent = new Date().getFullYear();
const form = document.querySelector('#contactForm');
form.addEventListener('submit', async event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const button = form.querySelector('[type="submit"]');
  const status = document.querySelector('#form-status');
  button.disabled = true; button.textContent = 'Enviando…'; status.textContent = '';
  try {
    const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ service_id: 'service_n7um5y9', template_id: 'template_hh2nvwi', user_id: 'I2j905xQS6QhRPdGz', template_params: Object.fromEntries(new FormData(form)) }),
      signal: AbortSignal.timeout(20000)
    });
    if (!response.ok) throw new Error('Não foi possível enviar');
    status.textContent = 'Ideia enviada! Luis vai entrar em contato com você.'; form.reset();
  } catch { status.textContent = 'Não foi possível enviar agora. Seus dados foram mantidos. Tente novamente ou fale com Luis pelo WhatsApp acima.'; }
  finally { button.disabled = false; button.textContent = 'Enviar minha ideia ↗'; }
});
<<<<<<< HEAD
=======

// ===== WhatsApp =====
function abrirWhatsApp(servico = "") {
  const numero = "5511948038444";
  const complemento = servico ? ` Tenho interesse em: ${servico}.` : "";
  const texto = encodeURIComponent(
    `Olá, Luis! Vi o site da WDL e quero solicitar um orçamento para meu negócio.${complemento}`
  );
  const url = `https://wa.me/${numero}?text=${texto}`;
  window.open(url, "_blank");
}

document.querySelectorAll("[data-whatsapp]").forEach((button) => {
  button.addEventListener("click", () => {
    const servico = button.getAttribute("data-service") || "";
    abrirWhatsApp(servico);
  });
});

// ===== Scroll progress + botão topo =====
const progressBar = document.getElementById("progressBar");
const btnTop = document.getElementById("btnTop");

function onScroll() {
  const doc = document.documentElement;
  const scrollTop = doc.scrollTop || document.body.scrollTop;
  const scrollHeight = doc.scrollHeight - doc.clientHeight;
  const p = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

  if (progressBar) progressBar.style.width = `${p.toFixed(2)}%`;

  if (btnTop) {
    if (scrollTop > 600) btnTop.classList.add("show");
    else btnTop.classList.remove("show");
  }
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

if (btnTop) {
  btnTop.addEventListener("click", () => {
    const topo = document.getElementById("topo");
    if (topo) topo.scrollIntoView({ behavior: "smooth" });
  });
}

// ===== Motion upgrade: seção, cabeçalho e navegação =====
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll("section .section-header, .contact-glass, .faq-wrap").forEach((el) => {
  el.classList.add("reveal");
});

const siteHeader = document.querySelector("header");
const setHeaderState = () => {
  if (!siteHeader) return;
  siteHeader.classList.toggle("scrolled", window.scrollY > 18);
};
setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

const navAnchors = [...document.querySelectorAll('.nav-desktop nav a[href^="#"]')];
const observedSections = navAnchors
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && observedSections.length) {
  const navObserver = new IntersectionObserver((entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;

    navAnchors.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === `#${visible.target.id}`);
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: [0, .15, .35] });

  observedSections.forEach((section) => navObserver.observe(section));
}

// ===== Reveal on scroll =====
const revealEls = document.querySelectorAll(".reveal, .stagger");

if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// ===== Contadores =====
function animateCount(el, to) {
  const prefersReduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduce) {
    el.textContent = to;
    return;
  }

  const start = 0;
  const duration = 900;
  const startTime = performance.now();

  function tick(now) {
    const t = Math.min(1, (now - startTime) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = start + (to - start) * eased;
    el.textContent = Math.round(val);
    if (t < 1) requestAnimationFrame(tick);
    else el.textContent = to;
  }

  requestAnimationFrame(tick);
}

const stats = document.getElementById("stats");

if (stats && "IntersectionObserver" in window) {
  const ioStats = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          stats.querySelectorAll(".count").forEach((c) => {
            const to = Number(c.getAttribute("data-to") || "0");
            animateCount(c, to);
          });
          ioStats.disconnect();
        }
      });
    },
    { threshold: 0.18 }
  );

  ioStats.observe(stats);
} else if (stats) {
  stats.querySelectorAll(".count").forEach((c) => {
    c.textContent = c.getAttribute("data-to") || "0";
  });
}

// ===== FAQ accordion =====
const faqList = document.getElementById("faqList");

if (faqList) {
  faqList.querySelectorAll(".qa").forEach((item) => {
    const btn = item.querySelector("button");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      faqList.querySelectorAll(".qa.open").forEach((x) => x.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
    });
  });
}

// ===== Miniaturas com visualização real dos projetos =====
const liveProjectFrames = document.querySelectorAll(".project-live-frame[data-src]");

function loadProjectFrame(frame) {
  if (!frame || frame.dataset.loaded === "true") return;

  frame.dataset.loaded = "true";
  frame.addEventListener("load", () => {
    frame.classList.add("loaded");
    frame.closest(".live-site-viewport")?.classList.add("preview-loaded");
  }, { once: true });

  frame.src = frame.dataset.src;
}

if ("IntersectionObserver" in window && !reduceMotion) {
  const frameObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      loadProjectFrame(entry.target);
      frameObserver.unobserve(entry.target);
    });
  }, { rootMargin: "280px 0px", threshold: 0.01 });

  liveProjectFrames.forEach((frame) => frameObserver.observe(frame));
} else {
  liveProjectFrames.forEach(loadProjectFrame);
}

if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".project-card.preview-card").forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - .5) * 5.5;
      const rotateX = (.5 - y) * 4.2;

      card.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
      card.style.setProperty("--shine-x", `${(x * 100).toFixed(1)}%`);
      card.style.setProperty("--shine-y", `${(y * 100).toFixed(1)}%`);
    });

    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--shine-x", "50%");
      card.style.setProperty("--shine-y", "20%");
    });
  });
}

// ===== Preview de modelos =====
const previewModal = document.getElementById("previewModal");
const previewFrame = document.getElementById("previewFrame");
const previewTitle = document.getElementById("previewTitle");
let lastPreviewTrigger = null;

function abrirPreview(card) {
  if (!previewModal || !previewFrame || !previewTitle || !card) return;

  const url = card.getAttribute("data-preview-url");
  const title = card.getAttribute("data-preview-title") || "Modelo WDL";
  if (!url) return;

  lastPreviewTrigger = card;
  previewTitle.textContent = title;
  previewFrame.src = url;
  previewModal.classList.add("open");
  previewModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("preview-lock");

  const closeButton = previewModal.querySelector(".preview-close");
  if (closeButton) closeButton.focus();
}

function fecharPreview() {
  if (!previewModal || !previewFrame) return;

  previewModal.classList.remove("open");
  previewModal.setAttribute("aria-hidden", "true");
  previewFrame.src = "about:blank";
  document.body.classList.remove("preview-lock");

  if (lastPreviewTrigger) {
    lastPreviewTrigger.focus();
    lastPreviewTrigger = null;
  }
}

document.querySelectorAll(".preview-card").forEach((card) => {
  card.addEventListener("click", (event) => {
    if (event.target.closest("a")) return;
    abrirPreview(card);
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      abrirPreview(card);
    }
  });
});

document.querySelectorAll("[data-preview-close]").forEach((el) => {
  el.addEventListener("click", fecharPreview);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && previewModal && previewModal.classList.contains("open")) {
    fecharPreview();
  }
});

// ===== EmailJS =====
const EMAILJS_PUBLIC_KEY = "I2j905xQS6QhRPdGz";
const EMAILJS_SERVICE_ID = "service_n7um5y9";
const EMAILJS_TEMPLATE_ID = "template_hh2nvwi";

(function initEmailJS() {
  if (typeof emailjs === "undefined") {
    console.error("EmailJS não carregou. Verifique o script no head.");
    return;
  }

  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
})();

const form = document.getElementById("contactForm");
const submitBtn = document.getElementById("submitBtn");
const formStatus = document.getElementById("formStatus");

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    if (!submitBtn || !formStatus) return;

    submitBtn.disabled = true;
    submitBtn.textContent = "Enviando...";
    formStatus.textContent = "Enviando sua solicitação…";

    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });

      submitBtn.textContent = "Enviado ✅";
      formStatus.textContent = "Solicitação enviada com sucesso! Vou te responder em breve.";
      form.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      submitBtn.textContent = "Erro ❌";

      const msg =
        (err && (err.text || err.message)) ||
        "Não foi possível enviar. Verifique suas configurações do EmailJS.";

      formStatus.textContent = msg;
      alert(`Falha ao enviar: ${msg}`);
    } finally {
      setTimeout(() => {
        submitBtn.textContent = "Enviar solicitação ✉️";
        submitBtn.disabled = false;
      }, 2500);
    }
  });
}

// ===== WDL V3: robustez das miniaturas ao vivo =====
document.querySelectorAll(".project-live-frame").forEach((frame) => {
  frame.addEventListener("error", () => {
    const viewport = frame.closest(".live-site-viewport");
    if (viewport) viewport.classList.add("preview-error");
  });
});
>>>>>>> f03cb9d0fb866b84f5ca52a2ddc43760e0e61160
