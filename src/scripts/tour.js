// Tour pelo espaço: vídeo que anda conforme a pessoa arrasta, com capítulos e trilha opcional.
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const video = $('tour'), palco = $('stage'), barra = $('tour-bar'), posicao = $('tour-range');
  const botaoPlay = $('tour-play'), botaoSom = $('tour-sound'), trilha = $('trilha'), dica = $('hint'), legenda = $('intro-cap');
  const capitulos = [...document.querySelectorAll('#chapters button')];
  const fimIntro = Number(palco.dataset.introDuration);
  const menosMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const duracao = () => (Number.isFinite(video.duration) ? video.duration : 29.27);

  /* ---------- Tela ---------- */
  const pintar = () => {
    const f = Math.min(1, video.currentTime / duracao());
    barra.style.transform = `scaleX(${f})`;
    posicao.value = Math.round(f * 1000);
    posicao.setAttribute('aria-valuetext', `${Math.round(video.currentTime)} de ${Math.round(duracao())} segundos`);
    legenda.style.opacity = video.currentTime < fimIntro ? 1 : 0;
    const atual = capitulos.findLastIndex(c => video.currentTime >= +c.dataset.t - .1);
    capitulos.forEach((c, i) => c.setAttribute('aria-current', String(i === atual)));
  };
  let quadro = 0;
  const acompanhar = () => { pintar(); quadro = video.paused ? 0 : requestAnimationFrame(acompanhar); };

  const ICONE = d => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="ico">${d}</svg>`;
  const iconePlay = botaoPlay.innerHTML, iconePausa = ICONE('<rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/>');
  const iconeMudo = botaoSom.innerHTML, iconeSom = ICONE('<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>');

  const estadoPlay = () => {
    const tocando = !video.paused && !video.ended;
    botaoPlay.setAttribute('aria-label', tocando ? 'Pausar vídeo' : 'Reproduzir vídeo');
    botaoPlay.innerHTML = tocando ? iconePausa : iconePlay;
    if (tocando && !quadro) acompanhar();
  };
  ['play', 'pause', 'ended'].forEach(ev => video.addEventListener(ev, estadoPlay));
  video.addEventListener('seeked', pintar);

  /* ---------- Andar pelo vídeo ---------- */
  let alvo = 0;
  const irPara = t => {
    alvo = Math.max(0, Math.min(duracao() - .05, t));
    video.currentTime = alvo;
    dica.style.opacity = 0;
  };
  let xAnterior = null;
  palco.addEventListener('pointerdown', e => {
    xAnterior = e.clientX;
    alvo = video.currentTime;
    video.pause();
    palco.setPointerCapture(e.pointerId);
    palco.classList.add('arrastando');
  });
  palco.addEventListener('pointermove', e => {
    if (xAnterior === null) return;
    irPara(alvo + (e.clientX - xAnterior) / palco.clientWidth * (duracao() / 1.2));
    xAnterior = e.clientX;
  });
  const soltar = () => { xAnterior = null; palco.classList.remove('arrastando'); };
  palco.addEventListener('pointerup', soltar);
  palco.addEventListener('pointercancel', soltar);
  posicao.addEventListener('input', () => { video.pause(); irPara(posicao.value / 1000 * duracao()); });
  capitulos.forEach(c => c.addEventListener('click', () => {
    video.pause();
    irPara(+c.dataset.t);
    palco.scrollIntoView({ block: 'nearest', behavior: menosMovimento ? 'auto' : 'smooth' }); // no celular o vídeo fica acima da lista
  }));
  botaoPlay.addEventListener('click', () => {
    if (!video.paused && !video.ended) return video.pause();
    if (video.ended) irPara(0);
    dica.style.opacity = 0;
    video.play().catch(estadoPlay);
  });

  /* ---------- Som: baixo enquanto a Gabriella fala, mais alto no passeio ---------- */
  let musica = false, rampa = 0;
  const volumeAlvo = () => (video.currentTime < fimIntro ? .06 : .4);
  const ajustarVolume = destino => {
    clearInterval(rampa);
    rampa = setInterval(() => {
      const falta = destino - trilha.volume;
      if (Math.abs(falta) > .03) { trilha.volume += Math.sign(falta) * .03; return; }
      trilha.volume = destino;
      clearInterval(rampa);
      if (!destino) trilha.pause();
    }, 70);
  };
  const som = ligar => {
    musica = ligar;
    video.muted = !ligar;
    botaoSom.setAttribute('aria-pressed', String(ligar));
    botaoSom.setAttribute('aria-label', ligar ? 'Desativar som' : 'Ativar som');
    botaoSom.innerHTML = ligar ? iconeSom : iconeMudo;
    if (!ligar) return ajustarVolume(0);
    if (trilha.paused) { trilha.volume = 0; trilha.play().catch(() => som(false)); }
    ajustarVolume(volumeAlvo());
  };
  botaoSom.addEventListener('click', () => som(!musica));
  let naIntro = true;
  video.addEventListener('timeupdate', () => {
    const intro = video.currentTime < fimIntro;
    if (musica && intro !== naIntro) ajustarVolume(volumeAlvo());
    naIntro = intro;
  });

  /* ---------- Início: toca sem som, se a pessoa não pediu menos movimento ---------- */
  pintar();
  estadoPlay();
  if (!menosMovimento) video.play().catch(() => {});
})();
