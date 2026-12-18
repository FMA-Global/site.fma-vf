# Grid de mini cases (galeria) — FMA

Estrutura aprovada em 15/12/2026. O grid cresce sempre mantendo esta estrutura: entram cases novos, e as regras abaixo continuam iguais.
No código, fica em `index.html`, no bloco "GRID DE MINI CASES" (`GL`, `CFG`, `build()`, `render()`).

## 1. Quem entra no grid

- Só mini cases que têm material, ou seja, fotos e vídeos cadastrados em `m`. **Nunca placeholders.**
- Mini case sem material não aparece no grid e não tem página interna. Quando o material chega, ele entra automaticamente.
- **Sem copy:** o projeto entra no grid só como thumb. A thumb não é clicável e o projeto não tem página interna. Quando a copy chegar (`d`, `s`, `e`, `a`), a página interna volta a existir e o card passa a abrir o case.

| Tem material? | Tem copy? | Grid | Página interna |
|---|---|---|---|
| não | — | não aparece | não |
| sim | não | thumb, sem clique | não |
| sim | sim | thumb, abre o case | sim, pelo modelo de `modelo-cases.md` |

### Vídeo como thumb

- Um vídeo usado como thumb toca sozinho, sem som e em loop, **no máximo os primeiros 10 s**, e depois volta ao início.
- Para a thumb, usamos um corte leve de 10 s (os iniciais, ou a partir da primeira cena com conteúdo quando o vídeo abre com tela preta, logo ou vinheta — ver `regras-de-imagem.md`), em 640×360 (ou 360×640) e sem áudio, mais um pôster (frame em 1,5 s). O pôster aparece antes de o vídeo carregar e define o tom de fundo do hover.
- No grid, cada vídeo é carregado uma vez só, quando a galeria está a ~1 tela de aparecer, e desenhado nos cards visíveis. Só tocam os vídeos com card visível; o redesenho acontece só quando há quadro novo.
- A mesma regra vale para a capa dos projetos da home quando ela for um vídeo.
- A ordem do grid é a ordem da lista `MINI`.
- Se nenhum mini case tiver material, a seção inteira fica escondida.

## 2. O card

| Item | Desktop | Celular |
|------|---------|---------|
| Altura | 230 px | 132 px |
| Largura | altura × proporção do card | altura × proporção do card |
| Espaço entre cards | 14 px | 10 px |
| Espaço entre faixas | 26 px | 16 px |
| Cantos | 14 · 14 · 0 · 14 (o canto inferior direito é reto, como no resto do site) | igual |

- **Imagem:** a primeira mídia em `m`, com as cores originais, sem filtro.
- **Legenda:** ponto + título + "· categoria". A categoria é a primeira parte de `c`; por exemplo, "Motion · 2025" vira "Motion".
- **Hover:** o card fica em destaque e o fundo da seção ganha o tom médio da imagem, escurecido para o texto creme continuar legível.
- **Clique:** abre a página interna do mini case, seguindo o modelo descrito em `modelo-cases.md`.

### Proporções

O card toma a proporção da própria mídia (ver `regras-de-imagem.md`):
- com texto ou grafismo, a proporção é exata;
- foto varia até ±12%, num ciclo pela posição (1 · 0.9 · 1.1 · 0.94 · 1.06), para o grid não ficar duro;
- tudo fica entre 0.5 e 1.9.

Por isso, fotos verticais viram cards verticais e horizontais viram cards horizontais. Nada é cortado nem esticado.

## 3. As faixas

| Faixa | Sentido | Velocidade | Ponto de partida |
|-------|---------|-----------|------------------|
| 1 | ← | 1.0 | 0.10 |
| 2 | → | 0.8 | 0.42 |
| 3 | ← | 1.2 | 0.25 |
| 4 | → | 0.9 | 0.60 |
| 5 (só desktop) | ← | 1.05 | 0.50 |

No celular são 4 faixas, com estes pontos de partida: 0.15, 0.45, 0.30 e 0.60.

- **Cada faixa começa num card diferente.** Com até 3 cases, cada faixa desloca 1 card em relação à anterior. Com mais de 3, desloca 3.
- **Sem buracos:** a sequência de cases se repete dentro da faixa até passar de cerca de 2 larguras de tela. Assim a faixa nunca mostra um vão ao deslizar, em qualquer tela, inclusive ultra-wide.

## 4. Movimento

- Todas as faixas derivam devagar o tempo todo, em sentidos alternados.
- A rolagem da página empurra as faixas, e quanto mais rápida a rolagem, mais rápido elas deslizam.
- Com a rolagem rápida, as faixas inclinam um pouco (skew), o que dá sensação de velocidade.
- As faixas crescem conforme sobem na tela: ficam menores embaixo e maiores no alto.
- **Entrada:** o mural chega de longe, pequeno e inclinado para trás, e se aproxima até ocupar a tela.
- **Saída:** quando a seção de serviços sobe por cima, o mural diminui, inclina para trás e apaga.
- Com "reduzir movimento" ativado no sistema, as faixas ficam paradas.

## 5. Como cresce

| Mini cases com material | O que acontece |
|---|---|
| 1 | as faixas repetem o mesmo case |
| 2–3 | cada faixa começa num case diferente (deslocamento de 1) |
| 4+ | deslocamento de 3 |

## 6. Adicionar um mini case

1. Adicione o case a `MINI`, com `t`, `c`, `d`, `s`, `e` e `a`, a copy no formato do PDF.
2. Adicione `m` com o material. A primeira mídia é a capa do card e da página interna.
3. Pronto: o case aparece no grid, ganha página interna e entra na sequência de "Próximo".
