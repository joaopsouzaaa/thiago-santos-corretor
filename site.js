// Monta o link do WhatsApp com a mensagem pronta de cada botão
const zap = (el, msg) => { el.href += '?text=' + encodeURIComponent(msg); el.target = '_blank'; el.rel = 'noopener'; };
document.querySelectorAll('[data-msg]').forEach(a => zap(a, a.dataset.msg));
document.querySelectorAll('[data-lugar]').forEach(a => zap(a, `Olá, Thiago! Procuro imóvel no ${a.dataset.lugar}. O que você tem à venda lá?`));

// Condomínios: um aberto por vez; no computador a foto fica sempre à mostra
const largo = matchMedia('(min-width: 961px)');
const itens = [...document.querySelectorAll('.lista details')];
itens.forEach(d => {
  d.querySelector('summary').addEventListener('click', e => { if (largo.matches && d.open) e.preventDefault(); });
  d.addEventListener('toggle', () => {
    if (!d.open) return;
    itens.forEach(x => { if (x !== d) x.open = false; }); // para navegadores sem details[name]
    // no celular, o item fechado acima encolhe: traz o nome tocado de volta para a vista
    if (!largo.matches && d.getBoundingClientRect().top < 64) d.scrollIntoView({ block: 'start' });
  });
});

// Instagram: pausar a rolagem do celular
const celular = document.querySelector('.celular');
document.querySelector('.pausa').addEventListener('click', e => {
  const parada = celular.classList.toggle('parada');
  e.target.textContent = parada ? 'Continuar animação' : 'Pausar animação';
  e.target.setAttribute('aria-pressed', parada);
});

// Recarregar a página sempre volta para o topo
history.scrollRestoration = 'manual';
if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  scrollTo({ top: 0, behavior: 'instant' });
  addEventListener('load', () => scrollTo({ top: 0, behavior: 'instant' }));
}

// A página vai surgindo ao rolar; o que entra junto aparece em sequência
if ('IntersectionObserver' in window) {
  const fotos = '.sobre-foto, .contato-foto';
  const alvos = document.querySelectorAll(`.condominios h2, .condominios .intro, .lista summary, ${fotos}, .sobre-texto > *, .servicos h2, .linhas > div, .insta h2, .insta .faixa > p, .celular, .insta-acoes, .contato-texto > *`);
  const olho = new IntersectionObserver(vistos => {
    vistos.filter(v => v.isIntersecting).forEach((v, i) => {
      v.target.style.setProperty('--atraso', `${Math.min(i, 6) * 0.09}s`);
      v.target.classList.add('visto');
      olho.unobserve(v.target);
    });
  }, { rootMargin: '0px 0px -8% 0px' });
  alvos.forEach(el => { el.classList.add('surge'); if (el.matches(fotos)) el.classList.add('foto'); olho.observe(el); });
}
