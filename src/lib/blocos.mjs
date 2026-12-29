// Blocos repetidos do site: cada função recebe um item de src/content e devolve o HTML.
import { site } from '../../site.config.mjs';
import { horarioTexto, icon, imagem, wa } from './helpers.mjs';

export const filtro = (rotulo, valor, ativo) => `<button type="button" data-filter="${valor}" aria-pressed="${ativo}" class="min-h-11 rounded-full border border-grafite/15 px-5 py-2 text-sm transition-colors hover:border-grafite aria-pressed:border-grafite aria-pressed:bg-grafite aria-pressed:text-offwhite">${rotulo}</button>`;

export const tratamento = t => `<li data-area="${t.area}"><a href="${wa(`Olá, Gabriella! Vim pelo site da HARMONIE e quero saber mais sobre ${t.nome.replace(/ \(.*\)/, '')}.`)}" target="_blank" rel="noopener" class="cartao group flex h-full flex-col rounded-[2rem] bg-offwhite/80 p-7 hover:bg-white">
<span class="flex items-center justify-between"><span class="eyebrow !text-[.65rem]">${t.area}</span><span class="grid h-9 w-9 place-items-center rounded-full border border-grafite/15 transition-colors group-hover:border-grafite group-hover:bg-grafite group-hover:text-offwhite">${icon('arrow-up-right')}</span></span>
<span class="mt-8 font-serif text-[1.65rem] leading-[1.12]">${t.queixa}</span>
<span class="mt-3 text-sm leading-relaxed text-grafite/75">${t.desc}</span>
<span class="mt-auto pt-6"><span class="inline-flex items-center gap-1.5 rounded-full bg-bege px-3.5 py-1.5 text-xs text-grafite/80">${icon('sparkles', 'text-douradoDark')}${t.nome}</span></span></a></li>`;

export const caso = (c, i) => `<figure class="case-slide group relative shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-tinta shadow-[0_30px_60px_-34px_rgba(46,42,37,.55)]">
${imagem({ nome: `casos/${c.img}`, alt: `Antes e depois: ${c.titulo.toLowerCase()}`, w: c.w, h: c.h, attrs: 'loading="lazy" decoding="async" draggable="false"', cls: 'h-[27rem] w-auto select-none object-cover transition-transform duration-700 group-hover:scale-[1.03] sm:h-[31rem] lg:h-[36rem]' })}
<figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-tinta/90 via-tinta/60 to-transparent px-5 pb-5 pt-20 text-sm text-offwhite"><span class="eyebrow !text-[.65rem] !text-champagne">Caso ${String(i + 1).padStart(2, '0')}</span><span class="mt-1 block font-serif text-lg">${c.titulo}</span></figcaption></figure>`;

export const depoimento = d => `<figure class="flex w-[86%] shrink-0 snap-start flex-col rounded-[2rem] bg-white/80 p-7 shadow-[0_24px_50px_-36px_rgba(46,42,37,.4)] md:w-[calc(50%-.625rem)] lg:w-[calc(33.333%-.85rem)]">
${icon('quote', 'text-2xl text-dourado')}<blockquote class="mt-4 flex-1 font-serif text-[1.3rem] leading-snug">${d.texto}</blockquote>
<figcaption class="mt-6 border-t border-grafite/10 pt-4 text-sm"><b class="font-medium">${d.nome}</b><span class="block text-xs text-grafite/70">${d.trat}</span></figcaption></figure>`;

export const certificacao = c => `<article class="reveal flex flex-col rounded-[1.75rem] border border-white/10 bg-white/[.04] p-7">
<div class="flex items-center justify-between">${icon(c.icon, 'text-2xl text-dourado')}<span class="rounded-full px-2.5 py-1 text-[.62rem] uppercase tracking-[.16em] ${c.status === 'ok' ? 'bg-dourado/20 text-[#D9C48F]' : 'border border-white/20 text-bege/80'}">${c.status === 'ok' ? 'Certificada' : 'Em andamento'}</span></div>
<h3 class="mt-10 font-serif text-[1.7rem] leading-tight lg:text-[1.35rem] xl:text-[1.7rem]">${c.titulo}</h3></article>`;

export const duvida = (d, i) => `<details class="group rounded-[1.75rem] bg-offwhite/80 px-6 py-4"${i ? '' : ' open'}><summary class="flex min-h-11 cursor-pointer items-center justify-between gap-6 font-serif text-[1.3rem] leading-snug sm:text-2xl">${d.pergunta}<span class="plus grid h-9 w-9 shrink-0 place-items-center rounded-full border border-grafite/15 text-douradoDark transition-transform">${icon('plus')}</span></summary><p class="mt-3 max-w-2xl leading-relaxed text-grafite/75">${d.resposta}</p></details>`;

