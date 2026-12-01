# Design Spec — [Nome do Projeto] (v3.0 — Structure & Media First)

> **Regra:** A IA preenche e valida este documento ANTES de escrever qualquer componente.

---

## 1. Estrutura & Calma Visual
- **Molde escolhido (`molds/artisanal-patterns.mold.md`):** `[01 Produto Limpo | 02 App & Painel | 03 Leitura & Docs]`
- **Detalhes artesanais aplicados (`references/artisanal-craft-details.md`):**
  - Raios aninhados: `outer = inner + padding` (ex.: `16px = 8px + 8px`)
  - Botão primário com highlight interno `1px` no topo + `scale(0.985)`
  - Sombra em 3 camadas no Light / borda translúcida + rim-light no Dark
- **Sem exageros:** layout direto e intuitivo, sem truques experimentais que confundam o usuário.

## 2. Âncora de Mídia Real (Proibido 100% CSS-Only)
- **Ativo visual principal:** `[Fotografia real com direção X / Ilustração SVG autoral Y / Workspace interativo real Z]`
- **Tratamento visual:** `[proporção, recorte, sangria na borda, sem sombras falsas flutuantes]`

## 3. Tipografia Real Carregada (Zero Fallback de Sistema)
- **Display:** `[Fonte não saturada — ex.: Schibsted Grotesk / STIX Two Text / Archivo / Spectral]` — escala `3.5×–5.5×` sobre o corpo, tracking `-0.03em`
- **Body / UI:** `[ex.: Figtree / Public Sans / Albert Sans / Onest]` — `15px–16px`, `max-w-[62ch]`
- **Mono (só para dados reais/código):** `[ex.: Fragment Mono / IBM Plex Mono]` — `tabular-nums`

## 4. Direção de Cor & Materialidade
- **Base (`tokens/identities.css` ou custom):** `[...]`
- **Regra de contenção de bordas:** `[ex.: zero cards na landing; apenas divisores 1px horizontais]`
- **Cor de destaque única:** `[hex exato e onde será usada — máx 10% da tela]`

## 5. Plano de Subtração (Corte de 40%)
O que **NÃO** existirá nesta interface:
- [ ] Nenhum eyebrow mono com middle dot (`·` / `•`)
- [ ] Nenhuma frase *"X, não Y"* ou jargão *"sem ruído / escale seu fluxo"*
- [ ] Nenhum card de métricas de brinquedo ou ícone Lucide decorativo em 3 colunas
- [ ] Nenhum badge, status dot ou `⌘K` sem função real clicável

## 6. Critério de Aprovação Final
- `slop-detector` (10 sinais): nota obrigatória **`<= 3/20`**
- `ui-quality-audit`: zero `P0`/`P1`, Playwright passando com fontes reais carregadas
