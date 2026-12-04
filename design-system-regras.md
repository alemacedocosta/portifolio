# Regras de construção das telas — Design System

Estas regras valem para todas as telas do site (index, Select, Ecossistema BV e próximos projetos) e para o arquivo Penpot.

## 1. Componente antes de desenho

- Se o elemento já existe no DS, **use a instância**. Não redesenhe.
- Se ainda não existe, **crie o componente na página `design system`** (biblioteca do arquivo) e use instâncias no protótipo.
- Proibido criar variações visuais do mesmo elemento fora do DS. Consistência acima de conveniência.

## 2. Mesma coisa, mesmo componente

- Elementos iguais (bullets, tags, kickers, títulos, cards, botões, ícones) usam **o mesmo componente** em todas as páginas.
- Estados (ativo, hover, desabilitado) são componentes próprios ou variantes documentadas no DS — nunca cópias soltas.
- Exemplo: bullets do slider = `dot` (inativo) e `dot-active` (ativo). Nada de bolinha redonda em uma página e quadrada em outra.

## 3. Como instanciar

1. Abra a página `design system`.
2. Localize/ crie o componente na galeria `ds — componentes` ou na aba Assets.
3. No protótipo, use `componente.instance()` (plugin) ou arraste da aba Assets.
4. Overrides permitidos: **somente conteúdo de texto** (e estados previstos). Estilo (cor, raio, fonte, sombra) vem da matriz.

## 4. Componentes existentes (consultar antes de criar)

- Estrutura: `logo-navbar`, `navbar` (variantes **Home** e **Projetos**), `kicker`, `section-title`, `card`, `stat-card`, `filter`, `filter-active`, `tag`, `social`, `dot`, `dot-active`
- Botões: `button-primary`, `button-ghost`, `button-secondary`, `button-emphasis`
- Ícones: `arrow-up-right`, `arrow-right`, `book`, `chart`, `cross`, `doc`, `palette`, `flow`, `case`, `hourglass`, `download`, `research`, `usability`, `ui`, `visual`, `workshop`, `comm`, `problem`, `team`, `ai`

## 5. Bullets (referência)

- `dot`: 10×10, branco, contorno preto 1 px, sem raio.
- `dot-active`: 10×10, preto, sem contorno.
- Gap entre bullets: 8 px.
- Usados no index (processos — citação) e no slider do Ecossistema BV.

## 6. Exceções

- Conteúdo editorial único (imagens de projeto, textos longos) não vira componente; usa-se o componente de container mais próximo.
- Tokens seguem manuais no Penpot (a API não vincula); documentar o token usado em cada componente.

## 7. Imagens de projeto — content + imagem

Toda imagem que entra num projeto segue esta composição:

1. **Content** — ocupa a **largura máxima da área de conteúdo** (ex.: 1320 px num board de 1440 com padding 60). O fundo do content é a **cor predominante da imagem** (extraída da própria imagem).
2. **Imagem** — centralizada no content, com **100% da altura do content**. A largura é proporcional à altura (nunca distorce).
3. Se a **altura do content diminui**, a imagem diminui proporcionalmente, mantendo as proporções e continuando com 100% da altura.
4. Não usar a imagem em largura total nem com altura fixa independente do content.

```
content (largura máxima + cor predominante da imagem)
  └── imagem (centralizada, height: 100% do content, width proporcional)
```

## 8. Contents estruturais iguais entre projetos

Certos blocos não são componentes, mas também **não podem variar** de um projeto para outro. Mudam apenas os textos.

### Ficha do projeto (referência: Select)

- Board `ficha`: **1440×112**, fundo branco.
- Linha `ficha — linha`: 1440×111, **padding 24 (topo/base) e 50 (laterais)**, 4 colunas de **314 px**, **gap 28**.
- Coluna: fundo branco; alturas **42 / 42 / 42 / 63** (a última cresce com o texto).
- Label: **Montserrat 11/700**, caixa alta, line-height **1.4**, `#777777`, largura automática.
- Valor: **Montserrat 15/600**, line-height **1.4**, `#111111`, largura 310, altura automática.
- Gap entre label e valor: 5.
- Linha base `ficha — base`: 1440×1, `#ECECEC`.
- Estrutura: `nav > hero > ficha` no board do projeto, nessa ordem.

### Content de imagem

- Content na largura máxima da área útil (ex.: 1320), fundo = cor predominante da imagem.
- Imagem centralizada, 100% da altura do content, largura proporcional (sem distorcer).

Regra: ao criar um projeto novo, **copie a estrutura e as medidas** do projeto de referência; não redesenhe com valores diferentes.

## 9. Heros — mesma estrutura em todos os projetos

Referência: hero do Select.

