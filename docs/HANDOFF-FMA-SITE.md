# FMA Site — documento de handoff para desenvolvimento

> **Para o Claude (ou dev) que vai recriar o site:** este documento descreve o protótipo aprovado do site da FMA (Financial Markets Agency). A fonte da verdade é o arquivo `index.html` do pacote, junto com a pasta `assets/`. Leia este documento inteiro antes de mexer em qualquer coisa. Depois, abra o protótipo no navegador e compare cada seção com o que está descrito aqui. Ele explica **o que** cada parte faz, **por que** foi feita assim e **quais regras não podem ser quebradas**. Os arquivos em `docs/` são as regras de conteúdo e imagem; eles também são obrigatórios.

- **Protótipo publicado:** https://claude.ai/artifact/FiEpPZrjUvR2wLkgb8m9Zg
- **Idioma do site:** português (pt-BR). Toda a copy final está no `index.html`. Não reescreva os textos; eles vêm dos PDFs aprovados pela FMA.
- **Data deste handoff:** 18/12/2026.

---

## 1. Visão geral

O site é uma **página única (one-page)** com páginas internas que abrem por cima da home: os cases de projeto e as páginas de cliente. O tom é cinematográfico, contido e confiante. O conceito visual é um "horizonte de planeta ao amanhecer": o escuro vira luz, como a dúvida vira clareza. A linha dourada e a seta da marca atravessam as cenas.

Ordem da home:

1. **Ativação** (tela de entrada: o visitante encaixa a seta 3D para "ligar" o site)
2. **Header/navbar** fixo + **menu** em tela cheia
3. **Hero/introdução** (cenas animadas por scroll em blocos, até o zoom na seta preta)
4. **Projetos** (`#cases`): cases em destaque, cada um com card de mídia + texto
5. **Galeria** (`#galeria`): mini cases em grade/carrossel com vídeos curtos
6. **Soluções 360** (`#servicos`): 7 serviços em cards empilhados com indicador 01/07
7. **Clientes** (`#clientes`): arco 3D de cards de clientes, que se quebra em 2 linhas quando falta espaço
8. **Por que a FMA** (`#numeros`): três números que contam a partir do zero
9. **Próximo passo / CTA** (`#cta`) + **modal de contato**
10. **Rodapé**

Páginas internas (overlays de tela cheia, não são modais):

- **Case** (`.csview`): rolagem horizontal no desktop, com seções Capa → O projeto → Vídeo → Contexto → Imagem → Pensar → Criar → Viver → Resultados → Entregas → Assinatura → Próximo.
- **Cliente** (`.ci`): rolagem vertical, com abertura, logo com movimento, resultados com gráficos animados, menu lateral de progresso e projetos do cliente.

---

## 2. Stack e dependências

O protótipo é **um único HTML** (cerca de 580 KB) com CSS e JS inline. Ele usa:

| Lib | Versão | Uso |
|---|---|---|
| GSAP | 3.12.5 (cdnjs) | todas as animações e timelines |
| ScrollTrigger | 3.12.5 | pin do hero, entradas por scroll, refresh |
| Lenis | 1.1.13 (jsdelivr) | scroll suave (`window.__lenis`) |
| hls.js | 1.5.13 (cdnjs, carregado sob demanda) | player dos vídeos completos dos cases (HLS) |
| Three.js | `assets/three.module.min.js` (local, import dinâmico) | seta 3D metálica da ativação |
| Google Fonts | Inter Tight 300/400, Sora 300/400/600 | Sora é a fonte de texto; Inter Tight é o fallback da display |
| GC Movark | `assets/fonts/movark-*.woff2` (light, regular, bold) | fonte display da marca |

**Recomendação para produção:** pode migrar para Next/Astro/Vite com componentes, mas **mantenha o comportamento e os números** (durações, easings, breakpoints e proporções) idênticos ao protótipo. Quebrar o HTML em módulos é desejável. Mudar o comportamento, não.

### Como rodar o protótipo localmente

```bash
cd pacote-fma-site
python3 -m http.server 4901
# abrir http://localhost:4901/index.html
```

Precisa de servidor HTTP. Abrir via `file://` quebra o import do Three.js e o HLS.

