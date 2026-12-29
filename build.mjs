// Gera o site em dist/. Uso: npm run build
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { site } from './site.config.mjs';
import * as home from './src/content/home.mjs';
import { posts as todosPosts } from './src/content/blog.mjs';
import { legais } from './src/content/legal.mjs';
import { horarioTexto, icon, imagem, preencher, telefone } from './src/lib/helpers.mjs';
import { head, migalhas, pagina } from './src/lib/layout.mjs';
import * as bloco from './src/lib/blocos.mjs';

const OUT = 'dist';
const ler = f => readFileSync(f, 'utf8');
const paginas = []; // endereços que entram no sitemap

rmSync(OUT, { recursive: true, force: true });
cpSync('public', OUT, { recursive: true });
cpSync('src/fonts', `${OUT}/fonts`, { recursive: true });
mkdirSync(`${OUT}/css`);
mkdirSync(`${OUT}/js`);

/** Grava com um código do conteúdo no nome: o navegador guarda para sempre e só baixa de novo se mudar. */
const comHash = (pasta, nome, ext, texto) => {
  const caminho = `/${pasta}/${nome}.${createHash('sha256').update(texto).digest('hex').slice(0, 8)}.${ext}`;
  writeFileSync(OUT + caminho, texto);
  return caminho;
};
const minificar = f => execSync(`npx --yes esbuild@0.25.12 ${f} --minify --target=es2022`, { encoding: 'utf8' });