- Board do hero: **1440×900**.
- Conteúdo: **1152 px**, posicionado em **x=144, y=323** dentro do hero.
- Título: **Fraunces 54/800**, `#951B1D`.
- Lead: **Montserrat 25/400**, `#1B1B1B`, com trecho em grifo amarelo `#FFFF1F`.
- Tags: componentes `tag`, gap 8.
- Texto “[ Role a página para ver mais ]”: **Montserrat 14/400**, `#111111`, **centralizado**.
- Seta: “↓” **Montserrat 20/400**, `#111111`, **centralizada** abaixo do texto.
- Véu sobre a imagem: `#FFF0F0` (aprox. 60%).
- Orientação: coluna, alinhada à esquerda no content; hint e seta centralizados.
- O texto do lead pode quebrar em duas linhas quando for mais longo; a estrutura e as fontes não mudam.

## 10. Construção de frames (obrigatório)

1. **Nunca deixe “Cortar conteúdo” habilitado** em frames ou objetos.
   - `clipContent = false` sempre, inclusive ao criar boards pelo plugin.
   - Se um board existente estiver com clip ativo, desligue antes de entregar.
   - Quando precisar recortar uma imagem, resolva no fill/proporção da imagem — não com clip do frame.

2. **Sempre criar frames flex com auto-layout.**
   - Todo frame novo deve ter `addFlexLayout()` (direção, alinhamento, justificativa, gaps e paddings definidos).
   - As medidas de layout devem seguir o HTML observado: largura do content, paddings, gaps, alinhamentos e ordem dos itens.
   - Preferir `fill`/`auto` a tamanhos fixos; fixar apenas o que o HTML fixa.
   - Evitar posicionamento absoluto de filhos; usar o fluxo do flex para manter o layout próximo do HTML.

3. Antes de finalizar, confira no painel:
   - “Cortar conteúdo” desmarcado.
   - Ícone de layout flex ativo no frame.
   - Gaps/paddings iguais aos do HTML de referência.

## 11. Cores e tipografias globais (biblioteca)

As matrizes dos componentes estão vinculadas a **library colors** e **library typographies**. Mudou o asset, mudou em todos os layouts.

### Cores (Assets → Colors)

`surface #FFFFFF` · `ink #111111` · `body #333333` · `muted #777777` · `line #ECECEC` · `line-soft #EEEEEE` · `wine #951B1D` · `red #FF0000` · `pink #FC8093` · `pink-soft #FFDADA` · `pink-bg #FFF0F0` · `pink-nav #F7DDDD` · `yellow #FFFF1F` · `link #B23A5B` · `bg-soft #F5F5F5` · `sky #BFD9EE`

Para trocar: **Assets → Colors → editar o hex**. Todos os componentes/instâncias vinculados acompanham (testado no `tag`).

### Tipografias (Assets → Typographies)

`tag` · `kicker/num` · `kicker/label` · `card/num` · `card/title` · `card/body` · `stat/value` · `stat/label` · `filter/label` · `logo` · `button/label` · `navbar/link` · `navbar/back` · `social/icon` · `section`

Para trocar: **Assets → Typographies → editar fonte/tamanho/peso/entrelinha**. Instâncias acompanham mesmo com override de texto (testado no `card/title` 17→18→17).

> Elementos fora de componentes (ex.: hero e ficha do projeto) continuam com estilo direto. Para entrarem no fluxo global, precisam ser componentizados ou vinculados manualmente.

### Como editar uma cor da biblioteca (passo a passo)

1. Painel esquerdo → aba **Ativos** (Assets).
2. Seção **Cores**; localize a cor (ex.: `brand / wine #951B1D`).
3. **Passe o mouse na linha da cor** e clique no **lápis (editar)** — ou botão direito → Edit.
4. No diálogo, troque o **hex** e confirme.
5. A linha deve passar a mostrar o novo hex. Se continuar o antigo, você editou o fill de uma seleção, não o asset.
6. Todos os componentes/instâncias vinculados mudam na hora.

> Clicar na cor (em vez do lápis) pode apenas aplicar/selecionar a cor, ou criar uma nova cor — não edita o asset.

### Onde cada cor aparece

| Cor | Onde |
|---|---|
| `wine` | títulos das seções (section-title) |
| `ink` | títulos de card, links da navbar, hints, números de stat |
| `pink-soft` | fundo das tags |
| `surface` | fundo de cards/stat/filter |
| `line` | bordas de filter e linha base da ficha |
| `body` | texto dos cards |
| `muted` | kickers e labels |
| `pink-nav` | fundo da navbar Home |
| `red` | números dos cards |
| `yellow` | grifo do lead |

Cores como `sky`, `paper`, `bg-soft`, `pink` e `link` podem não estar em nenhum componente — editá-las não muda nada visualmente.

## 12. Checklist antes de entregar uma tela

- [ ] Todo elemento repetível é instância do DS?
- [ ] Existe algum componente duplicado/semelhante fora do DS?
- [ ] Estados (ativo/inativo) estão componentizados?
- [ ] Overrides são só de conteúdo?
- [ ] A página usa a mesma versão dos componentes que as outras?
- [ ] Todos os frames estão com “Cortar conteúdo” **desligado**?
- [ ] Todos os frames têm **flex/auto-layout** e medidas próximas do HTML?
- [ ] Cores das matrizes estão vinculadas à biblioteca?
- [ ] Tipografias das matrizes estão vinculadas à biblioteca?