Flags de debug, que podem ser definidas antes do load:
- `window.__semAtivacao = true` pula a ativação.
- `window.__semSnap = true` desliga o passo a passo da introdução.

---

## 3. Design tokens

```css
--cream: #FEF8F3;      /* off-white "papel" */
--gold:  #C4925C;      /* ouro */
--strike: linear-gradient(90deg,#C47B25 0%,#FEBD5E 21.6%,#C47B25 58.7%,#FEBD5E 87.5%,#C47B25 100%); /* linha dourada da marca */
--disp: "GC Movark","Inter Tight",system-ui,sans-serif;  /* títulos */
--sora: "Sora",system-ui,sans-serif;                     /* texto */
fundo base: #000
```

- **Cantos:** a marca usa o canto inferior direito reto, por exemplo `border-radius: 14px 14px 0 14px` em cards e `22px 22px 0 22px` no modal. Mantenha esse detalhe.
- **Labels/eyebrows:** Sora 10–11px, `letter-spacing: .14–.16em`, caixa alta, ouro ou creme a 50–60%.
- **Cor do cliente:** cada cliente tem uma cor de destaque (`CL[i].c`). Ela só aparece em **detalhes**: pontos, marcadores, checks e o fim das barras. O conjunto sempre segue a paleta do site.
- **Reduced motion:** `prefers-reduced-motion: reduce` desliga animações e transições. Isso deve ser preservado.

---

## 4. Responsividade (regras globais)

| Variável / regra | O que faz |
|---|---|
| `--uz` | zoom geral do conteúdo em telas grandes: `clamp(1, min(W/1760, H/920), 1.7)`. É aplicado com `zoom` em `.hd-in, .mnu, .cs-flow, .gl-head, .sv-wrap, .cl-head, .cl-row, .pq-in, .ct-in, .ft-in, .ci-in>*, .ctm-box`. |
| `--ew` | **só em telas ≥ 1600px**: alarga o grid do conteúdo em telas largas e baixas (ultrawide), até 1,45×. A fórmula é `max(1, min(1.45, W/(uz*1500)))`. Afeta as larguras máximas e os gaps de Projetos, Soluções, Por que a FMA, CTA, rodapé, internas de case e de cliente, além das caixas de texto. **Não afeta a navbar nem a seção Clientes.** |
| Mobile | `< 768px` |
| Tablet | `768–1100px` (header, serviços e case com regras próprias) |
| Layout do hero | `isM = innerWidth < 768 \|\| innerWidth < innerHeight*1.15` usa o quadro mobile `M` (390×780); se não, usa o quadro desktop `D` (1280×668). |
| < 380px | o botão de contato do header mostra só a seta (`aria-label="Contato"`) |
| Telas baixas | regras para alturas ≤ 700px e ≤ 600px (espaçamentos da ativação e do modal) |

Os textos das caixas de serviço crescem pouco em telas largas: a descrição cresce até cerca de 11% e o título até cerca de 9%.

### Scroll

- **Lenis** com `lerp .1`, `touchMultiplier 1.3`, usando o callback `virtualScroll`.
- **Normalização de roda** (`window.__wheelNorm`):
  - **Mouse:** detectado quando `deltaMode 1`, ou quando `|wheelDeltaY|` é múltiplo de 120 sem `deltaX`. O delta é comprimido: até 28 vira ×1,15; acima disso vira `32.2 + (a−28)×.42`, com teto de 180.
  - **Trackpad:** linear ×1,15.
- O touch é nativo, sem `syncTouch`.

---

## 5. Seções da home — comportamento

### 5.1 Ativação (`#ativacao`)

Tela de entrada com máscara SVG e uma seta 3D em ouro metálico com chanfro (Three.js), que inclina com o movimento. Enquanto carrega imagens e fontes, uma barra de carregamento aparece; o teto é 6 segundos. Quando o carregamento termina e a seta ainda não foi encaixada, a barra pulsa. O visitante encaixa a seta no slot, o "furo" abre e o site aparece. Sem Three.js, cai num fallback 2D (`assets/ativacao/*`).

### 5.2 Header e menu

