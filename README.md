# Frontend Design Studio Kit v2.0 (Anti-AI-Slop + 6 Identidades + Detector de Slop)

Uma pasta autocontida de **5 Skills para IA, 6 Identidades Visuais trocáveis, Catálogo de Fontes Curadas, Detector de AI Slop (Geração 1 e 2), Templates e Moldes** pronta para você apontar em qualquer projeto e dizer:

> **"Utilize como base os arquivos desta pasta para definir identidade, criar, animar e auditar a interface."**

Compatível nativamente com **Antigravity (`GEMINI.md` + `.agents/skills/`)**, **Claude Code (`CLAUDE.md`)**, **Codex / Cursor (`AGENTS.md`)**, **Penpot (`tokens/flexoki.tokens.json`)**, **Tailwind CSS v4 + shadcn/ui** e **Playwright**.

---

## Novidades da v2.0 (Fim do "AI Slop" Geração 1 e Geração 2)
1. **6 Mundos de Identidade Visual (`tokens/identities.css` + `references/visual-identities-catalog.md`):**
   - `swiss` (Editorial Suíço — `Instrument Serif` + `Hanken Grotesk`, cantos `0–2px`, hairlines)
   - `instrument` (Dark Precision estilo Linear/Raycast — `Geist`/`Satoshi`, rim-light metálico)
   - `tactile` (Soft Consumer estilo Apple/Airbnb — `Bricolage Grotesque` + `DM Sans`, sombras em 3 camadas)
   - `industrial` (Neo-Brutalista estilo Teenage Engineering — `Space Grotesk`, bordas `1.5px`, sombra dura)
   - `luxury` (Boutique Editorial — `Cormorant Garamond`, travertino, botões pill)
   - `flexoki` (Papel e Tinta Analógica — Flexoki 2.0 completo)
2. **Cérebro Detector de AI Slop (`.agents/skills/slop-detector/SKILL.md` + `references/ai-slop-anatomy.md`):**
   - Aplica um **Teste de Turing de Design (nota `0–20`)** que detecta não só o clichê antigo (roxo/azul-marinho e templates de Dribbble), mas também o **AI Slop Geração 2** (creme + eyebrow mono `V2.4` + título tímido + card KPI de brinquedo com 4 barrinhas).

---

## Como Visualizar Agora no Navegador
- **6 Identidades Visuais com fontes reais carregadas:** abra [`molds/identities-playground.html`](./molds/identities-playground.html)
- **Paleta Flexoki 2.0 + Laboratório de Curvas Motion:** abra [`molds/component-showcase.html`](./molds/component-showcase.html)

---

## Estrutura Completa da Pasta

```text
frontend-design-studio-kit/
├── README.md                                  # Guia principal
├── AGENTS.md / GEMINI.md / CLAUDE.md          # Pontos de entrada universais (fluxo em 4 fases)
│
├── .agents/skills/                            # 5 Skills modulares no padrão Agent Skills
│   ├── design-system-architect/SKILL.md       # Define identidade, fontes e DESIGN_SPEC antes de codar
│   ├── anti-slop-taste/SKILL.md               # Taste Dials e composição comercial
│   ├── motion-craft/SKILL.md                  # Curvas Emil Kowalski (<300ms, GPU-only)
│   ├── slop-detector/SKILL.md                 # Teste de Turing de Design (detecta Slop Gen-1 e Gen-2)
│   └── ui-quality-audit/SKILL.md              # Auditoria 62 regras (P0–P3) + Playwright
│
├── tokens/
│   ├── identities.css                         # 6 identidades trocáveis (cores, fontes, cantos, luz)
│   ├── flexoki.css / flexoki.tokens.json      # Flexoki 2.0 completo + W3C JSON (Penpot/Figma)
│   ├── tailwind-v4-theme.css                  # Bloco @theme Tailwind v4
│   └── motion-tokens.ts                       # Curvas, durações e springs TypeScript
│
├── templates/
│   ├── project-brief.template.md              # Briefing inicial
│   ├── design-spec.template.md                # Spec pré-código
│   ├── globals-shadcn-flexoki.css             # globals.css shadcn/ui + Tailwind v4
│   ├── ui-audit-report.template.md            # Relatório P0–P3
│   └── playwright-visual-check.spec.ts        # Validação visual automatizada
│
├── molds/
│   ├── identities-playground.html             # Playground ao vivo com as 6 identidades + fontes reais
│   ├── component-showcase.html                # Paleta Flexoki + comparador de curvas Motion
│   ├── landing-editorial.mold.md              # Molde de Landing Page
│   ├── dashboard-analytics.mold.md            # Molde de Dashboard/Admin
│   └── micro-interactions.mold.tsx            # Componentes React + Motion + Sonner
│
└── references/
    ├── visual-identities-catalog.md           # Guia das 6 identidades + biblioteca de fontes curadas
    ├── ai-slop-anatomy.md                     # Anatomia do AI Slop Gen-1 vs Gen-2
    ├── stack-17-repos.md                      # Os 17 repositórios open-source
    ├── anti-slop-color-swap.md                # Tabela de troca Flexoki
    └── audit-checklist-62.md                  # Checklist completo de 62 regras
```
