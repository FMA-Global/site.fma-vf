# Modelo das internas de projetos e mini cases — FMA

Este é o modelo completo, aprovado em 15/12/2026. Não apague: ele é a base de todos os cases.
O código fica em `index.html`, no bloco "MODELO DE CASE", junto das funções `planCase()` e `caseHTML()`.

## Telas do modelo completo (rolagem horizontal)

| # | Tela | Conteúdo | Mídias |
|---|------|----------|--------|
| 1 | Capa | categoria, ano, cliente, título, "Role para explorar" | 1 (fundo) |
| 2 | O projeto | título curto + subtítulo + ficha (cliente, categoria, ano, entregas) | — |
| 3 | Entender (seção 1 da copy) | texto + 1 imagem | 1 |
| 4 | Respiro | imagem de ponta a ponta | 1 |
| 5 | Pensar (seção 2) | folha creme, texto + 1 imagem | 1 |
| 6 | Criar (seção 3) | texto + mosaico | até 3 |
| — | Galeria (opcional) | mosaicos extras, só quando há mais material | 3 por tela |
| 7 | Viver (seção 4) | vídeo (ou imagem) + texto | 1 |
| 8 | Contar (seção 5) | texto + números em destaque | — |
| 9 | Entregas | lista numerada | — |
| 10 | Assinatura | frase + "Fale com a FMA" | — |
| 11 | Próximo | próximo projeto ou mini case | (capa do próximo) |

Sempre na tela: ← Voltar, logo do cliente e "Fale com a FMA", sobre um gradiente no topo.

O modelo completo usa 8 mídias: capa + 7.

## Como o case se adapta ao material

Cada case lista o seu material em `m`, por exemplo:

```js
m: ['capa.jpg', 'foto-2.jpg', { v:'filme.mp4', poster:'filme.jpg' }, 'foto-3.jpg']
```

1. A 1ª mídia é a capa.
2. O 1º vídeo vai para a tela "Viver".
3. As demais preenchem, nesta ordem: Entender → Pensar → Viver → Respiro → Criar (até 3) → Galeria.
4. Uma tela de mídia sem material sai do case. O texto dela continua: textos que ficaram sem imagem, em sequência, se juntam numa tela de texto com até 2 colunas.
5. Criar com 2 mídias usa um mosaico de 2. Com 1 mídia, vira texto + imagem.
6. O que passar de 8 mídias vira telas de Galeria depois de Criar. Assim os projetos grandes ganham telas, e as telas do modelo não mudam.
7. Contar, Entregas, Assinatura e Próximo aparecem sempre.

| Mídias | Telas com imagem |
|--------|------------------|
| 1 | só a capa; os 4 textos viram 2 telas de 2 colunas |
| 2 | capa + Entender |
| 3 | capa + Entender + Pensar |
| 4 | + Viver |
| 5 | + Respiro |
| 6–8 | + Criar (mosaico de 1 a 3) |
| 9 ou mais | + Galerias |

## Encaixe das imagens

A interna é uma apresentação, não um modelo fixo. As telas de texto + imagem e os mosaicos tomam a proporção das mídias. A capa e o Respiro são tela cheia e, quando não há imagem no formato, trocam o grid, nunca a imagem. Sem moldura e sem fundo desfocado. Cada fallback gera um aviso. Veja `regras-de-imagem.md`.

## Quando a página interna existe

A página interna só existe quando o case tem **material** (`m`) **e copy** (`s`).
Um case com material e sem copy aparece só como thumb na galeria, sem clique. Quando a copy chegar, a página interna volta.
Um case sem material não tem página interna. Nos projetos da home, ele aparece com "Case em breve".
Veja também `grid-mini-cases.md`.

## Pré-visualizar

Adicione `?midias=N` ao endereço do site para ver todos os cases como se tivessem só N mídias (ex.: `?midias=2`).

## Vídeo principal (regra de 16/12/2026)

Quando o case tem **um único vídeo**, esse vídeo é a peça principal: todo o resto (capa, fotos, loop) é tirado dele.
Cortes do mesmo vídeo (Reels, stories) não contam como outro vídeo. A X Summit, com 3 vídeos, não entra na regra.

1. **Ordem:** Capa → O projeto (título) → **Vídeo completo** → resto do case.
2. **Sem autoplay:** o vídeo abre parado, com a capa e o botão "Assistir ao vídeo". Toca só quando a pessoa clica.
3. **Começa com som** (foi a pessoa quem pediu o play). Tem botão de ligar e desligar o som, pausar e uma barra para avançar.
4. **Ao sair da tela** (rolando para o lado, ou para baixo no celular): o vídeo é silenciado e pausado.
   **Ao voltar**, continua de onde parou, com o som como a pessoa tinha deixado.
5. **Ao fechar o case** ou passar para outro, o vídeo para e é descarregado.
6. **Arquivo:** streaming em 540p (HLS em um arquivo por vídeo, lido por partes de 6 s, em `assets/film/<case>/`), que só carrega depois do play. Videoaulas a 300 kbps, os demais a 500 kbps: o site inteiro tem limite de 256 MB por versão.
   A capa do player é a primeira foto do case na mesma orientação do vídeo.
7. Legenda queimada **não impede** o vídeo principal (a regra de legenda vale para fotos e loops).

## De onde vem o material (regras aprovadas em 16/12/2026)

1. **Só o material enviado pela FMA**, nada de fora. Fotos e thumbs prontas têm prioridade. A capa é a thumb, quando ela existe.
2. **Quando o case tem só vídeo**, o vídeo vira a capa, o loop e as fotos, para preencher o modelo, que usa até 8 mídias.
3. **Escolha das cenas:**
   - quadros nítidos, sem desfoque nem transição pela metade;
   - nenhuma cena com legenda queimada;
   - variedade: abertura, lugar, pessoas, detalhe de marca e ação;
   - sem marca de terceiros em destaque;
   - **cada imagem precisa contar algo do texto do case** (regra de 16/12/2026). Antes de entrar, a pergunta é:
     "o que este quadro mostra que a copy fala?". Se a resposta for "nada", ele não entra.
4. **Videoaulas e vídeos com apresentador falando para a câmera** (perfil 1 de `regras-de-imagem.md`, `p:'fala'` no código):
   - **no máximo 2 imagens no case:** 1 na Capa e 1 em Contexto; sem loop, Respiro, mosaico ou galeria;
   - interna curta e focada no texto; o vídeo completo continua logo depois do título;
   - rosto nunca cortado; se nada cobre a tela sem cortar, a Capa mostra a imagem inteira ao lado do título;
   - a 2ª imagem é de outro momento (cena de apoio, outra pessoa, ilustração sem texto), nunca um quadro repetido do apresentador.
5. **Loop da tela "Viver":** de 5 a 12 s de um momento com movimento, sem som. Primeiro vídeo do case → "Viver".
6. **Só ajustes técnicos:** redimensionar e comprimir, sem mudar cor ou conteúdo. Vídeo horizontal salvo dentro de um arquivo vertical é desvirado.
7. **Thumb em vídeo** (galeria e capas): 10 s sem som — os iniciais, ou a partir da primeira cena com conteúdo se o vídeo abre com tela preta, logo ou vinheta; sem rosto cortado nem legenda queimada (ver `regras-de-imagem.md` e `grid-mini-cases.md`).
8. **Vídeos acima de 400 MB** são comprimidos no Mac da FMA, na pasta `cases/_web`, em 1080p e com áudio, e os originais não são tocados.
