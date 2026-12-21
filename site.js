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
