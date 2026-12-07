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
  whatsapp.href = 'https://wa.me/5511966442591?text=' + encodeURIComponent(`Olá, Luis! Vi o site da WDL e tenho interesse em ${service.toLowerCase()}. Vamos conversar sobre minha ideia?`);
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
  document.querySelector('#preview-external').href = button.dataset.preview;
  dialog.returnValue = '';
  dialog.showModal();
  document.body.classList.add('preview-open');
  previewTimer = setTimeout(() => { previewStatus.textContent = 'A experiência está demorando para carregar. Feche e tente novamente.'; }, 18000);
}));
document.querySelector('#preview-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => {
  document.body.classList.remove('preview-open');
  clearTimeout(previewTimer);
  frame.removeAttribute('src');
  if (dialog.returnValue === 'contact') {
    document.querySelector('#contato').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    whatsapp.focus({ preventScroll: true });
  } else {
    trigger?.focus({ preventScroll: true });
  }
});
document.querySelector('#preview-contact').addEventListener('click', () => {
  const project = trigger?.dataset.title || 'um dos modelos';
  whatsapp.href = 'https://wa.me/5511966442591?text=' + encodeURIComponent(`Olá, Luis! Gostei do projeto ${project} no site da WDL e quero criar algo com a minha identidade.`);
  dialog.close('contact');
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