- **Header fixo:** logo FMA + texto "Financial Markets Agency" à esquerda; à direita só o **botão Contato** (pílula com seta) e o **ícone de menu**. **O botão "Projetos" foi retirado da navbar de propósito.** Ele fica só dentro do menu.
- O header muda de cor conforme o fundo da seção (variáveis `--hfg/--pbg/--pfg/--nbg`).
- **Menu em tela cheia** (`.mnu`), com modo claro/escuro. No tablet e no mobile há um véu escuro atrás (`.mnu-veu`). Links: Início, Projetos, Clientes, Resultados, entre outros.
- **Navegação por botão** (`window.__tour`): leitura de 1500ms, segmento `1.1 + |Δ|*4.2`, scroll final de 2s com ease-out.

### 5.3 Hero / introdução

- **Palco escalado:** quadros de design `D` (1280×668) e `M` (390×780), ajustados por `fit()`, que calcula `SC`, `OX` e `OY`.
- **Cena 1 (banner):**
  - título "O mercado financeiro não tolera ~~improviso~~", com a linha dourada riscando "improviso";
  - subtítulo "Estratégia, conteúdo e eventos para marcas que vivem do mercado financeiro.";
  - botões "Ver projetos" e "Fale com a FMA";
  - foto do homem no saguão à direita;
  - indicador "Scroll" centralizado.
- **Carrossel da frase:** `WORDS = ['Não','somos','uma','>','agência','que','atende','o','>','mercado','financeiro','>']`, em que `>` marca a quebra de linha.
- **Cenas seguintes:**
  - "Não somos uma agência que atende o mercado financeiro"
  - "Somos uma agência feita para ele.", com a seta preta ao lado
  - **zoom na seta preta**, que vira o fundo preto
  - em seguida, a seção Projetos já começa a subir
- **Timeline `tlT`:**
  - labels: `s1=2.5`, `s2=4.4`, `s3=5.36`;
  - pontos de parada: `REST=[0,.44,.74,1]`;
  - `DAWN=[.48,.7]`;
  - o pin do hero dura `2.2 × innerHeight`.
- **Passo a passo da introdução** (só até o zoom da seta; o resto do site rola livre):
  - cada gesto de scroll (roda, trackpad, toque, setas, PageUp/PageDown, espaço) **toca um bloco inteiro de animação** e libera assim que o bloco termina;
  - um gesto de trackpad com inércia longa conta como **um** passo;
  - subindo de Projetos, a rolagem para no fim da introdução e volta bloco a bloco;
  - a implementação usa um gate de gesto que arma depois de 160ms de pausa ou de um delta crescente, um acumulador de 18 e `Promise.race` com timeout para o `scrollTo` nunca travar;
  - `introEnd()` é cacheado e recalculado no refresh e no resize.
- **Tela larga (ultrawide), quando sobra espaço nas laterais:**
  - o bloco de texto do banner é alinhado à **margem esquerda do grid do site** (a mesma da `.pq-in`);
  - o "Scroll" continua centralizado na tela (`--indx`);
  - o brilho dourado (`.gb`) é alargado para cobrir as duas laterais e some junto com a virada para o preto no fim do zoom.
- **Mobile:** o quadro M fica ancorado à esquerda, com margem de 20px (40px no tablet).

### 5.4 Projetos (`#cases`)

- Cada case em destaque é um `.cs-item`: mídia (a thumb) + número + título + descrição + "Explorar case".
- Os cases estão em `CASES` (16 itens, entre eles F1, Golf, Wall Street, Rally Raid, Porsche Cup, Warren Buffett, A história do dinheiro, WEC, Anatomia de um Trade, Stock Car, O logo coberto, Sala IX, IX 360°, "Eu devia ter começado antes" e "Tem uma onça na sua carteira").
- A **thumb do card é sempre a 1ª mídia do case** (`k.m[0]`) e é a mesma imagem de fundo da capa da página interna. Veja `docs/regras-de-imagem.md`.
- **Pré-carregamento:** só as capas carregam depois de 1,5s. As imagens internas carregam via `IntersectionObserver` quando o case se aproxima, ou no hover/pointerdown.

### 5.5 Galeria de mini cases (`#galeria`)

- Os mini cases estão em `MINI`. A especificação da grade está em `docs/grid-mini-cases.md`.
- **Thumbs em vídeo** (`assets/thumbs/*.mp4`): 640×360 ou 360×640, crf 29, cerca de 5,6 MB no total. Cada uma tem um poster jpg.
- Há um vídeo oculto por mini case, desenhado em canvas:
  - `preload:'none'`;
  - o `src` só é definido quando a galeria está a 120% de distância da tela;
  - só tocam os vídeos com canvas visível, verificados a cada 200ms;
  - o canvas só redesenha quando `currentTime` muda.

