# 3 Moldes Artesanais do Dia a Dia (Simples, Limpos e Sem Cara de IA)

> Para 95% dos projetos reais, você não precisa inventar moda estrutural — precisa de uma **estrutura simples e clara** executada com **acabamento artesanal** (`references/artisanal-craft-details.md`).

---

## Molde 01 — Página de Produto / Landing Limpa
*Para SaaS, ferramentas, serviços e produtos digitais que precisam transmitir confiança e clareza imediata.*

- **Cabeçalho:** Simples e baixo (`h-16`), nome do produto em peso médio (sem ícone genérico em gradiente), 3 links claros e 1 ação direta à direita.
- **Primeira dobra:**
  - **Sem eyebrow com `·`**, sem pílula "Novo", sem gradiente no título.
  - Título claro em `40px–52px` (`-0.03em`, `text-wrap: balance`) + 1 frase curta e concreta (`max-w-[50ch]`).
  - **1 botão principal tátil** (com highlight `1px` no topo e sombra de contato) + link de texto discreto ao lado.
  - Abaixo (ou ao lado), uma **peça real e utilizável do produto** (ex.: lista interativa, formulário real ou prévia funcional de verdade — nunca 4 barrinhas coloridas de brinquedo).
- **Abaixo da dobra:** Em vez de 3 cards idênticos com ícone no topo, use **uma grade limpa separada por divisores finos de `1px`** (sem caixas pesadas) com títulos diretos e explicações de 2 linhas.

---

## Molde 02 — Tela de App / Painel & Configurações
*Para dashboards, CRMs, áreas logadas, listas de tarefas e painéis administrativos.*

- **Shell sereno:** Sidebar estreita (`224px`) em tom 1 degrau abaixo do fundo principal (`#F6F6F4` sobre `#FCFCFB`, ou `#141416` sobre `#0E0E10`), separada por borda `1px` quase invisível.
- **Lista / Tabela principal:**
  - Busca real funcional e filtros simples em abas limpas (sem chips coloridos demais).
  - Linhas respirando (`py-3.5`), hover sutil, números à direita com `tabular-nums`.
  - Toggles, checkboxes e botões com feedback físico (`100ms`, `scale(0.985)`).
- **Detalhes que elevam:** Raios aninhados corretamente (`outer = inner + padding`), estados reais de vazio/carregamento/seleção, e alternância Light/Dark coerente.

---

## Molde 03 — Página de Leitura / Documentação / Notas
*Para blogs técnicos, manuais, páginas institucionais de texto, manifestos e produtos editoriais.*

- **Medida de leitura rigorosa:** Coluna principal centrada ou levemente deslocada com `max-w-[62ch]`, corpo `16px–17px`, `line-height: 1.65`.
- **Tipografia humana:** `Newsreader` ou `STIX Two Text` nos títulos (sem abusar de itálico decorativo) pareada com `IBM Plex Sans` ou `Figtree` na interface.
- **Sem poluição:** Zero cards ao redor de parágrafos; separação por espaço negativo generoso (`48px–72px`) e fios horizontais discretos de `1px`.
