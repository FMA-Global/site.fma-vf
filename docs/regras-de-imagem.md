# Regras de imagem — FMA

Revisadas em 17/12/2026. Valem para todas as imagens e vídeos do site.
As internas são **apresentações**: precisam ser bonitas e inspiradoras, não um modelo fixo de caixas de imagem. O layout se adapta ao material, seja horizontal, vertical ou quadrado.

## Fotos aprovadas no Drive (regra de 23/12/2026, vale por cima das demais)

- A fonte é a pasta do case no Drive, em *11. Site › Inventário*. A capa é a `00. Capa` e as fotos seguem a numeração. O que está na subpasta `Nao` foi reprovado.
- Case com pasta no Drive mostra **só** essas fotos, todas elas, inclusive nos cases de pessoa falando. Número que falta fica sem imagem: não entra quadro de vídeo nem arte de outra pasta. O vídeo em loop e o player continuam.
- Capa com texto na arte leva `capaTexto:true` e aparece inteira, com o título fora dela.
- Exceção pedida pela FMA: a Stock Car mantém o quadro `stock-38.5` na posição 03.

## Proibido, em qualquer situação

- **Moldura ou fundo desfocado** para uma imagem que não cabe no espaço.
- **Imagem esticada** ou ampliada além de 110%. A capa tolera até 135%, só por causa das telas ultra-wide.
- **Texto ou assunto principal cortado.** Cada mídia tem uma área segura, e o recorte nunca entra nela.

## Ordem de decisão

1. **Melhor opção, sempre:** uma imagem **no mesmo formato** do espaço.
2. **Segunda opção:** **trocar o grid**, nunca a imagem. Exemplos:
   - três verticais ficam **coladas lado a lado**, e não empilhadas;
   - horizontais ficam em **pares empilhados**;
   - numa tela vertical, horizontais ficam empilhadas.
3. **Quando nada encaixa:**
   - a capa usa o melhor recorte possível;
   - o Respiro **sai do case**, e o case fica com menos telas.
4. **Sempre que a 1ª opção não acontecer, há aviso:**
   - o site registra o aviso no console;
   - com `?imagens` no fim do endereço, os avisos aparecem na tela;
   - **o Claude informa no chat** a cada vez que monta ou atualiza um case.

## Como cada espaço se comporta

| Espaço | Comportamento |
|---|---|
| **Capa** (sempre tela cheia) | Uma mídia no formato da tela de quem vê. Senão, mosaico de tela cheia: verticais lado a lado numa tela horizontal, horizontais empilhadas numa tela vertical. A 1ª mídia do case (curadoria) tem prioridade; imagem com texto evita a capa; loop não vira capa. |
| **Respiro** (tela cheia) | Igual à capa. Se nem o mosaico encaixa, a tela sai. |
| **Entender, Pensar e Viver** (texto + mídia) | **A figura toma a proporção da mídia**: horizontal fica larga, vertical fica alta. Nada é cortado. |
| **Criar e Galeria** (mosaico) | **Mosaico justificado**: verticais em colunas inteiras, coladas; horizontais em pares empilhados. No celular, verticais em pares lado a lado e horizontais uma por linha. |
| **Próximo** | A figura toma a proporção da capa do próximo case. |
| **Card da home** (tamanho fixo) | A mídia que encaixa no card com recorte seguro. Se nenhuma encaixa, há aviso, e é preciso enviar uma imagem no formato. |
| **Galeria de mini cases** | O card toma a proporção da mídia (ver `grid-mini-cases.md`). |

## Área segura

- Em `META` (`index.html`), cada mídia tem `[largura, altura, área segura]`. A área segura é `[x0, x1, y0, y1]`, em frações da imagem.
- **Foto sem área definida:** o centro, `[.3, .7, .25, .75]`.
- **Telas de motion e imagens com texto:** a área cobre todo o texto. Se não for definida, nada pode ser cortado.
- O recorte só é permitido se a área segura inteira continua visível. O enquadramento (`object-position`) é calculado para isso.

## Perfil do material (regras de 17/12/2026)

Antes de montar um case, o material é classificado em um perfil. O Claude informa no chat qual perfil usou, quais imagens entraram e o motivo de qualquer exceção.

### 1. Pessoa falando para a câmera (vídeo simples)

Vale para videoaulas e vídeos com apresentador, mesmo quando têm algumas cenas de apoio ou telas de motion. No código, o case leva `p:'fala'`.