### 5.6 Soluções 360 (`#servicos`)

- **Título** em 2 linhas, "Da concepção / ao produto final", com animação de linhas subindo. A segunda linha quebra sozinha se não couber.
- **Indicador:** 01/07 + nome do serviço ativo.
- **7 cards pretos empilhados** (dados em `SV`, chips em `CH`):
  1. Planejamento e Inteligência de Mercado
  2. Campanhas
  3. Redes Sociais e Conteúdo
  4. Produção de eventos
  5. Arte e vídeo
  6. Mídia, dados e GEO
  7. Tecnologia e CRM
- Cada serviço tem um "cursor de time" com cor própria (`TEAM`).

### 5.7 Clientes (`#clientes`)

- **Cards de cliente** (`CL`):
  - X Summit
  - INFINOX ES
  - X Capital
  - INFINOX PT
  - IMM (Instituto Mestres do Mercado)
  - Foro del Inversor
- **Arco 3D:** cada card tem logo, tag e texto curto. A largura da seção é **diferente do resto do site**, de propósito.
- **Quebra em 2 linhas** quando `(n−1)*pitch + pitch*.8 > largura*.94` (nunca no mobile).
  - A 2ª linha entra **espelhada**, vindo do outro lado, e com atraso.
  - O stagger é escalado (`kI*min(.09, .36/(count−1))`) para que o último card assente.
- Os logos estão embutidos como SVG data URI:
  - `LOGOS`: originais, sobre fundo claro;
  - `LOGOS_D`: versão colorida para fundo escuro, em que o preto vira creme;
  - `LOGOS_W`: brancos.
- O hover do card mostra miniaturas dos projetos do cliente, enquadradas com `__posFor`.

### 5.8 Por que a FMA (`#numeros`)

"Estrutura de grande agência. / Especialização de quem vive o mercado." + três números que contam a partir do zero (`data-to`): **+122%**, **6200+** e **466 mil+**, cada um com sua legenda.

### 5.9 CTA e modal de contato

- **Bloco "Próximo passo"** com chips de interesse e o botão "Fale com a FMA".
- **Modal** (`.ctm`):
  - `data-lenis-prevent`, com rolagem própria em telas baixas;
  - formulário com tags de interesse.
- **Atenção:** no protótipo o submit **só mostra a mensagem de sucesso e não envia nada.** É preciso implementar o envio real (endpoint, e-mail ou CRM), com validação e anti-spam.

### 5.10 Rodapé

- **Três colunas:** marca + slogan | Navegação | Fale com a FMA (e-mail `contato@fma-global.com`).
- **Os links de redes sociais foram retirados de propósito.**
- O e-mail usa `<wbr>` para quebrar bem no mobile.

---

## 6. Página interna de case (`.csview`)

### 6.1 Abertura

O card expande até tela cheia (clip-path animado). No desktop a página rola na **horizontal**; no tablet vertical (≤ 780px) e no mobile, em coluna vertical. A barra inferior mostra "01 CAPA" + uma linha de pontos por seção + "nn / total". Há um botão "Voltar" e o CTA "Fale com a FMA".

### 6.2 Dados de cada case

Os dados estão em `CASES[i]` / `MINI[i]`. Os textos ficam em objetos paralelos: `HEAD` (título da intro), `FILM` (slug e proporção do vídeo completo) e `STATS` (números).

| Campo | Significado |
|---|---|
| `t` | título (chave de tudo) |
| `c` | "Categoria · Ano" |
| `cl` | cliente (padrão: INFINOX) |
| `d`, `s[]`, `e[]`, `a` | descrição, textos das etapas (Contexto, Pensar, Criar, Viver, Resultados), entregas, frase de assinatura |
| `m[]` | mídias, na ordem; **`m[0]` é a thumb/capa**. Strings são imagens; `{ v, poster }` é um vídeo em loop. |
| `p:'fala'` | case de **pessoa falando para a câmera**: no máximo 2 imagens no case inteiro (veja as regras) |
| `ordem:true` | **fotos numeradas pela equipe**: as imagens seguem exatamente a ordem da lista (01 Contexto, 02 Imagem em tela cheia, 03 Pensar, 04–06 Criar; o resto vai para a galeria) |
| `capaTexto:true` | capa com texto no quadro (motion): se o recorte cortaria o texto, a capa mostra a imagem inteira ao lado ou acima do título |
| `th` | thumb em vídeo (mini cases) |

