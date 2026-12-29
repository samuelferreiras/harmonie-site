// Funções usadas por todas as páginas: ícones, imagens, links de WhatsApp e horários.
import { existsSync, readFileSync } from 'node:fs';
import { site } from '../../site.config.mjs';

/** Ícone Lucide embutido como SVG (src/icons). */
const cache = new Map();
export const icon = (nome, cls = '') => {
  if (!cache.has(nome)) {
    const svg = readFileSync(`src/icons/${nome}.svg`, 'utf8').replace(/<!--[\s\S]*?-->/g, '').replace(/\s*\n\s*/g, ' ');
    const [, viewBox, corpo] = svg.match(/<svg[^>]*?(viewBox="[^"]+")[^>]*>([\s\S]*)<\/svg>/);
    cache.set(nome, { viewBox, corpo: corpo.trim() });
  }
  const { viewBox, corpo } = cache.get(nome);
  return `<svg xmlns="http://www.w3.org/2000/svg" ${viewBox} fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false" class="${`ico ${cls}`.trim()}">${corpo}</svg>`;
};

/** Link do WhatsApp com a mensagem pronta. */
export const wa = texto => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(texto)}`;

/** (61) 99522-6767 */
export const telefone = site.whatsapp.replace(/^55(\d{2})(\d{4,5})(\d{4})$/, '($1) $2-$3');

const hora = h => { const [a, b] = h.split(':'); return `${+a}h${b === '00' ? '' : b}`; };
export const horarioTexto = h => (h.abre ? `${hora(h.abre)} às ${hora(h.fecha)}` : 'Fechado');

/**
 * Imagem em AVIF com reserva em WebP.
 * larguras: [640, 1000] procura nome-640 e nome-1000; sem larguras, usa o arquivo único.
 */
export const imagem = ({ nome, alt, w, h, larguras, sizes, cls = '', attrs = 'loading="lazy" decoding="async"' }) => {
  const set = ext => (larguras ? larguras.map(l => `/img/${nome}-${l}.${ext} ${l}w`).join(', ') : `/img/${nome}.${ext}`);
  const src = `/img/${nome}${larguras ? `-${larguras.at(-1)}` : ''}.webp`;
  if (!existsSync(`public${src}`)) throw new Error(`Imagem não encontrada: public${src}`);
  const sz = sizes ? ` sizes="${sizes}"` : '';
  const avif = existsSync(`public${src.replace('.webp', '.avif')}`) ? `<source type="image/avif" srcset="${set('avif')}"${sz}>` : '';
  return `<picture>${avif}<img src="${src}"${larguras ? ` srcset="${set('webp')}"${sz}` : ''} alt="${alt}" width="${w}" height="${h}" ${attrs} class="${cls}"></picture>`;
};

/** Troca {{chave}}, {{wa:mensagem}} e <i data-icon="nome"> nos arquivos .html de src/pages. */
export const preencher = (html, dados = {}) => html
  .replace(/\{\{wa:([^}]+)\}\}/g, (_, t) => wa(t))
  .replace(/\{\{([\w.]+)\}\}/g, (_, k) => {
    if (!(k in dados)) throw new Error(`Campo sem valor: {{${k}}}`);
    return dados[k];
  })
  .replace(/<i data-icon="([\w-]+)"(?: class="([^"]*)")?><\/i>/g, (_, n, c) => icon(n, c));
