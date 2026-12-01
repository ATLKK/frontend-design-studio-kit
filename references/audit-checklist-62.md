# Checklist Consolidado de 62 Regras de Qualidade UI/UX (v3.0)

Combina engenharia de qualidade (**Impeccable**), prevenção real de **AI Slop Geração 1 e Geração 2** (descobertas de fóruns/designers), **Emil Kowalski Motion Craft** e verificação em navegador real.

---

## 1. Acessibilidade & Contraste (01–14)
- [ ] **01.** Texto de corpo atinge contraste mínimo **WCAG AA (`4.5:1`)** em todos os temas ativos.
- [ ] **02.** Texto grande (`>= 18px bold` ou `>= 24px`) e ícones funcionais atingem **`3.0:1`**.
- [ ] **03.** Hierarquia de cabeçalhos semântica (`h1` único, sem pular de `h1` para `h4`).
- [ ] **04.** Landmarks HTML reais presentes (`<header>`, `<nav>`, `<main>`, `<footer>`).
- [ ] **05.** Todo controle interativo usa `<button>`, `<a>`, `<input>` ou primitivo Radix (zero `<div onClick>`).
- [ ] **06.** `:focus-visible` claramente visível (nunca `outline: none` sem substituto).
- [ ] **07.** Alvos de toque em mobile possuem mínimo **`44x44px`**.
- [ ] **08.** Botões somente-ícone possuem `aria-label` descritivo e ícone com `aria-hidden="true"`.
- [ ] **09.** Imagens informativas têm `alt` útil; decorativas usam `alt=""`.
- [ ] **10.** Inputs vinculados a `<label htmlFor>` (placeholder nunca substitui label).
- [ ] **11.** Mensagens de erro vinculadas via `aria-describedby` e `aria-invalid="true"`.
- [ ] **12.** Cor nunca é o único canal de informação (combine texto/símbolo com status).
- [ ] **13.** Navegação por teclado (`Tab`, `Enter`, `Space`, `Esc`) funciona em modais/menus.
- [ ] **14.** `@media (prefers-reduced-motion: reduce)` respeitado globalmente.

## 2. Anti-AI-Slop Estrutural — Geração 1 & Geração 2 (15–26)
- [ ] **15.** Zero AI Slop Gen-1: `#0F172A` + gradientes roxo/ciano, pílulas `✨ Powered by AI`, 3 cards idênticos com emojis.
- [ ] **16.** Zero AI Slop Gen-2: monocultura *"Claude Beige + `Instrument Serif` com 1 palavra em itálico + eyebrow mono + botão terracota + card KPI de brinquedo"*.
- [ ] **17.** Layout limpo e bem acabado (`molds/artisanal-patterns.mold.md` + `references/artisanal-craft-details.md`), com raios aninhados (`outer = inner + padding`) e sombras suaves em 3 camadas — sem exageros experimentais nem template genérico.
- [ ] **18.** Páginas de marca/marketing possuem **mídia real** (fotografia, arte sob medida, vídeo ou produto vivo) — nunca 100% caixinhas CSS + ícones Lucide.
- [ ] **19.** Zero eyebrows com middle dot (`·` / `•`, ex.: `PRODUTO · V2.4`).
- [ ] **20.** Zero copy de antítese binária LLM (*"X, não Y"*) e zero buzzwords (*"zero ruído visual"*, *"escale seu fluxo"*).
- [ ] **21.** Zero micro-chrome falso: nenhum `⌘K` não-funcional, nenhum status dot decorativo (`● Online`), nenhum card KPI de mentira com 4 barrinhas.
- [ ] **22.** **Corte de 40% aplicado:** bordas, caixas e badges supérfluos foram removidos antes da entrega.
- [ ] **23.** Existe **1 escolha autoral de risco** preservada nas iterações (não regrediu à média).
- [ ] **24.** Zero cores hex hardcoded espalhadas fora dos arquivos de tokens/tema.
- [ ] **25.** No máximo **1 cor de destaque** dominante (ou monocromático real) respeitando a regra 60/30/10.
- [ ] **26.** Nota no `slop-detector` (10 sinais) comprovadamente **`<= 3/20`**.