### 6.3 Motor de imagem (não simplifique)

- **`META`**: `caminho → [largura, altura, [x0,x1,y0,y1]]`. O 3º item é a **área segura**, em frações da imagem (rostos, texto, logo), que **nunca pode ser cortada**.
- **`MED(src)`**: monta o descritor da mídia (`ar`, `safe`, `txt`, `hs`). A flag `txt` vale para áreas seguras com largura maior que .5.
- **`cropFor(m, ar)`**: devolve a `object-position` que respeita a área segura nessa proporção, ou `null` se não houver como.
- **`centerPos(m, ar)`**: recorte que sempre existe, centralizado na área segura. Só é usado quando a 1ª imagem é obrigatória (thumb = capa).
- **`planCase(k)`**: distribui as mídias nas seções (`cover`, `ctx`, `full`, `pen`, `cri`, `viv`, `gal`).
  - Respeita a resolução: ampliação máxima de cerca de 1,35×.
  - Não repete imagens.
  - Usa mosaicos quando uma imagem só não cobre a área.
  - Com 1–2 mídias, gera uma página naturalmente curta.
- **Capa sem recorte forçado:** se nenhuma mídia encaixa, a capa usa o modo `.cv-fit`, com a imagem inteira sobre fundo `#0a0a0a`, ao lado do título no desktop e acima dele no mobile.
- **Avisos:** `warnImg` registra no console (`[FMA imagens]`) toda vez que uma regra precisou de alternativa.

### 6.4 Vídeo completo do case (player)

- **Arquivos:** `assets/film/<slug>/index.m3u8` + `v0.ts` (HLS) + `poster.jpg`.
- **Posição:** logo depois do título/intro.
- **Comportamento:**
  - **sem autoplay**;
  - play/pause, som liga/desliga e barra de progresso;
  - pausa e muta ao sair da tela.
- **Poster do player:**
  - não pode repetir nenhuma imagem já usada no case;
  - se todas já foram usadas, o poster é um quadro do próprio vídeo, diferente de todas elas.

### 6.5 Imagens em uso

`assets/cases/<case>/...`. Dois cases têm fotos numeradas pela equipe (`ordem:true`):

- **Golf** (`golf-n00…n06` + as que já estavam);
- **F1** (`f1-00…f1-06` + `ixb-42.5` mantida na posição 02).

Os quadros do Wall Street (`ws-7.8, 14.0, 43.5, 52.5, 65.5, 75.5, 88.3`) foram escolhidos em momentos em que o texto da animação está completo.

---

## 7. Página interna de cliente (`.ci`)

### 7.1 Estrutura

- **Abertura:** clip-path do card até tela cheia. O canto arredondado só existe **durante** a animação; aberta, a página fica **sem recorte** (`.ci.full`) e a home **não rola por trás** (`html.ci-lock`).
- **Rolagem:** a área de rolagem ocupa a tela inteira, com uma só barra, encostada na borda direita. A largura do conteúdo vem do padding (`--cw` = 1280px × `--ew`).
- **Abertura de conteúdo:** à esquerda, tag + nome + texto de apresentação (até 60ch). À direita, o **logo colorido do cliente** (`LOGOS_D`) com movimento leve: inclina seguindo o mouse e flutua devagar. Não use cópias 3D empilhadas; essa versão foi reprovada.
- **Resultados** (dados em `CR`, com a copy exata do PDF "Cases - Site FMA - Site"):
  - rótulo "Resultados · ano" + frase de destaque;
  - 3 blocos: **O ponto de partida / O que a FMA construiu / O resultado**, com texto à esquerda e gráficos à direita;
  - frase de fechamento;
  - na X Summit, os 3 blocos são **A comunidade / O evento / A FMA**, sem números de resultado.
