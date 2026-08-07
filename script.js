// ===== Menu mobile =====
const navToggle = document.getElementById("navToggle");
const navMobile = document.getElementById("navMobile");

if (navToggle && navMobile) {
  navToggle.addEventListener("click", () => {
    navMobile.classList.toggle("open");
  });

  navMobile.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMobile.classList.remove("open");
    });
  });
}

// ===== Tema Dark / Light =====
const themeToggle = document.getElementById("themeToggle");
const themeLabel = document.getElementById("themeLabel");
const themeIcon = document.getElementById("themeIcon");

const themeToggleMobile = document.getElementById("themeToggleMobile");
const themeLabelMobile = document.getElementById("themeLabelMobile");
const themeIconMobile = document.getElementById("themeIconMobile");

function atualizarLabelTema() {
  const isLight = document.body.classList.contains("light-theme");
  const label = isLight ? "Light" : "Dark";
  const icon = isLight ? "☀️" : "🌙";

  if (themeLabel) themeLabel.textContent = label;
  if (themeIcon) themeIcon.textContent = icon;

  if (themeLabelMobile) themeLabelMobile.textContent = label;
  if (themeIconMobile) themeIconMobile.textContent = icon;
}

function alternarTema() {
  document.body.classList.toggle("light-theme");
  atualizarLabelTema();
}

if (themeToggle) themeToggle.addEventListener("click", alternarTema);
if (themeToggleMobile) themeToggleMobile.addEventListener("click", alternarTema);
atualizarLabelTema();

// ===== Scroll suave para botões com data-scroll =====
document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.getAttribute("data-scroll");
    const el = target ? document.querySelector(target) : null;
    if (el) el.scrollIntoView({ behavior: "smooth" });
  });
});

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
