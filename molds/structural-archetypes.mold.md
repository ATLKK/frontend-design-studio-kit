# 5 Arquétipos Divergentes Reais (Fora do Básico)

> **Regra:** Cada arquétipo abaixo quebra deliberadamente os 5 vícios de sites básicos (*topbar `h-16` padrão, `max-w-6xl` centralizado, pilha de cards simétricos, tipografia tímida, zero fisicalidade*). Veja todos rodando ao vivo e interativos em [`molds/structural-archetypes.html`](./structural-archetypes.html).

---

## 01 — Pôster Cinético + Trilho Vertical (`Kinetic Poster`)
*Inspiração real: Studio Dumbar, design gráfico japonês na web, exposições e marcas culturais ousadas.*
- **Navegação:** Trilho vertical rotacionado (`writing-mode: vertical-rl`) fixado na borda esquerda — **zero topbar horizontal**.
- **Estrutura:** Tipografia monumental (`12vw–16vw`, `line-height: 0.86`) que sangra a largura e reage ao cursor/eixo variável, dividida em duas zonas assimétricas (`68% / 32%`) com gráfico em retícula halftone.
- **Quando usar:** Lançamentos marcantes, estúdios criativos, eventos, música, moda, portfólios autorais.

## 02 — Prancheta Espacial Arrastável (`Spatial Workbench`)
*Inspiração real: Are.na, FigJam, Poolsuite, mesas de trabalho físicas.*
- **Navegação:** Dock compacto flutuante na base da tela (`bottom: 20px`) + contadores discretos nos cantos.
- **Estrutura:** Sem scroll vertical na primeira tela — a viewport é uma prancheta técnica onde artefatos reais (folha de contato, nota de estúdio, ficha técnica, amostra) podem ser **arrastados, empilhados e trazidos para frente**.
- **Quando usar:** Produtos criativos, acervos, portfólios interativos, ferramentas colaborativas, marcas com humor/personalidade.

## 03 — Instrumento Físico de Hardware (`Tactile Instrument`)
*Inspiração real: Teenage Engineering, Braun (Dieter Rams), sintetizadores e equipamentos de áudio.*
- **Navegação:** Enquadramento técnico de chassi físico com etiquetas gravadas, parafusos de canto e visor dot-matrix.
- **Estrutura:** Materialidade física real — cavidades rebaixadas, **dial rotativo manipulável**, chaves mecânicas com curso físico (`translateY`) e grade de alto-falante perfurada. Zero cards SaaS.
- **Quando usar:** Hardware, áudio, apps utilitários táteis, ferramentas de engenharia, marcas industriais/indie.

## 04 — Jornal Broadsheet com Marginalia (`Editorial Broadsheet`)
*Inspiração real: jornais impressos clássicos, Monocle, ensaios interativos de longa leitura.*
- **Navegação:** Masthead de jornal de ponta a ponta com fio duplo (`3px` + `1px`), edição e data real.
- **Estrutura:** Grade de jornal assimétrica com divisórias verticais (`column-rule`), **capitular gigante (drop-cap)**, imagem em duotone/halftone cruzando colunas e **calha externa de marginalia** (`180px`) para notas laterais.
- **Quando usar:** Publicações, ensaios, consultorias intelectuais, manifestos, relatórios anuais, arquitetura.

## 05 — Arquivo Hipertexto Brutalista por Teclado (`Command Archive`)
*Inspiração real: Bloomberg Terminal, índices cibernéticos, catálogos técnicos radicais.*
- **Navegação:** Linha de comando fixa + teclas **`J` / `K` / `Enter`** funcionando de verdade (sem `⌘K` fake!).
- **Estrutura:** Bordas secas `0px`, densidade real de dados, barra de seleção invertida de alto contraste (preto sobre amarelo-ácido `#D9FF00`), painel de inspeção ao vivo à direita com resposta em `0ms`.
- **Quando usar:** Ferramentas de alta frequência, documentação técnica densa, arquivos públicos, diretórios, DevTools.
