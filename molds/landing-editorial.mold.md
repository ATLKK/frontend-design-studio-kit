# Molde Arquitetural — Landing Page Editorial / SaaS Anti-Slop

> **Quando usar:** Produtos SaaS, ferramentas dev, estúdios, infoprodutos sérios ou páginas institucionais que precisam parecer feitas por uma agência de design — nunca por um gerador genérico de templates.

---

## Configurações Recomendadas
- **Paleta:** `tokens/flexoki.css` (Light `Paper #FFFCF0` como padrão editorial, com alternador para Dark `Black #100F0F`)
- **Tipografia:** `Instrument Serif` (Display) + `Plus Jakarta Sans` (Body) + `JetBrains Mono` (Eyebrows / números)
- **Taste Dials:** `DESIGN_VARIANCE: 7` · `MOTION_INTENSITY: 5` · `VISUAL_DENSITY: 4`

---

## Anatomia de Seções (Sem a Fórmula Clichê)

### 1. Topbar Limpa (`h-16`, `border-b border-[var(--ui)]`, sem poluição)
- Esquerda: Logotipo tipográfico simples + marca mínima (sem ícone gigante em gradiente).
- Centro: Máximo 3–4 links diretos (`Produto`, `Preços`, `Docs`, `Changelog`).
- Direita: Alternador Light/Dark (`Lucide Sun/Moon`) + **1 único CTA primário** (`bg-[var(--accent)]`).

### 2. Hero Assimétrico 7/5 (NUNCA centralizado com pílula "✨ Powered by AI")
- **Coluna Esquerda (7 cols):**
  - Eyebrow técnico em mono `12px uppercase tracking-[0.08em] text-[var(--tx-2)]` (ex.: `VERSÃO 2.4 · DESIGN ENGINEERING`).
  - `<h1>` Display `clamp(2.5rem, 5vw, 4.25rem)`, `leading-[1.06]`, `tracking-[-0.03em]`, `text-balance`.
  - Subtítulo direto de no máximo 2 linhas (`max-w-[54ch]`, `text-[var(--tx-2)]`).
  - Par de ações: 1 CTA primário (`--accent`, `active:scale-[0.97]`) + 1 ação secundária discreta (borda `--ui-2`, sem fundo pesado).
  - Prova factual curta abaixo em linha única (ex.: *"Código aberto · Licença MIT · 14ms de latência média"* — nunca logo cloud falsa).
- **Coluna Direita (5 cols):**
  - **Substância real do produto:** demo interativa funcional, preview de interface real ou diagrama técnico vivo — NUNCA ilustração 3D genérica ou blob roxo.

### 3. Faixa de Métricas / Credibilidade Factual (`border-y border-[var(--ui)]`, `bg-[var(--bg-2)]`)
- Grid de 3 ou 4 colunas separadas por **divisores verticais 1px** (`divide-x`), SEM caixas dentro de caixas.
- Números grandes com `tabular-nums`, legenda objetiva em `13px --tx-2`.

### 4. Showcase de Funcionalidades — Bento Assimétrico ou Split Alternado (NUNCA 3 cards idênticos com íconezinho no topo)
- Combine 1 bloco largo (`col-span-7`) com demonstração interativa/visual + 1 bloco compacto (`col-span-5`) com explicação direta e lista curta.
- Regra de contenção: máximo **1 nível de superfície** (`bg-[var(--bg-2)] border border-[var(--ui)] rounded-[14px]`).

### 5. Seção de Comparação / Arquitetura (Tabela Limpa ou Antes vs Depois)
- Use uma tabela editorial minimalista ou comparador interativo (ex.: "Antes com padrão IA" vs "Com Flexoki + Motion Craft").

### 6. Preços ou CTA Final Contido
- Máximo 2–3 planos claros; destaque apenas 1 plano recomendado com borda `--accent` (sem brilho neon).
- Rodapé estruturado em 3–4 colunas limpas com alto contraste e links reais.

---

## Regras de Implementação para a IA
1. Use `tokens/motion-tokens.ts` (`MOTION_PRESETS.fadeUp`, `viewport={{ once: true, amount: 0.2 }}`).
2. Limite `Magic UI` a **no máximo 1 momento de destaque** no Hero/showcase para não virar carnaval visual.
3. Rode o checklist `references/audit-checklist-62.md` e `templates/playwright-visual-check.spec.ts` antes de concluir.