- **Projetos do cliente** (grade) no fim.
- **Menu lateral de progresso:**
  - uma linha dourada enche conforme a leitura;
  - pontos por seção, com o ativo na cor do cliente;
  - nome da seção no hover, sempre visível a partir de 1640px;
  - clicar leva à seção;
  - abaixo de 1100px, vira uma linha fina de progresso no topo.

### 7.2 Tipos de gráfico (`crViz`)

Todos animam ao entrar na tela (`IntersectionObserver` com root na `.ci-in`), e os números contam a partir do zero (`crCount`).

| Tipo | Uso |
|---|---|
| `kpis` | números grandes com legenda, em 2 colunas |
| `ghost` | ponto de partida: valor inicial (barra pequena) dentro do **contorno tracejado** do valor posterior |
| `bars` | antes → depois, com delta (+%) |
| `vs` | comparação de crescimento (verba +224% × impressões +1.038%) |
| `funnel` | funil de mídia (IMM) |
| `range` | faixa de retenção 64–95% com marcador da média de 34,7% |
| `donut` | anel percentual (75%) |
| `dots` | 45 pontos com 5 acesos + 55% |
| `chain` | sequência numerada (cidades, frentes, programação, imprensa) |
| `strip` | 36 blocos das 9h às 22h (Foro) |
| `goal` | meta (Foro): mostra **só "150"**. Nunca "0 / 150", porque parece que o cliente vendeu 0. |
| `prog` | venda até 150, com "Esgotado em 3 de junho" |
| `days` | três dias (Foro), com o sábado em destaque |
| `event` | ficha do evento (X Summit): 17.10, local, 180 convidados, "ao vivo" pulsando |
| `check` | 6 frentes entregues (X Capital). A variante `off`, "o que faltava", usa um ponto dourado neutro, **sem risco e sem sinal de menos**. |
| `sig` | assinatura "Próximo. Preciso. Premium." palavra a palavra |

### 7.3 Regras de UI dos gráficos

- Paleta do site no conjunto; cor do cliente só em detalhes.
- **Nada de UI que deixe o cliente mal na foto:** zeros inventados, itens riscados, "0 de X". O ponto de partida é mostrado como degrau para o resultado, nunca como falha.
- Os parágrafos são a copy do PDF, **sem alteração**. Legendas e itens dos gráficos são curtos e derivados da copy.

---

## 8. Regras de conteúdo e imagem (resumo; o detalhe está em `docs/`)

- **`docs/regras-de-imagem.md`:** área segura, perfis de material (pessoa falando, evento, motion, misto), sem repetição, thumb = capa, poster do vídeo sem repetição, capa sem recorte forçado.
- **`docs/modelo-cases.md`:** como montar um case conforme o material disponível:
  - sem material → sem página interna;
  - material sem copy → só thumb na galeria;
  - capa em tela cheia;
  - vídeo único logo depois do título.
- **`docs/grid-mini-cases.md`:** especificação da grade de mini cases e das thumbs.

As regras mais violadas na prática:

1. **Nunca** usar imagem borrada, esticada ou com texto cortado.
2. **Pessoa falando para a câmera:** no máximo 2 imagens no case (capa + contexto), rosto nunca cortado e foco no texto.
3. **Thumb = capa:** a 1ª imagem do case é a do card e o fundo da capa.
4. **Fotos numeradas pela equipe:** respeitar a posição (00 capa, 01 contexto, 02 imagem, 03 pensar, 04–06 criar). Se faltar um número, manter a imagem que já está naquela posição.
5. O poster do player não repete imagem do case.
6. Toda alternativa aplicada (mosaico, capa inteira, recorte centralizado) deve ser **avisada** à equipe.

---

## 9. Desempenho

- **Peso inicial:** caiu de 57,8 MB para 14,1 MB com pré-carregamento sob demanda.
- **Limite do protótipo:** 256 MB por publicação; hoje usa cerca de 249 MB. Em produção, use CDN de vídeo (HLS com várias renditions) e imagens responsivas (AVIF/WebP com `srcset`).
- As thumbs da galeria são vídeos leves; os vídeos completos dos cases ficam em HLS e só carregam no play.
- O hero usa vídeos de 1280px (`assets/hero/sem24_1280.mp4`, `com96_1280.mp4`) + poster.

---

## 10. Checklist de aceite (compare com o protótipo)

