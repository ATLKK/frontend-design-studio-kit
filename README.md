# Frontend Design Studio Kit (Anti-AI-Slop Base)

Uma pasta autocontida de **Skills para IA, Design Tokens (Flexoki 2.0), Templates, Moldes Arquiteturais e Checklists de Auditoria** pronta para você apontar em qualquer projeto e dizer:

> **"Utilize como base os arquivos desta pasta para projetar, estilizar, animar e auditar a interface."**

Compatível nativamente com **Antigravity (`GEMINI.md` + `.agents/skills/`)**, **Claude Code (`CLAUDE.md`)**, **Codex / Cursor (`AGENTS.md`)**, **Penpot (`tokens/flexoki.tokens.json`)**, **Tailwind CSS v4 + shadcn/ui** e **Playwright**.

---

## Como Usar em 30 Segundos

### Opção 1 — Apontar direto no prompt (Zero configuração)
Em qualquer conversa com sua IA, mencione a pasta ou cole este prompt:
```text
Utilize como base a pasta `frontend-design-studio-kit` (comece lendo `AGENTS.md`).
Crie [sua página/app] seguindo os tokens Flexoki, as regras anti-slop, o motion craft
e rode a auditoria de 62 critérios ao final.
```

### Opção 2 — Copiar para dentro de um repositório novo (Automático)
Copie os seguintes itens para a raiz do seu projeto:
1. `.agents/` + `AGENTS.md` + `GEMINI.md` (ou `CLAUDE.md`) → A IA passa a descobrir as 4 skills automaticamente.
2. `templates/globals-shadcn-flexoki.css` → Renomeie para `src/app/globals.css` (Next.js) ou `src/index.css` (Vite).
3. `tokens/motion-tokens.ts` → Importe suas curvas e durações nos componentes React/Motion.
4. `templates/playwright-visual-check.spec.ts` → Rode `npx playwright test` para validar Light/Dark e Mobile/Desktop.

### Opção 3 — Visualizar ao vivo agora mesmo
Abra [`molds/component-showcase.html`](./molds/component-showcase.html) no seu navegador para ver a paleta **Flexoki 2.0** em Light/Dark, copiar qualquer hex com um clique e testar a curva de animação do Emil Kowalski lado a lado.

---

## Mapa Completo da Pasta

```text
frontend-design-studio-kit/
├── README.md                              # Este guia de uso rápido
├── AGENTS.md                              # Instrução mestra universal (Cursor, Codex, Windsurf, geral)
├── GEMINI.md                              # Ponte nativa para Antigravity / Gemini CLI
├── CLAUDE.md                              # Ponte nativa para Claude Code
│
├── .agents/skills/                        # 4 Skills modulares no padrão Agent Skills
│   ├── design-system-architect/SKILL.md   # (UI UX Pro Max + Flexoki) Spec de design antes do código
│   ├── anti-slop-taste/SKILL.md           # (Taste Skill) Taste Dials + bloqueio de clichês de IA
│   ├── motion-craft/SKILL.md              # (Emil Kowalski) Curvas cubic-bezier, <300ms, GPU-only
│   └── ui-quality-audit/SKILL.md          # (Impeccable + Playwright) Auditoria P0–P3 + validação real
│
├── tokens/                                # Sistema visual e de movimento pronto para código e design tools
│   ├── flexoki.css                        # Variáveis CSS completas (10 escalas + Light/Dark semântico)
│   ├── flexoki.tokens.json                # W3C Design Tokens JSON (importável no Penpot / Figma)
│   ├── tailwind-v4-theme.css              # Bloco @theme para Tailwind CSS v4
│   └── motion-tokens.ts                   # Curvas, durações e springs em TypeScript (Motion / CSS)
│
├── templates/                             # Arquivos prontos para copiar e preencher
│   ├── project-brief.template.md          # Briefing enxuto antes de pedir UI à IA
│   ├── design-spec.template.md            # Especificação de design (a IA preenche antes de codar)
│   ├── globals-shadcn-flexoki.css         # globals.css pronto para shadcn/ui + Tailwind v4 + Flexoki
│   ├── ui-audit-report.template.md        # Relatório de auditoria por severidade P0–P3
│   └── playwright-visual-check.spec.ts    # Teste Playwright (Light/Dark, Desktop/Mobile, overflow, console)
│
├── molds/                                 # Blueprints e componentes de referência
│   ├── landing-editorial.mold.md          # Molde de Landing Page editorial/SaaS (sem clichê IA)
│   ├── dashboard-analytics.mold.md        # Molde de Dashboard/Admin (shadcn + Recharts + Sonner + dnd-kit)
│   ├── micro-interactions.mold.tsx        # Componentes React+Motion (botão tátil, tabs layoutId, modal, toast)
│   └── component-showcase.html            # Showcase interativo standalone da paleta + laboratório de motion
│
└── references/                            # Referências destiladas dos anexos originais
    ├── stack-17-repos.md                  # Os 17 repositórios open-source + comandos de instalação
    ├── anti-slop-color-swap.md            # Tabela "Cor Clichê de IA -> Cor Flexoki" com contraste WCAG
    └── audit-checklist-62.md              # Checklist prático consolidado com 62 regras de qualidade UI/UX
```

---

## Origem Curada
- **Paleta:** Flexoki 2.0 por Steph Ango (licença MIT), verificada a partir dos 10 cartões de espécime de cor (Paper, Black, Red, Orange, Yellow, Green, Cyan, Blue, Purple, Magenta).
- **Engenharia de UI/UX & Stack:** Consolidado dos 17 repositórios open-source (UI UX Pro Max, Taste Skill, Impeccable, Emil Kowalski Skills, Penpot, shadcn/ui, Tailwind CSS, Radix UI, Lucide, Motion, Magic UI, Floating UI, Sonner, dnd kit, Recharts, Storybook e Playwright).
