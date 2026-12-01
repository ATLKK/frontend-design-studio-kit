# Checklist Consolidado de 62 Regras de Qualidade UI/UX

Inspirado no padrão **Impeccable** (`pbakaus/impeccable`) combinado com **Taste Skill**, **Emil Kowalski Motion Craft** e **Flexoki 2.0**. Use antes de aprovar qualquer página ou componente.

---

## 1. Acessibilidade & Contraste (01–14)
- [ ] **01.** Texto de corpo atinge contraste mínimo **WCAG AA (`4.5:1`)** em Light e Dark.
- [ ] **02.** Texto grande (`>= 18px bold` ou `>= 24px`) e ícones funcionais atingem **`3.0:1`**.
- [ ] **03.** Hierarquia de cabeçalhos semântica (`h1` único, sem pular de `h1` para `h4`).
- [ ] **04.** Landmarks HTML reais presentes (`<header>`, `<nav>`, `<main>`, `<footer>`, `<section>`).
- [ ] **05.** Todo controle interativo usa `<button>`, `<a>`, `<input>` ou primitivo Radix (zero `<div onClick>`).
- [ ] **06.** `:focus-visible` claramente visível com `--link` (nunca `outline: none` sem substituto).
- [ ] **07.** Alvos de toque em mobile possuem mínimo **`44x44px`** (ou área clicável expandida).
- [ ] **08.** Botões somente-ícone possuem `aria-label` descritivo e ícone com `aria-hidden="true"`.
- [ ] **09.** Imagens informativas têm `alt` útil; decorativas usam `alt=""`.
- [ ] **10.** Inputs sempre vinculados a `<label htmlFor>` (placeholder nunca substitui label).
- [ ] **11.** Mensagens de erro vinculadas via `aria-describedby` e `aria-invalid="true"`.
- [ ] **12.** Cor nunca é o único canal de informação (combine ícone/texto com vermelho/verde).
- [ ] **13.** Navegação por teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc`) funciona em modais/menus.
- [ ] **14.** `@media (prefers-reduced-motion: reduce)` respeitado globalmente.

## 2. Sistema de Design & Higiene de Cores (15–24)
- [ ] **15.** Zero cores hex hardcoded fora da pasta `tokens/` ou `globals.css`.
- [ ] **16.** Fundo claro usa `#FFFCF0` (`--bg`) em vez de `#FFFFFF` estourado.
- [ ] **17.** Fundo escuro usa `#100F0F` (`--bg`) + `#1C1B1A` (`--bg-2`) em vez de `#0F172A` genérico.
- [ ] **18.** Zero gradientes roxo-índigo-ciano (`#6366F1 -> #A855F7`) de "AI slop".
- [ ] **19.** No máximo **1 cor de destaque primária** (`--accent`) para CTAs principais por tela.
- [ ] **20.** Light mode usa degraus `-600` e Dark mode usa degraus `-400` para acentos semânticos.
- [ ] **21.** Sombras discretas e tintadas — elevação depende primeiro de superfície tonal + borda `1px`.
- [ ] **22.** Raios de borda coerentes (`sm 6px`, `md 10px`, `lg 14px`) e aninhados corretamente (`outerRadius = innerRadius + padding`).
- [ ] **23.** Gráficos usam a sequência semântica Flexoki (Blue, Orange, Cyan, Magenta, Green) com legenda clara.
- [ ] **24.** Modo claro e modo escuro possuem paridade visual (nenhum elemento "quebra" ao alternar tema).

