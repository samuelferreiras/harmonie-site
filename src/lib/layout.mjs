// <head> comum (SEO, compartilhamento, fontes) e a moldura das páginas internas.
import { site } from '../../site.config.mjs';
import { icon } from './helpers.mjs';

const jsonLd = dados => `<script type="application/ld+json">${JSON.stringify(dados)}</script>`;

export const head = ({ title, desc, path, tema = '#F5F0E8', css, extra = '', schema = [], noindex = false, tipo = 'website' }) => {
  const url = site.url + path;
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="${tema}">
<meta property="og:type" content="${tipo}">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="${site.nome}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.url}/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="HARMONIE Estética, em Santa Maria, DF">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/fonts/cormorant-garamond-latin-500-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
${extra}<link rel="stylesheet" href="${css}">
${schema.map(jsonLd).join('\n')}
</head>`;
};

export const migalhas = itens => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Início', '/'], ...itens].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: site.url + path })),
});

const RODAPE = [['Sobre nós', '/#sobre'], ['Garantias', '/garantias/'], ['Blog', '/blog/'], ['Privacidade', '/privacidade/'], ['LGPD', '/lgpd/'], ['Termos', '/termos/']];

export const pagina = ({ main, dark = false, script = '', ...meta }) => `${head({ tema: dark ? '#1F1C19' : '#F5F0E8', ...meta })}
<body${dark ? ' class="bg-tinta text-offwhite"' : ''}>
<a href="#conteudo" class="pular">Ir para o conteúdo</a>
<header class="sticky top-0 z-50 border-b ${dark ? 'border-white/10 bg-tinta/85' : 'border-champagne/40 bg-offwhite/90'} backdrop-blur"><div class="wrap flex h-16 items-center justify-between">
<a href="/" class="flex min-h-11 items-center gap-2 font-serif text-xl tracking-[.2em]"><img src="/img/logo-mark${dark ? '-claro' : ''}.svg" alt="" width="36" height="36" class="h-9 w-9">HARMONIE</a>
<a href="/" class="link-u inline-flex min-h-11 items-center gap-1 text-sm ${dark ? 'text-dourado' : 'text-douradoTexto'}">${icon('arrow-left')} Voltar ao site</a></div></header>
${main}
<footer class="border-t ${dark ? 'border-white/10 text-bege/70' : 'border-champagne/40 text-grafite/70'} py-8 text-xs"><div class="wrap flex flex-wrap items-center justify-between gap-4">
<span>© <span data-year>${new Date().getFullYear()}</span> ${site.nome} · CNPJ ${site.cnpj}</span>
<nav class="flex flex-wrap gap-x-5" aria-label="Links do rodapé">${RODAPE.map(([t, h]) => `<a class="link-u py-3.5" href="${h}">${t}</a>`).join('')}</nav></div></footer>
${script}</body>
</html>`;