- [ ] **Introdução:**
  - [ ] um gesto de mouse ou trackpad avança exatamente um bloco, e a rolagem é livre depois do zoom;
  - [ ] subindo, a rolagem volta bloco a bloco sem travar;
  - [ ] o toque funciona no mobile.
- [ ] **Ultrawide (ex.: 2500×830):**
  - [ ] o texto do banner fica alinhado à margem do grid;
  - [ ] o brilho dourado cobre as laterais;
  - [ ] não sobra faixa dourada depois do zoom;
  - [ ] o grid do conteúdo é mais largo (navbar e clientes não mudam).
- [ ] **Navbar:** só logo, Contato e menu.
- [ ] **Soluções:** o título "ao produto final" fica numa linha quando cabe.
- [ ] **Clientes:**
  - [ ] os 6 visíveis em 1280, 1366, 1536 e 768 (2 linhas) e em 1920 (1 linha);
  - [ ] a 2ª linha entra espelhada e com atraso;
  - [ ] todos os cards sem fundo residual.
- [ ] **Página de cliente:**
  - [ ] sem cantos brancos;
  - [ ] uma barra de rolagem só;
  - [ ] menu lateral funcionando;
  - [ ] gráficos animando;
  - [ ] Foro mostra só "150".
- [ ] **Cases:**
  - [ ] todos abrem sem erro no console;
  - [ ] thumb = capa;
  - [ ] nenhum rosto ou texto cortado;
  - [ ] o player não repete imagem.
- [ ] **Mobile (360–1280):** sem overflow horizontal.
- [ ] **Formulário de contato:** envia de verdade (a implementar).
- [ ] **Acessibilidade:**
  - [ ] `prefers-reduced-motion` desliga as animações;
  - [ ] foco visível;
  - [ ] `aria-label` nos ícones.

---

## 11. Pendências conhecidas

1. Formulário: envia por `api/contato.mjs` (Resend). Precisa da variável `RESEND_API_KEY` na Vercel; destinatários ficam no topo do arquivo.
2. INFINOX ES aparece com "Projetos 00 · entram aqui em breve" porque ainda não há cases ligados a esse cliente.
3. Capas no mobile de alguns mini cases (Psicologia, Bem-vindo, Duas pessoas) usam a capa inteira porque não há material vertical. Um corte vertical da equipe resolve.
4. **Golf no desktop:** a capa é uma foto vertical cortada para horizontal, então o balão aparece ampliado. Uma versão horizontal da foto fica melhor.
5. **IX 360°:** o quadro do player tem legenda gravada, porque a legenda aparece em toda a parte com o apresentador.

---

## 12. Mapa do código (`index.html`)

Linhas aproximadas, para orientação:

| Trecho | Linha |
|---|---|
| Tokens / `:root` | ~20 |
| Script de `--uz` e `--ew` (head) | ~86–100 |
| Ativação (HTML) | ~157 |
| Header | ~221 |
| Hero | ~444 |
| Projetos | ~792 |
| Galeria | ~848 |
| Soluções | ~903 |
| Clientes / interna de cliente | ~1086–1100 |
| Por que a FMA | ~1104 |
| CTA + modal | ~1113–1140 |
| Rodapé | ~1144 |
| Quadros do hero `D`/`M` | ~1213 |
| `fit()` | ~1253 |
| Timeline do hero | ~1495–1610 |
| Passo a passo da introdução | ~1779 |
| `CASES` | ~1835 |
| `MINI` | ~1871 |
| `META` | ~2148 |
| `centerPos` / `cropFor` | ~2160 |
| `FILM` / `HEAD` / `STATS` | ~2341 |
| `planCase` | ~2401 |
| `caseHTML` | ~2461 |
| Player HLS | ~2513 |
| `openCase` | ~2616 |
| `SV` (serviços) | ~2852 |
| `LOGOS` / `LOGOS_D` / `CL` | ~2909–2920 |
| `layoutVals` (arco de clientes) | ~2946 |
| `CR` + gráficos | ~3077–3236 |
| `openClient` | ~3238 |
| Modal de contato | ~3460 |
| Seta 3D | ~3710 |

Estilos que corrigem ou estendem regras anteriores ficam em blocos `<style>` no fim do `<body>`. Em produção, consolide esses blocos mantendo a ordem de precedência.