export const queixa = (q, i) => `<label class="cursor-pointer"><input type="radio" name="servico" value="${q.mensagem}" class="peer sr-only"${i ? '' : ' checked'}><span class="flex min-h-11 items-center rounded-full border border-champagne/70 px-4 text-sm transition-colors peer-checked:border-grafite peer-checked:bg-grafite peer-checked:text-offwhite peer-focus-visible:ring-2 peer-focus-visible:ring-dourado peer-focus-visible:ring-offset-2">${q.botao}</span></label>`;

const minutos = h => { const [a, b] = h.split(':'); return a * 60 + +b; };
export const linhaHorario = h => `<tr data-days="${h.dias}"${h.abre ? ` data-open="${minutos(h.abre)}" data-close="${minutos(h.fecha)}"` : ''}><td class="py-1">${h.rotulo}</td><td class="py-1 text-right">${horarioTexto(h)}</td></tr>`;

export const cartaoPost = (p, nivel = 'h2') => `<a href="/blog/${p.slug}/" class="cartao group flex flex-col overflow-hidden rounded-[1.5rem] border border-champagne/50 bg-white">
<div class="aspect-[16/10] overflow-hidden">${imagem({ nome: `blog/${p.img}`, alt: p.alt, w: 960, h: 600, cls: 'h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105' })}</div>
<div class="flex flex-1 flex-col p-6"><p class="text-[.68rem] font-medium uppercase tracking-[.18em] text-grafite/70">${p.cat}</p><${nivel} class="mt-3 font-serif text-[1.55rem] leading-tight">${p.titulo}</${nivel}><p class="mt-3 flex-1 text-sm leading-relaxed text-grafite/75">${p.resumo}</p><span class="mt-5 inline-flex items-center gap-1.5 text-sm font-medium">Ler artigo ${icon('arrow-right', 'transition-transform group-hover:translate-x-1')}</span></div></a>`;

export const chamadaBlog = () => `<aside class="mt-12 rounded-[1.5rem] bg-grafite p-7 text-offwhite"><p class="font-serif text-2xl">Quer saber o que faz sentido para você?</p><p class="mt-2 text-sm text-offwhite/75">A avaliação é gratuita e acontece antes de qualquer procedimento.</p><a class="btn-ouro mt-5" target="_blank" rel="noopener" href="${wa('Olá, Gabriella! Li o blog da HARMONIE e quero agendar minha avaliação gratuita.')}">Agendar avaliação gratuita <span class="dot">${icon('arrow-right')}</span></a></aside>`;

export const capitulo = ([segundo, nome, desc], i) => `<li><button type="button" data-t="${segundo}" class="flex w-full items-start gap-4 rounded-2xl border border-white/10 p-4 text-left transition-colors hover:bg-white/5 aria-[current=true]:border-dourado/60 aria-[current=true]:bg-white/[.06]"><span class="font-serif text-xl text-dourado">${String(i + 1).padStart(2, '0')}</span><span><b class="block font-medium">${nome}</b><span class="text-sm text-bege/70">${desc}</span></span></button></li>`;

/** Dados estruturados do negócio (Google). Só fatos confirmados. */
const DIAS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
export const negocio = () => ({
  '@context': 'https://schema.org',
  '@type': 'BeautySalon',
  '@id': `${site.url}/#negocio`,
  name: site.nome,
  url: `${site.url}/`,
  image: `${site.url}/img/og.jpg`,
  logo: `${site.url}/apple-touch-icon.png`,
  telephone: `+${site.whatsapp}`,
  email: site.email,
  founder: { '@type': 'Person', name: site.responsavel },
  address: { '@type': 'PostalAddress', streetAddress: site.endereco.rua, addressLocality: site.endereco.cidade, addressRegion: site.endereco.uf, postalCode: site.endereco.cep, addressCountry: 'BR' },
  openingHoursSpecification: site.horarios.filter(h => h.abre).map(h => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dias.map(d => DIAS[d]), opens: h.abre, closes: h.fecha })),
  paymentAccepted: 'Pix, cartão de débito, cartão de crédito, dinheiro',
  currenciesAccepted: 'BRL',
  sameAs: [site.instagram],
});
