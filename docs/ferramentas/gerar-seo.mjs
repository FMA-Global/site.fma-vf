// Gera as páginas que o Google e as IAs leem (projetos, serviços, sitemap, llms.txt) a partir dos textos do index.html.
// Rodar na raiz do site depois de mudar um case ou serviço:  node docs/ferramentas/gerar-seo.mjs
import { readFileSync as ler, writeFileSync as gravar, mkdirSync, rmSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
const BASE = 'https://fma-global.com', HOJE = new Date().toLocaleDateString('sv-SE', { timeZone:'America/Sao_Paulo' });
let home = ler('index.html', 'utf8');
const pega = (ini, fim) => { const a = home.indexOf(ini); if (a < 0) throw Error('não achei ' + ini); return home.slice(a + ini.length, home.indexOf(fim, a) + fim.length); };
const js = t => Function('return ' + t.replace(/;\s*$/, ''))();
const CASES = js(pega('const CASES = ', '} ];')), MINI = js(pega('const MINI = ', '} ];')), HEAD = js(pega('const HEAD = ', '};')), STATS = js(pega('const STATS = ', '};')), SV = js(pega('const SV = ', '] ];'));
const CL = js(pega('const CL = ', '} ];'));
const WA = home.match(/WA_NUM = '(\d+)'/)[1];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const slug = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const corta = (s, n = 155) => s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '').replace(/[,;:.]$/, '') + '…';
const TIT = t => t.replace(/\.$/, '');
const dim = {}; const tam = f => dim[f] ??= execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', f]).toString().match(/\d+(?=\n|$)/g).slice(-2).map(Number);
const todos = [...CASES, ...MINI].map(k => { const [cat, ano] = k.c.split(' · ');
  const fotos = (k.m || []).map(x => typeof x === 'string' ? x : x.poster).filter(f => f && existsSync(f));
  return { ...k, nome:TIT(k.t), slug:slug(k.t), cat, ano, cliente:k.cl || 'INFINOX', fotos, ent:k.e.split('·').map(x => x.trim()) }; });
const ORG = { '@type':'Organization', '@id':BASE + '/#organizacao', name:'FMA', alternateName:['Financial Markets Agency', 'FMA Global'], url:BASE + '/', logo:BASE + '/img/apple-touch-icon.png', image:BASE + '/img/compartilhar.jpg',
  slogan:'The Marketing Authority for Financial Markets.', description:'A FMA (Financial Markets Agency) é uma agência de marketing especializada no mercado financeiro, com sede em São Paulo. Faz estratégia, conteúdo, mídia, produção audiovisual e eventos para marcas do setor.',
  email:'contato@fma-global.com', telephone:'+' + WA, address:{ '@type':'PostalAddress', addressLocality:'São Paulo', addressRegion:'SP', addressCountry:'BR' },
  contactPoint:{ '@type':'ContactPoint', contactType:'sales', email:'contato@fma-global.com', telephone:'+' + WA, availableLanguage:['pt-BR'] },
  knowsAbout:['Marketing para o mercado financeiro', ...SV.map(s => s[0]), 'Generative Engine Optimization'] };
