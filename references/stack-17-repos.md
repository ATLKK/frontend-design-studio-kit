# Stack Completo — Os 17 Repositórios Open-Source de UI/UX Studio

Curadoria prática baseada na stack de 17 repositórios de engenharia de design para agentes de IA (Antigravity, Claude Code, Codex, Cursor), dividida em **4 pilares**.

---

## Pilar 1 — Estética, Normas de Design & Skills para IA

| # | Projeto | Repositório / Fonte | Papel no Fluxo | Como Instalar / Usar |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **UI UX Pro Max** | `nextlevelbuilder/ui-ux-pro-max-skill` | Gera especificação de design (paleta, tipografia, estilo por indústria) antes de codar | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill` *(ou usar `.agents/skills/design-system-architect`)* |
| 2 | **Taste Skill** | `Leonxlnx/taste-skill` | Bloqueia clichês de "AI slop", controla variância de layout, tipografia e densidade | `npx skills add Leonxlnx/taste-skill` *(ou usar `.agents/skills/anti-slop-taste`)* |
| 3 | **Impeccable** | `pbakaus/impeccable` | 62 regras de qualidade de UI + auditoria P0–P3 + CLI de detecção estática/live | `npx skills add pbakaus/impeccable` / `npx impeccable detect src/` *(ou usar `.agents/skills/ui-quality-audit`)* |
| 4 | **Emil Kowalski Skills** | `emilkowalski/skills` | Engenharia de movimento (curvas `cubic-bezier`, tempos `<300ms`, micro-interações padrão Vercel/Linear) | `npx skills add emilkowalski/skills` *(ou usar `.agents/skills/motion-craft`)* |

---

## Pilar 2 — Prototipagem, Estilização & Primitivos Base

| # | Projeto | Repositório / Site | Papel no Fluxo | Comando Rápido |
| :-: | :--- | :--- | :--- | :--- |
| 5 | **Penpot** | `penpot/penpot` | Prototipagem open-source com suporte nativo a W3C Design Tokens (`tokens/flexoki.tokens.json`) e export CSS/SVG | [penpot.app](https://penpot.app) |
| 6 | **shadcn/ui** | `shadcn-ui/ui` | Componentes copiados direto no seu código (maior taxa de acerto com IA e customização 100% livre) | `npx shadcn@latest init` |
| 7 | **Tailwind CSS** | `tailwindlabs/tailwindcss` | Layout, espaçamento, responsividade e `@theme` CSS v4 com altíssima previsibilidade para IA | `npm i tailwindcss` |
| 8 | **Radix UI** | `radix-ui/primitives` | Primitivos acessíveis sem estilo (Dialog, Dropdown, Tabs, Tooltip, teclado, foco, ARIA) | Instalado via `shadcn/ui` ou `npm i radix-ui` |
| 9 | **Lucide** | `lucide-icons/lucide` | Ícones vetoriais limpos, consistentes e leves (substitui emojis em UI) | `npm i lucide-react` |

---

## Pilar 3 — Micro-interações, Motion & Controles de Alta Frequência

| # | Projeto | Repositório | Papel no Fluxo | Comando Rápido |
| :-: | :--- | :--- | :--- | :--- |
| 10 | **Motion** | `motiondivision/motion` | Motor principal de animação Web/React: física spring, `layoutId`, scroll reveals e `AnimatePresence` | `npm i motion` |
| 11 | **Magic UI** | `magicuidesign/magicui` | Componentes animados de alto impacto visual para Hero, showcases e landing pages (usar com parcimônia!) | `npx shadcn@latest add @magicui/<component>` |
| 12 | **Floating UI** | `floating-ui/floating-ui` | Posicionamento inteligente de popovers, tooltips e menus sem vazar da tela | `npm i @floating-ui/react` |
| 13 | **Sonner** | `emilkowalski/sonner` | Notificações toast fluidas e táteis criadas por Emil Kowalski | `npm i sonner` |
| 14 | **dnd kit** | `clauderic/dnd-kit` | Drag-and-drop acessível e performático para kanbans e listas reordenáveis | `npm i @dnd-kit/core @dnd-kit/sortable` |
| 15 | **Recharts** | `recharts/recharts` | Gráficos interativos responsivos para dashboards e analytics | `npm i recharts` |

---

## Pilar 4 — Preview Isolado & Validação Real em Navegador

| # | Projeto | Repositório | Papel no Fluxo | Comando Rápido |
| :-: | :--- | :--- | :--- | :--- |
| 16 | **Storybook** | `storybookjs/storybook` | Isola cada componente em todos os estados (default, hover, loading, erro, dark/light) sem navegar o app inteiro | `npx storybook@latest init` |
| 17 | **Playwright** | `microsoft/playwright` | Permite ao agente abrir um navegador real, tirar screenshots desktop/mobile e testar layout/overflow/interações | `npm i -D @playwright/test && npx playwright install` |

---

## Kit de Instalação Expressa (React / Next.js + Tailwind v4)

```bash
# Base UI + Ícones + Motion + Notificações
npm i lucide-react motion sonner clsx tailwind-merge

# Opcionais conforme necessidade do projeto
npm i recharts                     # Dashboards & gráficos
npm i @dnd-kit/core @dnd-kit/sortable  # Kanban & listas ordenáveis
npm i @floating-ui/react           # Tooltips/popovers customizados

# Qualidade & Validação
npm i -D @playwright/test
```