## 3. Layout, Espaçamento & Responsividade (27–38)
- [ ] **27.** Zero overflow horizontal (`scrollWidth <= innerWidth`) em `390px`, `768px`, `1280px` e `1440px`.
- [ ] **28.** Ritmo vertical generoso em páginas editoriais/landing (`128px–180px` entre seções desktop), evitando empilhamento claustrofóbico.
- [ ] **29.** Máximo de **1 nível de contenção** (zero card dentro de card; prefira espaço negativo e divisores finos).
- [ ] **30.** Containers flex/grid com texto truncável usam `min-w-0`.
- [ ] **31.** Conteúdo longo real (nomes extensos, títulos de 3 linhas) não quebra botões ou colunas.
- [ ] **32.** Cabeçalho sticky não cobre âncoras (`scroll-margin-top`) e não polui mobile.
- [ ] **33.** Primeira dobra tem **1 único foco dominante** sem 5 elementos competindo por atenção.
- [ ] **34.** Espaçamento interno segue escala consistente (`4px/8px`).
- [ ] **35.** Tabelas em mobile possuem scroll contido ou adaptação limpa.
- [ ] **36.** Modais são roláveis internamente quando excedem `85dvh`.
- [ ] **37.** Usa `dvh` em vez de `100vh` rígido.
- [ ] **38.** Quebras de grid são intencionais (sem cards órfãos aleatórios).

## 4. Tipografia & Legibilidade (39–47)
- [ ] **39.** Fontes web reais carregadas e verificadas no navegador (nunca julgado em fallback de sistema).
- [ ] **40.** Evita fontes saturadas por IA (`Inter` padrão ou `Instrument Serif` itálico clichê) quando o objetivo é identidade autoral.
- [ ] **41.** Contraste real de escala em landing/editorial (`H1 >= 3.2×` o tamanho do corpo).
- [ ] **42.** Títulos display usam tracking negativo (`-0.025em` a `-0.045em`) e `text-wrap: balance`.
- [ ] **43.** Parágrafos de leitura limitados a `55ch–68ch` com `line-height: 1.55–1.65`.
- [ ] **44.** Nenhum texto legível menor que `12px` (corpo `14px` em apps densos, `15–16px` em editorial).
- [ ] **45.** Números em tabelas, preços e KPIs reais usam `font-variant-numeric: tabular-nums`.
- [ ] **46.** Textos reais e concretos (zero "Lorem ipsum", zero "Jane Doe / Acme").
- [ ] **47.** Links distinguíveis sem depender de sutil mudança de tom.

## 5. Interação, Motion & Estados Reais (48–56)
- [ ] **48.** Micro-interações e transições de UI duram **`< 300ms`**.
- [ ] **49.** Zero `ease-in` em animações de entrada.
- [ ] **50.** Curva customizada `cubic-bezier(0.23, 1, 0.32, 1)` nas entradas.
- [ ] **51.** Saídas mais rápidas que entradas (`~70%` da duração).
- [ ] **52.** Apenas propriedades GPU animadas (`transform`, `opacity`, `clip-path`).
- [ ] **53.** Ações repetitivas (atalhos, filtros) têm resposta imediata sem atraso decorativo.
- [ ] **54.** Feedback tátil discreto (`active:scale-[0.97]`) + proteção contra duplo clique em ações assíncronas.
- [ ] **55.** Popovers/tooltips usam Floating UI / Radix sem vazar da tela.
- [ ] **56.** Estados reais implementados: **Default, Hover, Focus, Disabled, Loading, Empty e Error**.

## 6. Código & Verificação Real (57–62)
- [ ] **57.** Ícones usados apenas para função real (zero ícones decorativos em grade de marketing, zero emojis como ícone de UI).
- [ ] **58.** Zero erros no console ou exceções não tratadas durante a interação.
- [ ] **59.** Todas as imagens/mídias carregam sem distorção (`naturalWidth > 0`).
- [ ] **60.** Componentes complexos isolados em Storybook ou showcase testável.
- [ ] **61.** Playwright validado em Desktop (`1440×900`) e Mobile (`390×844`).
- [ ] **62.** Revisão final humana: *"Se eu visse isso num feed sem saber quem fez, acharia que foi uma IA?"* — se sim, cortar mais e reforçar a âncora visual.