const REF = { '@id':ORG['@id'] };
const ld = g => `<script type="application/ld+json">${JSON.stringify({ '@context':'https://schema.org', '@graph':g }).replace(/</g, '\\u003c')}</script>`;
const migas = l => ({ '@type':'BreadcrumbList', itemListElement:l.map(([n, u], i) => ({ '@type':'ListItem', position:i + 1, name:n, item:BASE + u })) });
const CSS = ler('docs/ferramentas/paginas.css', 'utf8').trim();
const logo = home.match(/<a class="ft-logo"[^>]*>(<svg[\s\S]*?<\/svg>)/)[1].replace(/<path class="lg"[^>]*\/>/, '').replace('<svg ', '<svg aria-hidden="true" ');
const pagina = ({ url, titulo, desc, img, grafo, corpo, noindex }) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<meta name="robots" content="max-image-preview:large">
<link rel="canonical" href="${BASE + url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="FMA · Financial Markets Agency">
<meta property="og:locale" content="pt_BR">
<meta property="og:url" content="${BASE + url}">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${BASE}/${img || 'img/compartilhar.jpg'}">
<meta name="twitter:card" content="summary_large_image">
${ld(grafo)}`}
<meta name="theme-color" content="#000000">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/img/favicon-96.png" type="image/png" sizes="96x96">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/movark-regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@300;400;600&display=swap">
<style>
${CSS}
</style>
</head>
<body>
<header class="topo"><a class="logo" href="/" aria-label="FMA, página inicial">${logo}</a><nav aria-label="Principal"><a href="/projetos">Projetos</a><a href="/servicos">Serviços</a><a class="bt" href="https://wa.me/${WA}" rel="noopener">Fale com a FMA</a></nav></header>
<main>
${corpo}
</main>
<footer><p>FMA · Financial Markets Agency<br>São Paulo · Brasil</p><nav aria-label="Rodapé"><a href="/">Início</a><a href="/projetos">Projetos</a><a href="/servicos">Serviços</a><a href="/politica-de-privacidade">Política de Privacidade</a><a href="mailto:contato@fma-global.com">contato@fma-global.com</a></nav></footer>
</body>
</html>
`;
// versões leves das fotos aprovadas (mesma imagem, sem corte): 1400 px nas páginas e 720 px nos cards
mkdirSync('assets/paginas', { recursive:true });
const leve = (f, max) => { const o = `assets/paginas/${f.split('/').pop().replace(/\.\w+$/, '')}-${max}.jpg`; if (!existsSync(o)) execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '72', ...(Math.max(...tam(f)) > max ? ['-Z', max] : []), f, '--out', o]); return o; };
const foto = (orig, alt, eager, max = 1400) => { const f = leve(orig, max), [w, h] = tam(f); return `<img src="/${f}" width="${w}" height="${h}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`; };
const card = k => `<li><a href="/projetos/${k.slug}">${k.fotos[0] ? foto(k.fotos[0], k.nome, false, 720) : ''}<span class="mt">${esc(k.cliente)} · ${esc(k.cat)} · ${k.ano}</span><h3>${esc(k.nome)}</h3><p>${esc(k.d)}</p></a></li>`;
const chamada = `<section class="cta"><h2>Qual é o próximo movimento da sua marca?</h2><p>Fale com a FMA pelo WhatsApp ou por <a href="mailto:contato@fma-global.com">contato@fma-global.com</a>.</p><a class="bt" href="https://wa.me/${WA}" rel="noopener">Fale com a FMA</a></section>`;
rmSync('projetos', { recursive:true, force:true }); mkdirSync('projetos');
todos.forEach((k, i) => {
  const url = '/projetos/' + k.slug, st = STATS[k.t] || [], [capa, ...resto] = k.fotos;
  const secs = k.s.map(([r, t, x], j) => `<section class="bl"><p class="mt">${esc(r)}</p><h2>${esc(t || r)}</h2><p>${esc(x)}</p></section>${resto[j] ? `<figure>${foto(resto[j], `${k.nome}: ${t || r}`)}</figure>` : ''}`).join('\n');
  const mais = [1, 2, 3].map(d => todos[(i + d) % todos.length]);
  gravar(`projetos/${k.slug}.html`, pagina({ url, titulo:`${k.nome} · Case da FMA`, desc:corta(k.d), img:capa,
    grafo:[ORG, migas([['Início', '/'], ['Projetos', '/projetos'], [k.nome, url]]), { '@type':'Article', '@id':BASE + url + '#case', headline:corta(k.nome, 110), description:k.d, inLanguage:'pt-BR', mainEntityOfPage:BASE + url, image:k.fotos.slice(0, 4).map(f => `${BASE}/${f}`), datePublished:'2026-12-26', dateModified:HOJE, author:REF, publisher:REF, about:{ '@type':'Thing', name:k.cliente }, keywords:k.ent.join(', ') }],
    corpo:`<nav class="mi" aria-label="Você está em"><a href="/">Início</a> / <a href="/projetos">Projetos</a> / <span>${esc(k.nome)}</span></nav>
<h1>${esc(k.nome)}</h1>
${HEAD[k.t] ? `<p class="fr">${esc(HEAD[k.t])}</p>` : ''}
<p class="ab">${esc(k.d)}</p>
<dl><div><dt>Cliente</dt><dd>${esc(k.cliente)}</dd></div><div><dt>Categoria</dt><dd>${esc(k.cat)}</dd></div><div><dt>Ano</dt><dd>${k.ano}</dd></div></dl>
${capa ? `<figure class="capa">${foto(capa, k.nome, true)}</figure>` : ''}
${st.length ? `<section class="nu"><h2>Resultados em números</h2><ul>${st.map(([n, t]) => `<li><b>${esc(n)}</b> <span>${esc(t)}</span></li>`).join('')}</ul></section>` : ''}
${secs}
<section class="bl"><h2>O que a FMA entregou</h2><ul class="en">${k.ent.map(e => `<li>${esc(e)}</li>`).join('')}</ul></section>
<p class="as">${esc(k.a)}</p>
<section class="ma"><h2>Outros projetos</h2><ul class="gr">${mais.map(card).join('')}</ul></section>
${chamada}` }));
});
gravar('projetos.html', pagina({ url:'/projetos', titulo:'Projetos · Cases de marketing no mercado financeiro · FMA', desc:'Cases da FMA para marcas do mercado financeiro: campanhas, eventos, motion, vídeo, lançamentos e mídia, com contexto, entregas e resultados.', img:todos[0].fotos[0],
  grafo:[ORG, migas([['Início', '/'], ['Projetos', '/projetos']]), { '@type':'CollectionPage', name:'Projetos da FMA', url:BASE + '/projetos', inLanguage:'pt-BR', publisher:REF, mainEntity:{ '@type':'ItemList', itemListElement:todos.map((k, i) => ({ '@type':'ListItem', position:i + 1, name:k.nome, url:`${BASE}/projetos/${k.slug}` })) } }],
  corpo:`<nav class="mi" aria-label="Você está em"><a href="/">Início</a> / <span>Projetos</span></nav>
<h1>Projetos</h1><p class="ab">Estratégia, conteúdo e eventos para marcas que vivem do mercado financeiro.</p>
<ul class="gr">${todos.map(card).join('\n')}</ul>\n${chamada}` }));
gravar('servicos.html', pagina({ url:'/servicos', titulo:'Serviços de marketing para o mercado financeiro · FMA', desc:'Planejamento, campanhas, redes sociais, eventos, vídeo, mídia, GEO, tecnologia e CRM para marcas do mercado financeiro. Da concepção ao produto final.',
  grafo:[ORG, migas([['Início', '/'], ['Serviços', '/servicos']]), ...SV.map(([n, d]) => ({ '@type':'Service', name:n, description:d, provider:REF, areaServed:'BR', audience:{ '@type':'BusinessAudience', name:'Empresas do mercado financeiro' } }))],
  corpo:`<nav class="mi" aria-label="Você está em"><a href="/">Início</a> / <span>Serviços</span></nav>
<h1>Serviços de marketing para o mercado financeiro</h1><p class="ab">Não somos uma agência que atende o mercado financeiro. Somos uma agência feita para ele. Da concepção ao produto final, em sete frentes.</p>
${SV.map(([n, d]) => `<section class="bl"><h2>${esc(n)}</h2><p>${esc(d)}</p></section>`).join('\n')}
<section class="ma"><h2>Projetos</h2><ul class="gr">${todos.slice(0, 3).map(card).join('')}</ul><p><a href="/projetos">Ver todos os projetos</a></p></section>\n${chamada}` }));
gravar('404.html', pagina({ titulo:'Página não encontrada · FMA', desc:'Esta página não existe.', noindex:true, corpo:`<h1>Página não encontrada</h1><p class="ab">O endereço mudou ou não existe.</p><p><a class="bt" href="/">Ir para o início</a></p>` }));
const urls = ['/', '/projetos', '/servicos', ...todos.map(k => '/projetos/' + k.slug), '/politica-de-privacidade'];
gravar('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${BASE + u}</loc><lastmod>${HOJE}</lastmod></url>`).join('\n')}\n</urlset>\n`);
gravar('robots.txt', `# Buscadores e assistentes de IA podem ler o site inteiro\nUser-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${BASE}/sitemap.xml\n`);
gravar('llms.txt', `# FMA · Financial Markets Agency\n\n> ${ORG.description}\n\n${home.match(/name="description" content="([^"]*)"/)[1]}\n\n## Serviços\n\n${SV.map(([n, d]) => `- [${n}](${BASE}/servicos): ${d}`).join('\n')}\n\n## Clientes\n\n${CL.map(c => `- ${c.nome} (${c.tag}): ${c.txt}`).join('\n')}\n\n## Projetos\n\n${todos.map(k => `- [${k.nome}](${BASE}/projetos/${k.slug}): ${k.d}`).join('\n')}\n\n## Contato\n\n- E-mail: contato@fma-global.com\n- WhatsApp: https://wa.me/${WA}\n- São Paulo, Brasil\n`);
// página inicial: dados da empresa e serviços já escritos no HTML (o script da página os substitui pelos cards animados)
home = home.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, () => ld([ORG, { '@type':'WebSite', '@id':BASE + '/#site', url:BASE + '/', name:'FMA', alternateName:'Financial Markets Agency', inLanguage:'pt-BR', publisher:REF }]));
home = home.replace(/<div class="sv-list">[\s\S]*?<\/div>/, () => `<div class="sv-list">${SV.map(([n, d]) => `<article><h3>${esc(n)}</h3><p>${esc(d)}</p></article>`).join('')}</div>`);
gravar('index.html', home);
console.log(todos.length, 'projetos;', urls.length, 'endereços no sitemap; sem foto:', todos.filter(k => !k.fotos.length).map(k => k.nome));