- **No máximo 2 imagens no case inteiro:** 1 na Capa e 1 em Contexto. Sem loop, sem Respiro, sem mosaico, sem galeria. O vídeo completo (player) não conta como imagem.
- **A interna é focada no texto:** Capa → O projeto → Vídeo → Contexto (com a 2ª imagem) → etapas de texto → Resultados → Entregas.
- **Rosto nunca cortado.** A área segura cobre a cabeça inteira, com folga. Se nenhum enquadramento cobre a tela sem cortar o rosto (ou sem ampliar demais a imagem), a Capa mostra a imagem **inteira**, ao lado do título (desktop) ou acima dele (celular), sobre fundo escuro.
- A 2ª imagem é de outro momento ou enquadramento (cena de apoio, outra pessoa, ilustração sem texto). Nunca dois quadros quase iguais do apresentador.
- Casos atuais: Lições de Madrid, Curiosidades do Mercado, Do Zero ao Plano, Bem-vindo ao IMM, A História da Psicologia Financeira, Shark, Duas pessoas.

### Thumb = capa (regra de 17/12/2026)

- A 1ª imagem da lista do case é a thumb: ela aparece no card da home e é sempre o fundo da capa (com o título), em qualquer tela.
- O enquadramento centraliza a área segura da imagem; se o formato for muito diferente, pode cortar as bordas (ex.: foto de grupo larga no celular).
- Exceção: cases de pessoa falando, em que o rosto inteiro vem antes (perfil 1).

### Capa do vídeo (poster) sem repetição

- A imagem de capa do player do vídeo não pode repetir nenhuma imagem já usada no case (capa, figuras, loop). Se todas as imagens já foram usadas, o poster é um quadro do próprio vídeo, diferente de todas elas.

### Capa sem recorte forçado (todos os perfis)

- Nunca usar um recorte forçado na Capa (ex.: vídeo vertical esticado para o formato horizontal, cortando a cabeça). Quando nada encaixa, a mídia aparece inteira ao lado do título. Exemplo: O legado de Warren Buffett no desktop.

### 2. Evento

- **Recortes do vídeo e fotos valem igual**, nenhum tem prioridade. Entra o que contar melhor a história: espaço, público, palco, detalhes, bastidores, ativações.
- Fotos não são obrigatórias; o case pode ser montado só com recortes do vídeo.
- A ordem das imagens segue o texto: Contexto → Pensar → Criar → Viver → Contar.

### 3. Motion, animação e vídeo de produto

- Recortes de telas com texto e gráficos, com o texto inteiro dentro da área segura.
- Nada de transição pela metade.

### 4. Misto (apresentador + motion, cenas encenadas ou tela gravada)

- Rosto do apresentador sempre inteiro. Se o vídeo é basicamente o apresentador falando, vale o perfil 1 (máximo 2 imagens).
- O resto do case vem das telas de motion, cenas encenadas e gravações de tela anotadas.

## Sem repetição (todos os perfis)

- Dois recortes da mesma cena ou do mesmo plano não entram juntos (ex.: o mesmo slide com e sem anotação, a mesma pessoa no mesmo cenário).
- Recortes do mesmo vídeo: pelo menos 3 s de distância e visualmente diferentes.
- A mesma imagem não aparece duas vezes na interna.
- O loop também conta: se ele mostra a mesma cena de uma foto, um dos dois sai.

## Thumbnail (galeria, home, hover de clientes)

- Prioridade: thumb oficial enviada → KV → trecho do vídeo.
- Trecho do vídeo: 10 s, sem som, em loop. Se o vídeo abre com tela preta, logo ou vinheta, o trecho começa na primeira cena com conteúdo.
- A thumb segue as mesmas regras de rosto (inteiro) e de legenda queimada (sem).
- Formato do arquivo: 640×360 (ou 360×640), carregado só quando a galeria chega perto da tela.
- Fora das internas (hover e página de clientes), a miniatura usa o enquadramento da área segura, nunca o centro cego.

## O que a imagem mostra

- Cada imagem precisa contar algo do texto do case. Close de rosto falando: no máximo um por case, nunca em Capa ou Respiro.
- Detalhes em `modelo-cases.md` (De onde vem o material, item 4).

## Material

- **Vídeo vertical em 4K:** permite tirar um recorte horizontal de tela cheia (2160×1215). Foi feito no Golf.
- **Vídeo vertical em 1080p:** não permite. Para capa e Respiro horizontais, vale o mosaico, com aviso.
- **Exportar:** fotos com até 1920 px (2160 px quando vierem de 4K) e loops em 1080p.

## Avisos atuais (16/12/2026)

- **Porsche Cup e WEC (desktop):** a capa e o Respiro usam mosaico de verticais, porque só existe material vertical em 1080p. Para resolver, enviar fotos ou vídeo horizontais.
- **IX Beyond the Grid e A história do dinheiro (celular):** a capa usa horizontais empilhadas, porque não existe material vertical. Para resolver, enviar uma imagem vertical.
