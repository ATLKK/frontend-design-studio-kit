# Frontend Design Studio Kit v5.0 — Base Artesanal, Limpa e Sem Estigma de IA

Uma pasta autocontida de **5 Skills para IA, Guia de Detalhes Artesanais, 3 Moldes Limpos do Dia a Dia, Fontes Não-Saturadas, Detector de AI Slop, Tokens e Templates** pronta para você apontar em qualquer projeto.

Feita para **frontends reais, simples e limpos** — fugindo tanto do **AI Slop** (gradientes roxos, bege+`Instrument Serif`, eyebrows `·`, cards de brinquedo) quanto de **exageros experimentais** que atrapalham o usuário.

Compatível nativamente com **Antigravity (`GEMINI.md` + `.agents/skills/`)**, **Claude Code (`CLAUDE.md`)**, **Codex / Cursor (`AGENTS.md`)**, **Penpot (`tokens/flexoki.tokens.json`)**, **Tailwind CSS v4 + shadcn/ui** e **Playwright**.

---

## O Que Faz a Diferença Aqui (Sem Complicar o Layout)
Em vez de layouts malucos, o kit ensina a IA a caprichar nos **8 detalhes silenciosos** que dão acabamento humano ([`references/artisanal-craft-details.md`](./references/artisanal-craft-details.md)):
1. **Raios aninhados matematicamente** (`outerRadius = innerRadius + padding`)
2. **Luz sutil no topo dos botões** (`inset 0 1px 0`) + clique tátil discreto (`scale(0.985)`)
3. **Sombras em 3 camadas suaves** (anel + contato + ambiente) em vez de `shadow-lg` genérico
4. **Hierarquia calma em 2 degraus** com divisores finos de `1px` no lugar de cards empilhados
5. **Tipografia limpa e não saturada** (`Onest`, `Figtree`, `Switzer`, `Schibsted Grotesk`, `Public Sans`, `Newsreader`)
6. **Texto humano e direto** (zero eyebrows com `·`, zero *"X, não Y"*, zero jargão de LLM)
7. **Corte de 30–40% do excesso** (sem status dots falsos, sem `⌘K` fake, sem badges sobrando)
8. **Micro-interações rápidas (`100–220ms`)** no padrão Emil Kowalski

---

## Abra no Navegador para Ver o Acabamento Artesanal
- **3 Telas Reais do Dia a Dia (Light & Dark):** abra [`molds/artisanal-showcase.html`](./molds/artisanal-showcase.html)
  1. **Produto Limpo** — Landing enxuta com peça interativa real e colunas sem caixas pesadas
  2. **App & Preferências** — Sidebar serena, busca real e switches táteis com raios aninhados
  3. **Leitura & Docs** — Coluna de `62ch` com tipografia calma e zero poluição
- **Paleta Flexoki 2.0 + Curvas Motion (para leitura/docs):** abra [`molds/component-showcase.html`](./molds/component-showcase.html)

---

## Estrutura Completa do Repositório

```text
frontend-design-studio-kit/
├── README.md                              # Este guia
├── AGENTS.md / GEMINI.md / CLAUDE.md      # Fluxo artesanal em 4 fases
│
├── .agents/skills/                        # 5 Skills modulares (Agent Skills)
│   ├── design-system-architect/SKILL.md   # Arquitetura calma + detalhes táteis antes de codar
│   ├── anti-slop-taste/SKILL.md           # Contenção visual e copy humana
│   ├── motion-craft/SKILL.md              # Curvas Emil Kowalski (<220ms, GPU-only)
│   ├── slop-detector/SKILL.md             # Detector de estigma de IA (0–20) + corte de excesso
│   └── ui-quality-audit/SKILL.md          # Auditoria 62 regras (P0–P3) + Playwright
│
├── molds/
│   ├── artisanal-patterns.mold.md         # 3 moldes limpos do dia a dia (Produto, App, Leitura)
│   ├── artisanal-showcase.html            # Demo interativa Light/Dark das 3 telas artesanais
│   ├── dashboard-analytics.mold.md        # Blueprint para dashboards/painéis densos
│   ├── micro-interactions.mold.tsx        # Componentes React + Motion + Sonner
│   └── component-showcase.html            # Paleta Flexoki 2.0 + curvas Motion
│
├── tokens/
│   ├── identities.css                     # 5 direções limpas de cor e tipografia
│   ├── flexoki.css / flexoki.tokens.json  # Flexoki 2.0 completo + W3C JSON (Penpot/Figma)
│   ├── tailwind-v4-theme.css              # Bloco @theme Tailwind v4
│   └── motion-tokens.ts                   # Constantes TypeScript (Motion / CSS)
│
├── templates/
│   ├── project-brief.template.md          # Briefing enxuto
│   ├── design-spec.template.md            # Spec pré-código
│   ├── globals-shadcn-flexoki.css         # globals.css shadcn/ui + Tailwind v4
│   ├── ui-audit-report.template.md        # Relatório P0–P3
│   └── playwright-visual-check.spec.ts    # Validação automatizada Desktop/Mobile
│
└── references/
    ├── artisanal-craft-details.md         # Os 8 detalhes silenciosos de acabamento artesanal
    ├── ai-slop-anatomy.md                 # Os 7 motivos reais do AI Slop (fóruns & designers)
    ├── visual-identities-catalog.md       # Direções visuais + fontes não-saturadas
    ├── stack-17-repos.md                  # Os 17 repositórios open-source + comandos
    ├── anti-slop-color-swap.md            # Tabela de troca Flexoki 2.0
    └── audit-checklist-62.md              # Checklist consolidado de 62 regras
```
