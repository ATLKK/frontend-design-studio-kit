# Frontend Design Studio Kit v4.0 — Radical Divergence, Real Craft & Zero Slop

Uma base autocontida de **5 Skills para IA, Motor de Divergência Radical, 5 Arquétipos Interativos Fora do Básico, Catálogo de Fontes Não-Saturadas, Detector de AI Slop (Geração 1 e 2 + Corte de 40%), Tokens e Templates** pronta para você apontar em qualquer projeto.

Compatível nativamente com **Antigravity (`GEMINI.md` + `.agents/skills/`)**, **Claude Code (`CLAUDE.md`)**, **Codex / Cursor (`AGENTS.md`)**, **Penpot (`tokens/flexoki.tokens.json`)**, **Tailwind CSS v4 + shadcn/ui** e **Playwright**.

---

## Por que v3.0? (As 7 Causas Reais do "AI Slop")
Pesquisas em fóruns de design (Reddit `r/UI_Design`, `r/webdesign`, Hacker News, X e `uxdesign.cc`) mostram que **trocar cor e fonte nunca tira a cara de IA sozinho**. O kit v3.0 ataca diretamente a raiz:

1. **Fim do "Skin-Swapping":** substitui o molde único por **4 arquétipos estruturalmente opostos** ([`molds/structural-archetypes.mold.md`](./molds/structural-archetypes.mold.md) e [`molds/structural-archetypes.html`](./molds/structural-archetypes.html)).
2. **Fim do AI Slop Geração 2 (*"Claude Beige + Instrument Serif"*):** remove a monocultura bege + `Instrument Serif` em itálico e oferece fontes menos saturadas (`Schibsted Grotesk`, `STIX Two Text`, `Onest`, `Switzer`, `Archivo`, `Spectral`, `Figtree`, `Fragment Mono`).
3. **Fim da Tela 100% CSS-Only:** exige uma âncora visual real (fotografia, arte sob medida, vídeo ou ferramenta funcional viva) — zero "card KPI de brinquedo com 4 barrinhas".
4. **Fim dos Cacoetes Textuais de IA:** proíbe eyebrows com middle dot (`CATEGORIA · V2.4`), frases *"X, não Y"*, status dots falsos e `⌘K` decorativo.
5. **Corte Obrigatório de 40% + Slop Detector (12 Sinais / 0–24):** antes de entregar, a IA remove 40% da decoração excedente e precisa pontuar `<= 4/24` no Teste de Turing de Design.

---

## Abra no Navegador para Testar os 5 Arquétipos Divergentes ao Vivo
- **5 Arquétipos Fora do Básico (todos interativos):** abra [`molds/structural-archetypes.html`](./molds/structural-archetypes.html)
  1. **01 — Pôster Cinético + Trilho Vertical:** tipografia variável `12vw` reagindo ao cursor + navegação vertical `writing-mode: vertical-rl` + retícula halftone.
  2. **02 — Mesa Espacial Arrastável:** prancheta sem scroll com objetos físicos arrastáveis, empilháveis e dock inferior estilo OS.
  3. **03 — Hardware Tátil (Dieter Rams / Teenage Engineering):** chassi físico com dial rotativo giratório, chaves mecânicas clicáveis e visor OLED em tempo real.
  4. **04 — Jornal Broadsheet com Marginalia:** masthead de jornal, capitular gigante, colunas com fios verticais e calha externa de notas.
  5. **05 — Arquivo Hipertexto Brutalista:** zero cantos arredondados, seleção invertida em amarelo-ácido e navegação real por teclado (`J`/`K`) em `0ms`.
- **Referência Flexoki 2.0 + Curvas Motion (para docs/leitura):** abra [`molds/component-showcase.html`](./molds/component-showcase.html)

---

## Estrutura Completa do Repositório

```text
frontend-design-studio-kit/
├── README.md                              # Este guia
├── AGENTS.md / GEMINI.md / CLAUDE.md      # Fluxo obrigatório em 4 fases
│
├── .agents/skills/                        # 5 Skills modulares (Agent Skills)
│   ├── design-system-architect/SKILL.md   # Estrutura + Mídia Real + Risco Autoral antes de codar
│   ├── anti-slop-taste/SKILL.md           # Contenção visual, espaço negativo e copy sem cacoete LLM
│   ├── motion-craft/SKILL.md              # Curvas Emil Kowalski (<300ms, GPU-only)
│   ├── slop-detector/SKILL.md             # 12 sinais (Gen-1 & Gen-2) + Corte de 40% obrigatório
│   └── ui-quality-audit/SKILL.md          # Auditoria 62 regras (P0–P3) + Playwright
│
├── molds/
│   ├── structural-archetypes.mold.md      # 5 arquétipos divergentes (Pôster Cinético, Mesa Arrastável, Hardware, Jornal, Comando J/K)
│   ├── structural-archetypes.html         # Demo interativa dos 5 arquétipos fora do básico
│   ├── dashboard-analytics.mold.md        # Blueprint para apps/dashboards densos reais
│   ├── micro-interactions.mold.tsx        # Componentes React + Motion + Sonner
│   └── component-showcase.html            # Paleta Flexoki 2.0 + laboratório de curvas Motion
│
├── tokens/
│   ├── identities.css                     # 5 direções de materialidade e tipografia não-saturada
│   ├── flexoki.css / flexoki.tokens.json  # Flexoki 2.0 completo + W3C JSON (Penpot/Figma)
│   ├── tailwind-v4-theme.css              # Bloco @theme Tailwind v4
│   └── motion-tokens.ts                   # Constantes TypeScript (Motion / CSS)
│
├── templates/
│   ├── project-brief.template.md          # Briefing exigindo Arquétipo + Mídia Real + Risco Autoral
│   ├── design-spec.template.md            # Spec pré-código com plano de subtração
│   ├── globals-shadcn-flexoki.css         # globals.css shadcn/ui + Tailwind v4
│   ├── ui-audit-report.template.md        # Relatório P0–P3
│   └── playwright-visual-check.spec.ts    # Validação automatizada Desktop/Mobile
│
└── references/
    ├── divergence-techniques.md           # Motor de Divergência Radical (quebra os 5 reflexos de site básico)
    ├── ai-slop-anatomy.md                 # Os 7 motivos reais do AI Slop (Reddit, HN, X, uxdesign.cc)
    ├── visual-identities-catalog.md       # Direções visuais + biblioteca de fontes não-saturadas
    ├── stack-17-repos.md                  # Os 17 repositórios open-source + comandos
    ├── anti-slop-color-swap.md            # Tabela de troca Flexoki 2.0
    └── audit-checklist-62.md              # Checklist consolidado de 62 regras (Gen-1 & Gen-2)
```
