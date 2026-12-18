# FMA — Financial Markets Agency

Site institucional da FMA, agência de marketing especializada no mercado financeiro.

Protótipo aprovado: [claude.ai/artifact/FiEpPZrjUvR2wLkgb8m9Zg](https://claude.ai/artifact/FiEpPZrjUvR2wLkgb8m9Zg)

## Como rodar

Precisa de servidor HTTP (abrir via `file://` quebra o import do Three.js e o HLS):

```bash
python3 -m http.server 4901
# abrir http://localhost:4901
```

Flags de debug (definir antes do load):
- `window.__semAtivacao = true` — pula a ativação
- `window.__semSnap = true` — desliga o passo a passo da introdução

## Stack

| Lib | Versao | Uso |
|---|---|---|
| GSAP | 3.12.5 (cdnjs) | animacoes e timelines |
| ScrollTrigger | 3.12.5 | pin do hero, entradas por scroll |
| Lenis | 1.1.13 (jsdelivr) | scroll suave (`window.__lenis`) |
| HLS.js | 1.5.13 (cdnjs, sob demanda) | player de video dos cases (HLS) |
| Three.js | `assets/three.module.min.js` | seta 3D da ativacao |
| Google Fonts | Inter Tight 300/400, Sora 300/400/600 | tipografia |
| GC Movark | `assets/fonts/movark-*.woff2` | fonte display da marca |

## Estrutura

```
index.html                  # pagina unica (HTML + CSS + JS inline, ~580 KB)
assets/
  ativacao/                 # sequencia de abertura (encaixe da seta)
  cases/                    # imagens e loops de video dos cases
  film/                     # videos HLS (m3u8 + segmentos .ts)
  fonts/                    # GC Movark (woff2)
  hero/                     # video/imagem do hero
  menu/                     # icones do menu
  thumbs/                   # thumbnails dos cases (video 10s + poster)
  contatoArrow.svg          # seta do botao de contato
  three.module.min.js       # Three.js (local)
  case-{1..5}.jpg           # imagens de exemplo
docs/
  HANDOFF-FMA-SITE.md       # documento de handoff completo
  regras-de-imagem.md       # regras de imagem e area segura
  modelo-cases.md           # modelo das internas de projetos
  grid-mini-cases.md        # especificacao da grade de mini cases
```

## Design tokens

```css
--cream: #FEF8F3;      /* off-white "papel" */
--gold:  #C4925C;      /* ouro */
--strike: linear-gradient(90deg, #C47B25, #FEBD5E, #C47B25, #FEBD5E, #C47B25);
--disp: "GC Movark", "Inter Tight", system-ui, sans-serif;
--sora: "Sora", system-ui, sans-serif;
fundo: #000
```

Cantos: o canto inferior direito e reto (`border-radius: 14px 14px 0 14px`).

## Responsividade

| Breakpoint | Regra |
|---|---|
| `--uz` | zoom geral em telas grandes: `clamp(1, min(W/1760, H/920), 1.7)` |
| `--ew` | alarga o grid em ultrawide (>= 1600px), ate 1.45x |
| Mobile | < 768px |
| Tablet | 768-1100px |
| Hero layout | `isM = innerWidth < 768 ou innerWidth < innerHeight*1.15` |

## Secoes da home

1. Ativacao (encaixe da seta 3D)
2. Header/navbar fixo + menu
3. Hero/introducao (cenas por scroll em blocos)
4. Projetos (`#cases`) — 3 cases em destaque
5. Galeria (`#galeria`) — 20+ mini cases em grade
6. Solucoes 360 (`#servicos`) — 7 servicos empilhados
7. Clientes (`#clientes`) — arco 3D de cards
8. Por que a FMA (`#numeros`) — tres numeros animados
9. CTA (`#cta`) + modal de contato
10. Rodape

## Pendencias

1. Envio real do formulario de contato (endpoint, e-mail ou CRM)
2. INFINOX ES sem cases ligados ("em breve")
3. Algumas capas mobile usam capa inteira por falta de material vertical
4. Em producao: CDN de video (HLS com varias renditions) e imagens responsivas (AVIF/WebP com srcset)

## Documentacao

Veja `docs/HANDOFF-FMA-SITE.md` para o documento completo de handoff, incluindo checklist de aceite, mapa do codigo e regras detalhadas de cada secao.
