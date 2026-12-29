# Site da HARMONIE | Estética

Site estático em HTML, CSS e JavaScript puro. Não há nada para instalar além do [Node.js](https://nodejs.org) 20 ou mais novo.

```
npm run build      gera o site pronto em dist/
npm run preview    abre em http://localhost:4173
```

O primeiro build precisa de internet (baixa o Tailwind e o esbuild para o cache do computador, fora do projeto).

## Onde mudar cada coisa

| Quero mudar | Arquivo |
|---|---|
| WhatsApp, endereço, horários, e-mail, domínio | `site.config.mjs` |
| Tratamentos, casos, depoimentos, certificados, dúvidas | `src/content/home.mjs` |
| Artigos do blog | `src/content/blog.mjs` |
| Privacidade, LGPD e termos | `src/content/legal.mjs` |
| Textos fixos das páginas | `src/pages/` |
| Cores e fontes | `tailwind.config.cjs` e `src/styles/app.css` |
| Fotos e vídeo | `public/img/` e `public/video/` |

Para tirar do site tudo sobre toxina botulínica: `mostrarToxina: false` em `site.config.mjs`.

Fotos novas: salve `nome.webp` em `public/img/`. Se houver também `nome.avif` (mais leve), o site usa sozinho.

Depois de qualquer mudança, rode `npm run build` e publique de novo.

## Estrutura

```
site.config.mjs     dados da clínica
build.mjs           monta as páginas em dist/
public/             vai para o site como está (imagens, vídeo, ícones)
src/content/        textos
src/pages/          modelos das páginas
src/lib/            blocos de HTML, <head> e funções de apoio
src/scripts/        JavaScript do navegador
src/styles/         CSS
src/fonts, icons, vendor   fontes, ícones Lucide e Lenis usados no site
scripts/preview.mjs servidor local com os cabeçalhos de segurança reais
dist/               site pronto (gerado, não editar)
```

## Publicar

O que vai para o ar é só o conteúdo de `dist/`.

Cloudflare Pages: comando de build `npm run build`, pasta de saída `dist`. Os cabeçalhos de segurança e cache estão em `dist/_headers`, formato lido por Cloudflare Pages e Netlify.
