# Design Spec — [Nome do Projeto]

> **Regra do Estúdio:** A IA deve gerar e alinhar este documento ANTES de escrever componentes de UI.

## 1. Direção de Arte
- **Estética escolhida:** `[ex.: Analog Paper Editorial / Swiss Precision Grid]`
- **Taste Dials:** `DESIGN_VARIANCE: X/10` · `MOTION_INTENSITY: X/10` · `VISUAL_DENSITY: X/10`
- **Foco visual da primeira dobra:** `[Qual único elemento domina a atenção imediatamente]`
- **Anti-slop explícito:** Zero `#FFFFFF`/`#0F172A`, zero gradientes roxo-índigo, zero cards aninhados, zero emojis como ícone.

## 2. Tokens de Cor (Flexoki 2.0)
| Papel | Light Mode | Dark Mode | Uso na Tela |
| :--- | :--- | :--- | :--- |
| Canvas (`--bg`) | `#FFFCF0` | `#100F0F` | Fundo da página |
| Surface (`--bg-2`) | `#F2F0E5` | `#1C1B1A` | Cards, sidebar, inputs |
| Border (`--ui` / `--ui-2`) | `#E6E4D9` / `#DAD8CE` | `#282726` / `#343331` | Divisores 1px e hover |
| Primary Ink (`--tx`) | `#100F0F` | `#CECDC3` | Títulos e texto principal |
| Muted Ink (`--tx-2`) | `#6F6E69` | `#878580` | Metadados e legendas |
| Primary Accent (`--accent`) | `[ex.: #BC5215]` | `[ex.: #DA702C]` | Apenas CTAs principais e foco |
| Link / Focus (`--link`) | `#205EA6` | `#4385BE` | Links e `:focus-visible` |
| Status | Green `#66800B`/`#879A39`, Yellow `#AD8301`/`#D0A215`, Red `#AF3029`/`#D14D41` | — | Apenas semântica real |

## 3. Tipografia & Escala
- **Display:** `[Fonte]` — tracking `-0.03em`, line-height `1.08`
- **Body:** `[Fonte]` — `15px–16px`, line-height `1.6`, medida máx `64ch`
- **Mono / Números:** `[Fonte]` — `font-variant-numeric: tabular-nums`
- **Degraus usados na página (máx 5):** `12px` (eyebrow/meta) · `14px` (UI/controles) · `16px` (corpo) · `24px` (subtítulo/seção) · `48px–60px` (display hero)

## 4. Layout & Ritmo Espacial
- **Grid:** `[ex.: Assimétrico 7/5 no Hero, Bento 12 colunas abaixo, sidebar fixa 240px no app]`
- **Escala de espaçamento:** Múltiplos de `4px/8px` (`gap-4`, `p-6`, `py-20`)
- **Raios:** `sm: 6px` (badges/inputs), `md: 10px` (botões/cards), `lg: 14px` (modais)

## 5. Motion & Micro-Interações
- **Curva padrão de entrada:** `cubic-bezier(0.23, 1, 0.32, 1)`
- **Orçamento de tempo:** Botões `100ms`, Popovers `175ms`, Modais `260ms` (saída `170ms`)
- **Estados obrigatórios por módulo:** Default, Hover, Focus, Disabled, Loading (skeleton), Empty, Error.

## 6. Plano de Verificação
- [ ] Revisão dos 62 critérios (`references/audit-checklist-62.md`)
- [ ] Playwright Desktop (`1440x900`) & Mobile (`390x844`) em Light & Dark
