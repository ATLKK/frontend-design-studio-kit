# Project Brief — [Nome do Projeto]

> Preencha rapidamente antes de pedir à IA para gerar o design ou o código. Quanto mais claro o contexto, mais autoral e menos genérico será o resultado.

## 1. Produto & Público
- **O que é o produto?** *(ex.: Painel de acompanhamento financeiro para pequenas agências)*
- **Quem usa diariamente?** *(ex.: Fundadores e gestores financeiros que abrem a ferramenta 5x/dia)*
- **Ação principal na primeira tela:** *(ex.: Ver saldo líquido, aprovar cobranças pendentes, filtrar por cliente)*

## 2. Direção Estética & Taste Dials (1–10)
- **Referência de tom:** *(Editorial / Técnico Minimalista / Swiss Precision / Galeria Assimétrica / Utilitário Tátil)*
- **Tema padrão:** `[ ] Light (Flexoki Paper #FFFCF0)` | `[ ] Dark (Flexoki Black #100F0F)` | `[x] Ambos com alternador`
- **`DESIGN_VARIANCE` (1–10):** `6` *(1–3 conservador/admin · 4–7 SaaS moderno · 8–10 editorial/ousado)*
- **`MOTION_INTENSITY` (1–10):** `4` *(1–3 só funcional · 4–6 micro-interações nítidas · 7–10 coreografia expressiva)*
- **`VISUAL_DENSITY` (1–10):** `5` *(1–3 arejado · 4–6 equilibrado · 7–10 denso estilo Linear/pro tool)*

## 3. Paleta & Tipografia
- **Base de cores:** Flexoki 2.0 (`tokens/flexoki.css`) — Cor de destaque principal (`--accent`): *(ex.: Orange `#BC5215` / Blue `#205EA6` / Green `#66800B`)*
- **Par tipográfico:** *(ex.: `Instrument Serif` + `Plus Jakarta Sans` + `JetBrains Mono`)*
- **Restrições / Marca própria (se houver):** *(Opcional: logo, cor primária fixa do cliente)*

## 4. Stack Técnica
- **Framework:** *(Next.js App Router / Vite + React / Astro / HTML Vanilla)*
- **UI & Estilo:** Tailwind CSS v4 + shadcn/ui (Radix) + Lucide + Motion + Sonner
- **Extras necessários:** `[ ] Recharts` · `[ ] dnd kit` · `[ ] Floating UI` · `[ ] Storybook` · `[ ] Playwright`

## 5. Telas / Blocos Prioritários
1. `[Tela 1 — ex.: Hero + Demo interativa]`
2. `[Tela 2 — ex.: Dashboard com KPIs e gráfico]`
3. `[Tela 3 — ex.: Modal de criação + estados vazio/erro]`