## 3. Layout, Espaçamento & Responsividade (25–36)
- [ ] **25.** Zero overflow horizontal (`scrollWidth <= innerWidth`) em `390px`, `768px`, `1280px` e `1440px`.
- [ ] **26.** Todo espaçamento segue estritamente a escala `4px / 8px` (sem valores arbitrários soltos).
- [ ] **27.** Máximo de **1 nível de aninhamento de cards** (nunca card dentro de card dentro de card).
- [ ] **28.** Containers flex/grid com texto truncável usam `min-w-0` para evitar quebra de layout.
- [ ] **29.** Conteúdo longo (nomes grandes, títulos de 3 linhas, números extensos) não estoura botões ou cards.
- [ ] **30.** Cabeçalho sticky não cobre âncoras (`scroll-margin-top` configurado) nem ocupa >15% da viewport mobile.
- [ ] **31.** A primeira dobra (above the fold) comunica valor real e tem 1 foco visual inequívoco.
- [ ] **32.** Ritmo vertical consistente entre seções (mais espaço entre grupos, menos dentro do mesmo grupo — proximidade).
- [ ] **33.** Tabelas em mobile possuem scroll horizontal contido ou adaptação limpa para cards.
- [ ] **34.** Modais/drawers são roláveis internamente quando o conteúdo excede `85dvh`.
- [ ] **35.** Usa `dvh` em vez de `100vh` rígido para evitar cortes em navegadores mobile.
- [ ] **36.** Grid quebra de forma intencional (sem deixar 1 card órfão gigante isolado sem propósito).

## 4. Tipografia & Legibilidade (37–46)
- [ ] **37.** Máximo de 2–3 famílias tipográficas (Display + Sans + Mono) carregadas sem FOUT brusco.
- [ ] **38.** Escala limpa de 4–5 tamanhos por tela com contraste hierárquico óbvio.
- [ ] **39.** Títulos display usam tracking negativo (`-0.025em` a `-0.04em`) e line-height justo (`1.05–1.15`).
- [ ] **40.** Parágrafos de leitura limitados a `55ch–68ch` com line-height `1.55–1.65`.
- [ ] **41.** Nenhum texto legível menor que `12px` (corpo mínimo `14px` em dashboards, `16px` em editorial).
- [ ] **42.** KPIs, preços, contadores e tabelas usam `font-variant-numeric: tabular-nums`.
- [ ] **43.** Textos reais e concretos (zero "Lorem ipsum", zero "Jane Doe / Acme Corp", zero buzzword vazia).
- [ ] **44.** Títulos longos usam `text-wrap: balance`; parágrafos usam `text-wrap: pretty`.
- [ ] **45.** Links no corpo do texto são distinguíveis não apenas por sutil mudança de tom (sublinhado ou contraste forte).
- [ ] **46.** Alinhamento óptico verificado entre ícones inline e texto (`items-center`, deslocamento vertical coerente).

## 5. Interação, Motion & Estados Reais (47–56)
- [ ] **47.** Todas as micro-interações e transições de UI duram **`< 300ms`**.
- [ ] **48.** Zero uso de `ease-in` em animações de entrada.
- [ ] **49.** Curvas customizadas aplicadas (`cubic-bezier(0.23, 1, 0.32, 1)` para entradas).
- [ ] **50.** Saídas são mais rápidas que entradas (`~70%` da duração).
- [ ] **51.** Apenas propriedades compostas pela GPU animadas (`transform`, `opacity`, `clip-path`).
- [ ] **52.** Ações de alta frequência (atalhos de teclado, filtros rápidos) têm resposta imediata sem atraso decorativo.
- [ ] **53.** Botões possuem feedback tátil discreto (`active:scale-[0.97]`) e estado `disabled` / `loading` com prevenção de duplo clique.
- [ ] **54.** Popovers, tooltips e menus usam Floating UI / Radix com proteção contra bordas da viewport e `transform-origin` correto.
- [ ] **55.** Todos os estados estão projetados: **Default, Hover, Active, Focus, Disabled, Loading (skeleton), Empty e Error**.
- [ ] **56.** Toasts (Sonner) são concisos, não bloqueiam ações críticas e usam semântica visual correta.

## 6. Código & Verificação Real (57–62)
- [ ] **57.** Ícones padronizados com **Lucide** (`strokeWidth={1.75}`) — zero emojis soltos como ícone de interface.
- [ ] **58.** Zero erros ou warnings críticos no console do navegador durante a interação.
- [ ] **59.** Todas as imagens e SVGs carregam sem links quebrados (`naturalWidth > 0`) e sem distorção de proporção.
- [ ] **60.** Componentes reutilizáveis complexos possuem histórias isoladas (Storybook) ou showcase verificável.
- [ ] **61.** Teste automatizado Playwright (desktop/mobile, light/dark, overflow) executado e aprovado.
- [ ] **62.** Revisão final de contenção: nenhum elemento decorativo sobrando que não sirva ao objetivo do usuário.
