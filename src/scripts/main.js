// Página inicial. Sem bibliotecas: as animações são CSS; o Lenis (rolagem suave) só carrega em computador.
(() => {
  'use strict';
  window.__hm = 1; // avisa o script do <head> que o JS carregou
  const raiz = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = matchMedia('(pointer: fine)').matches;

  /** Roda fn no máximo uma vez por quadro. */
  const porQuadro = fn => { let id = 0; return () => { id ||= requestAnimationFrame(() => { id = 0; fn(); }); }; };

  $$('[data-year]').forEach(e => { e.textContent = new Date().getFullYear(); });

  /* ---------- Cabeçalho: vidro ao rolar, some ao descer e volta ao subir ---------- */
  const header = $('#header'), barra = $('#headbar');
  let yAnterior = 0;
  const aoRolar = () => {
    const y = scrollY;
    barra.classList.toggle('glass', y > 20);
    const esconder = y > 500 && y > yAnterior && !document.body.classList.contains('menu-aberto') && !header.contains(document.activeElement);
    header.style.transform = esconder ? 'translateY(-120%)' : '';
    yAnterior = y;
  };
  addEventListener('scroll', porQuadro(aoRolar), { passive: true });
  header.addEventListener('focusin', () => { header.style.transform = ''; });
  aoRolar();

  /* ---------- Menu em tela cheia (celular e tablet) ---------- */
  const menu = $('#menu'), abrirMenu = $('#menu-btn'), fundo = $$('#header, main, footer, body > a');
  const menuAberto = aberto => {
    menu.classList.toggle('opacity-0', !aberto);
    menu.classList.toggle('pointer-events-none', !aberto);
    menu.inert = !aberto;
    fundo.forEach(e => { e.inert = aberto; });
    abrirMenu.setAttribute('aria-expanded', String(aberto));
    document.body.classList.toggle('menu-aberto', aberto);
    document.body.style.overflow = aberto ? 'hidden' : '';
    (aberto ? $('#menu-close') : abrirMenu).focus({ preventScroll: true });
  };
  abrirMenu.addEventListener('click', () => menuAberto(true));
  $('#menu-close').addEventListener('click', () => menuAberto(false));
  $$('#menu a').forEach(a => a.addEventListener('click', () => menuAberto(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape' && document.body.classList.contains('menu-aberto')) menuAberto(false); });
  matchMedia('(min-width: 1024px)').addEventListener('change', e => { if (e.matches && document.body.classList.contains('menu-aberto')) menuAberto(false); });

  /* ---------- "Aberto agora", no horário de Brasília ---------- */
  const agora = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Sao_Paulo', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
    .formatToParts(new Date()).map(p => [p.type, p.value]));
  const dia = String(['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(agora.weekday));
  const minuto = agora.hour * 60 + +agora.minute;
  const hoje = $$('[data-days]').find(tr => tr.dataset.days.split(',').includes(dia));
  if (hoje) {
    hoje.classList.add('text-offwhite', 'font-medium');
    const aberto = minuto >= +hoje.dataset.open && minuto < +hoje.dataset.close;
    const selo = $('#open-badge');
    const luz = document.createElement('span');
    luz.className = `inline-block h-2 w-2 rounded-full ${aberto ? 'bg-emerald-400' : 'bg-champagne'}`;
    selo.replaceChildren(luz, aberto ? 'Aberto agora' : 'Fechado agora');
    selo.classList.remove('invisible');
  }

  /* ---------- Tratamentos: filtro por área ---------- */
  const filtros = $$('[data-filter]'), cartoes = $$('#trat-list > li');
  filtros.forEach(b => b.addEventListener('click', () => {
    const area = b.dataset.filter;
    filtros.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    cartoes.forEach(li => { li.hidden = area !== 'todos' && li.dataset.area !== area; });
  }));

  /* ---------- Carrossel: toque nativo, arrasto com mouse e setas do teclado ---------- */
  const carrossel = (trilho, itens, aoMudar) => {
    const recuo = () => parseFloat(getComputedStyle(trilho).paddingLeft) || 0;
    const fim = () => Math.max(0, trilho.scrollWidth - trilho.clientWidth);
    /** Pontos em que o trilho consegue parar (em telas largas são menos que os itens). */
    const paradas = () => {
      const inicio = recuo(), f = fim();
      return [...itens.map(s => s.offsetLeft - inicio).filter(x => x < f - 4), f];
    };
    const atual = () => paradas().reduce((m, x, i, l) => (Math.abs(x - trilho.scrollLeft) < Math.abs(l[m] - trilho.scrollLeft) ? i : m), 0);
    const ir = i => {
      const l = paradas();
      trilho.scrollTo({ left: l[Math.max(0, Math.min(l.length - 1, i))], behavior: menosMovimento ? 'auto' : 'smooth' });
    };
    const pintar = () => aoMudar(atual(), paradas().length, fim() ? trilho.scrollLeft / fim() : 0);

    // O encaixe só liga perto da tela: ligado desde o início, ele atrapalha a medição de velocidade do Google.
    new IntersectionObserver(([e], o) => {
      if (e.isIntersecting) { trilho.classList.add('snap-x', 'snap-mandatory'); o.disconnect(); }
    }, { rootMargin: '200px' }).observe(trilho);

    trilho.addEventListener('scroll', porQuadro(pintar), { passive: true });
    addEventListener('resize', porQuadro(pintar), { passive: true });
    trilho.addEventListener('keydown', e => {
      const passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (passo) { e.preventDefault(); ir(atual() + passo); }
    });
    if (mouse) {
      let x0 = null, s0 = 0;
      trilho.style.cursor = 'grab';
      trilho.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        x0 = e.clientX;
        s0 = trilho.scrollLeft;
        trilho.classList.add('arrastando');
      });
      addEventListener('pointermove', e => { if (x0 !== null) trilho.scrollLeft = s0 - (e.clientX - x0); });
      const soltar = () => {
        if (x0 === null) return;
        x0 = null;
        const i = atual();
        trilho.classList.remove('arrastando');
        ir(i);
      };
      addEventListener('pointerup', soltar);
      addEventListener('pointercancel', soltar);
    }
    pintar();
    return { atual, ir, total: () => paradas().length };
  };

  const casos = $('#cases'), slides = $$('.case-slide', casos), progresso = $('#cases-bar');
  progresso.style.width = `${100 / slides.length}%`;
  carrossel(casos, slides, (i, total, fracao) => {
    const ativo = i === total - 1 ? slides.length - 1 : i;
    slides.forEach((s, k) => s.classList.toggle('ativo', k === ativo));
    progresso.style.transform = `translateX(${(fracao * (slides.length - 1) * 100).toFixed(1)}%)`;
  });

  const depo = $('#depo'), pontos = $('#depo-dots');
  const depoimentos = carrossel(depo, $$('figure', depo), (i, total) => {
    while (pontos.children.length > total) pontos.lastChild.remove();
    while (pontos.children.length < total) {
      const b = document.createElement('button'), k = pontos.children.length;
      b.type = 'button';
      b.setAttribute('aria-label', `Ver depoimentos, posição ${k + 1}`);
      b.addEventListener('click', () => depoimentos.ir(k));
      pontos.append(b);
    }
    [...pontos.children].forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
  });

  /* Depoimentos passam sozinhos só enquanto estão na tela; param de vez quando a pessoa interage */
  if (!menosMovimento) {
    let naTela = false, pausado = false, interagiu = false;
    const area = $('[data-depo]');
    new IntersectionObserver(([e]) => { naTela = e.isIntersecting; }, { threshold: .4 }).observe(depo);
    area.addEventListener('pointerenter', () => { pausado = true; });
    area.addEventListener('pointerleave', () => { pausado = false; });
    ['pointerdown', 'keydown', 'focusin', 'touchstart'].forEach(ev => area.addEventListener(ev, () => { interagiu = true; }, { passive: true }));
    setInterval(() => {
      if (naTela && !pausado && !interagiu && !document.hidden) depoimentos.ir((depoimentos.atual() + 1) % depoimentos.total());
    }, 6500);
  }

  /* ---------- Formulário: monta a mensagem e abre o WhatsApp (o site não guarda nada) ---------- */
  const form = $('#contact-form'), nome = $('#nome'), lgpd = $('#lgpd'), erro = $('#form-error');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const falta = !nome.value.trim() ? [nome, 'Informe o seu nome.']
      : !lgpd.checked ? [lgpd, 'Para continuar, marque a concordância com a Política de Privacidade.'] : null;
    [nome, lgpd].forEach(c => c.removeAttribute('aria-invalid'));
    erro.classList.toggle('hidden', !falta);
    if (falta) {
      erro.textContent = falta[1];
      falta[0].setAttribute('aria-invalid', 'true');
      return falta[0].focus();
    }
    const queixa = new FormData(form).get('servico');
    const texto = `Olá, Gabriella! Me chamo ${nome.value.trim()}. Vim pelo site da HARMONIE e quero agendar minha avaliação gratuita. Minha queixa principal é: ${queixa}.`;
    const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(texto)}`;
    const reserva = $('#wa-fallback');
    reserva.href = url;
    reserva.classList.remove('hidden');
    window.open(url, '_blank', 'noopener');
  });

  /* ---------- Entrada das seções ---------- */
  if (!menosMovimento && 'IntersectionObserver' in window) {
    const olho = new IntersectionObserver(entradas => {
      entradas.filter(e => e.isIntersecting).forEach((e, i) => {
        e.target.style.setProperty('--atraso', `${i * .08}s`);
        e.target.classList.add('visivel');
        olho.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    $$('.reveal').forEach(el => olho.observe(el));
  } else raiz.classList.remove('js');

  /* ---------- Rolagem suave no computador ---------- */
  if (mouse && !menosMovimento) {
    const s = document.createElement('script');
    s.src = document.currentScript?.dataset.lenis || $('script[data-lenis]').dataset.lenis;
    s.onload = () => new window.Lenis({ duration: 1.05, autoRaf: true, anchors: { offset: 0 } });
    document.head.append(s);
  }
})();