const mainJs = comHash('js', 'main', 'js', minificar('src/scripts/main.js'));
const tourJs = comHash('js', 'tour', 'js', minificar('src/scripts/tour.js'));
const lenisJs = comHash('js', 'lenis', 'js', ler('src/vendor/lenis.min.js').replace(/\/\/# sourceMappingURL=.*$/m, ''));
const css = '__CSS__'; // trocado no fim, quando o Tailwind já viu todo o HTML

const gravar = (caminho, html, { noSitemap } = {}) => {
  const arquivo = caminho.endsWith('/') ? `${caminho}index.html` : caminho;
  mkdirSync(OUT + arquivo.slice(0, arquivo.lastIndexOf('/')), { recursive: true });
  writeFileSync(OUT + arquivo, html);
  paginas.push({ caminho, arquivo, noSitemap });
};

/* ---------- Dados que os modelos em src/pages usam ---------- */
const visivel = lista => lista.filter(x => site.mostrarToxina || !x.toxina);
const lista = (itens, fn) => visivel(itens).map((x, i) => fn(x, i)).join('\n');
const posts = visivel(todosPosts);
const areas = [...new Set(visivel(home.tratamentos).map(t => t.area))];
const { rua, cidade, uf, cep } = site.endereco;
const comuns = {
  mapa: site.mapa.replaceAll('&', '&amp;'),
  instagram: site.instagram,
  whatsapp: site.whatsapp,
  telefone,
  cnpj: site.cnpj,
  ano: new Date().getFullYear(),
  endereco: `${rua}<br>${cidade}, ${uf} · CEP ${cep}`,
  enderecoLinha: `${rua}, ${cidade}, ${uf}`,
  horarioCurto: site.horarios.filter(h => h.abre).map(h => `${h.rotulo}, ${horarioTexto(h)}`).join(' · '),
};

/* ---------- Página inicial ---------- */
const scriptInline = "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__hm)document.documentElement.classList.remove('js')},3000)";
const heroSizes = '(min-width:1024px) 40rem, 22rem';
const heroSet = [640, 1000].map(w => `/img/gabriella-hero-${w}.avif ${w}w`).join(', ');
gravar('/', head({
  title: 'HARMONIE | Clínica de estética em Santa Maria, DF',
  desc: `Limpeza de pele, microagulhamento, ${site.mostrarToxina ? 'toxina botulínica, ' : ''}ventosaterapia e cuidado capilar em Santa Maria, DF. Avaliação gratuita. Agende pelo WhatsApp.`,
  path: '/', css,
  extra: `<link rel="preload" as="image" type="image/avif" href="/img/gabriella-hero-640.avif" imagesrcset="${heroSet}" imagesizes="${heroSizes}" fetchpriority="high">\n<script>${scriptInline}</script>\n`,
  schema: [bloco.negocio()],
}) + '\n' + preencher(ler('src/pages/home.html'), {
  ...comuns, mainJs, lenisJs,
  filtros: [bloco.filtro('Todos', 'todos', true), ...areas.map(a => bloco.filtro(a, a, false))].join(''),
  tratamentos: lista(home.tratamentos, bloco.tratamento),
  casos: lista(home.casos, bloco.caso),
  depoimentos: lista(home.depoimentos, bloco.depoimento),
  certificacoes: lista(home.certificacoes, bloco.certificacao),
  duvidas: lista(home.duvidas, bloco.duvida),
  queixas: lista(home.queixas, bloco.queixa),
  horarios: site.horarios.map(bloco.linhaHorario).join('\n'),
  fotoHero: imagem({ nome: 'gabriella-hero', larguras: [640, 1000], sizes: heroSizes, alt: 'Gabriella Prestes, fundadora da HARMONIE, com a mão apoiada no queixo', w: 1000, h: 1309, attrs: 'id="hero-photo" fetchpriority="high"', cls: 'absolute inset-x-0 bottom-3 h-[calc(100%-0.75rem)] w-full object-contain object-bottom drop-shadow-[0_30px_40px_rgba(46,42,37,.18)] lg:-bottom-7 lg:z-20 lg:h-[calc(100%+1.75rem)]' }),
  fotoSobre: imagem({ nome: 'gabriella-sobre', larguras: [640, 960], sizes: '(min-width:768px) 40vw, 90vw', alt: 'Gabriella Prestes, fundadora da HARMONIE, em frente ao logo da clínica', w: 960, h: 1200, cls: 'h-full w-full object-cover object-top' }),
  fotoSala: imagem({ nome: 'espaco/sala', larguras: [480, 960], sizes: '(min-width:1024px) 26rem, 45vw', alt: 'Sala de atendimento da HARMONIE, com maca, luminária de apoio e armários', w: 960, h: 1200, cls: 'aspect-[4/5] w-full rounded-[2rem] object-cover' }),
  fotoCafe: imagem({ nome: 'espaco/cafe', larguras: [480, 960], sizes: '(min-width:1024px) 26rem, 45vw', alt: 'Cantinho do café na recepção, com cafeteira e cápsulas', w: 960, h: 1200, cls: 'arco aspect-[4/5] w-full object-cover' }),
}));

/* ---------- Tour ---------- */
const intro = 7; // segundos em que a Gabriella se apresenta antes de o passeio começar
gravar('/tour/', pagina({
  title: 'Tour pelo espaço em Santa Maria, DF | HARMONIE',
  desc: 'Caminhe pela recepção e pela sala de atendimento da HARMONIE | Estética, em Santa Maria, DF, antes da sua visita.',
  path: '/tour/', css, dark: true, schema: [migalhas([['Tour pelo espaço', '/tour/']])],
  script: `<script src="${tourJs}" defer></script>\n`,
  main: preencher(ler('src/pages/tour.html'), {
    ...comuns, duracaoIntro: intro,
    capitulos: [
      [intro, 'Recepção', 'Cantinho do café e poltronas para esperar sem pressa.'],
      [intro + 4.5, 'Corredor', 'Acesso reservado às salas de atendimento.'],
      [intro + 13, 'Sala de atendimento', 'Luz própria e uma cliente por vez.'],
    ].map(bloco.capitulo).join(''),
  }),
}));

/* ---------- Garantias e páginas legais ---------- */
gravar('/garantias/', pagina({
  title: 'Garantias e cuidados antes e depois | HARMONIE',
  desc: 'Anamnese e consentimento, material descartável, sigilo de fotos e cuidados antes e depois na HARMONIE | Estética, em Santa Maria, DF.',
  path: '/garantias/', css, schema: [migalhas([['Garantias e cuidados', '/garantias/']])],
  main: preencher(ler('src/pages/garantias.html'), comuns),
}));
for (const [slug, [titulo, corpo, desc]] of Object.entries(legais)) gravar(`/${slug}/`, pagina({
  title: `${titulo} | HARMONIE`, desc, path: `/${slug}/`, css, schema: [migalhas([[titulo, `/${slug}/`]])],
  main: `<main id="conteudo" class="wrap texto max-w-3xl py-16"><p class="eyebrow !mb-3 !text-douradoTexto">Documento legal</p><h1 class="display mb-6 text-4xl sm:text-5xl">${titulo}</h1>${corpo}</main>`,
}));

/* ---------- Blog ---------- */
gravar('/blog/', pagina({
  title: 'Blog de cuidados com a pele | HARMONIE',
  desc: 'Artigos da HARMONIE | Estética sobre limpeza de pele, microagulhamento e outros cuidados. Conteúdo informativo, de Santa Maria, DF.',
  path: '/blog/', css, schema: [migalhas([['Blog', '/blog/']])],
  main: `<main id="conteudo" class="wrap py-16 md:py-24"><p class="eyebrow mb-4">Blog da HARMONIE</p><h1 class="display mb-12 text-5xl md:text-6xl">Antes de decidir, <em class="gold italic">entenda.</em></h1><div class="grid gap-5 md:grid-cols-3">${posts.map(p => bloco.cartaoPost(p)).join('\n')}</div></main>`,
}));
for (const p of posts) {
  const path = `/blog/${p.slug}/`;
  gravar(path, pagina({
    title: p.title, desc: p.desc, path, css, tipo: 'article',
    schema: [migalhas([['Blog', '/blog/'], [p.titulo, path]]), {
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.titulo, description: p.desc, inLanguage: 'pt-BR',
      image: `${site.url}/img/blog/${p.img}.webp`, datePublished: site.publicadoEm, mainEntityOfPage: site.url + path,
      author: { '@type': 'Person', name: site.responsavel, url: `${site.url}/#sobre` }, publisher: { '@id': `${site.url}/#negocio`, '@type': 'BeautySalon', name: site.nome },
    }],
    main: `<main id="conteudo" class="wrap py-12 md:py-16"><article class="mx-auto max-w-3xl"><a href="/blog/" class="link-u inline-flex min-h-11 items-center gap-1 text-sm text-douradoTexto">${icon('arrow-left')} Todos os artigos</a>
<p class="eyebrow mb-4 mt-8">${p.cat}</p><h1 class="display text-4xl sm:text-5xl">${p.titulo}</h1><p class="mt-5 text-lg text-grafite/75">${p.resumo}</p>
${imagem({ nome: `blog/${p.img}`, alt: p.alt, w: 960, h: 600, attrs: 'fetchpriority="high"', cls: 'mt-10 aspect-[16/10] w-full rounded-[1.5rem] object-cover object-top' })}
<div class="texto mt-10">${p.corpo}</div>
${bloco.chamadaBlog()}
<p class="mt-8 text-xs text-grafite/75">Conteúdo informativo. Não substitui a avaliação individual. Por Gabriella Prestes, HARMONIE | Estética.</p></article>
<section class="mx-auto mt-16 max-w-3xl border-t border-champagne/50 pt-10"><h2 class="font-serif text-3xl">Leia também</h2><div class="mt-6 grid gap-5 sm:grid-cols-2">${posts.filter(x => x !== p).map(x => bloco.cartaoPost(x, 'h3')).join('\n')}</div></section></main>`,
  }));
}

/* ---------- 404 ---------- */
gravar('/404.html', pagina({
  title: 'Página não encontrada | HARMONIE', desc: 'Esta página não existe. Volte ao início da HARMONIE | Estética.', path: '/404.html', css, noindex: true,
  main: `<main id="conteudo" class="wrap py-28 text-center"><p class="eyebrow mb-5">Erro 404</p><h1 class="display text-4xl sm:text-5xl">Não encontramos esta página.</h1><p class="mx-auto mt-6 max-w-md text-grafite/75">Ela pode ter mudado de endereço. Volte ao início ou fale com a gente pelo WhatsApp.</p><a href="/" class="btn-primary mt-10">Voltar ao início <span class="dot">${icon('arrow-right')}</span></a></main>`,
}), { noSitemap: true });

/* ---------- CSS: o Tailwind lê o HTML pronto e gera só as classes usadas ---------- */
const estilo = execSync('npx --yes tailwindcss@3.4.19 -c tailwind.config.cjs -i src/styles/app.css --minify', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const cssFinal = comHash('css', 'app', 'css', estilo);
for (const { arquivo } of paginas) writeFileSync(OUT + arquivo, ler(OUT + arquivo).replace(css, cssFinal));

/* ---------- Google e servidor ---------- */
writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paginas.filter(p => !p.noSitemap).map(p => `  <url><loc>${site.url}${p.caminho}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

const hashInline = createHash('sha256').update(scriptInline).digest('base64');
const CABECALHOS = `/*
  Strict-Transport-Security: max-age=31536000
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Content-Security-Policy: default-src 'self'; script-src 'self' 'sha256-${hashInline}'; style-src 'self'; font-src 'self'; img-src 'self' data:; media-src 'self'; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'
/css/*
  Cache-Control: public, max-age=31536000, immutable
/js/*
  Cache-Control: public, max-age=31536000, immutable
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
/img/*
  Cache-Control: public, max-age=2592000
/video/*
  Cache-Control: public, max-age=2592000
`;
writeFileSync(`${OUT}/_headers`, CABECALHOS);

// Mesma lista para a Vercel (ela lê vercel.json na raiz, não _headers).
const porRota = CABECALHOS.trim().split(/\n(?=\/)/).map(b => {
  const [fonte, ...linhas] = b.split('\n');
  return { source: fonte.trim().replace(/\*$/, '(.*)'), headers: linhas.map(l => { const k = l.indexOf(':'); return { key: l.slice(0, k).trim(), value: l.slice(k + 1).trim() }; }) };
});
writeFileSync('vercel.json', JSON.stringify({ buildCommand: 'npm run build', outputDirectory: 'dist', trailingSlash: true, headers: porRota }, null, 2) + '\n');

console.log(`Pronto: ${paginas.length} páginas em ${OUT}/`);
