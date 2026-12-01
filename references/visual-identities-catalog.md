# Direções Visuais & Tipografia Não-Saturada (v3.0)

> **Aviso Crítico:** Trocar paleta e fonte mantendo o mesmo esqueleto de template **NÃO tira a cara de IA**. Escolha primeiro um **arquétipo estrutural** em `molds/structural-archetypes.mold.md` e um **ativo visual real** (fotografia, arte sob medida ou produto vivo). Só então aplique uma das direções abaixo.

---

## Fontes Saturadas por IA (Evitar como Padrão)
- ❌ **`Inter` / `Roboto` em tudo** (padrão absoluto de templates Tailwind/shadcn).
- ❌ **`Instrument Serif` com 1 palavra em *itálico* sobre fundo bege** (virou o meme *"Claude Beige / Editorial Slop"* de 2025–2026).
- ❌ **`Space Grotesk` + fundo escuro + brilho neon** (clichê saturado de landing page tech).

---

## Biblioteca de Fontes Frescas & Autorais (Google Fonts + Fontshare)

| Voz Tipográfica | Fontes Recomendadas | Onde Funciona Melhor | Observação de Uso |
| :--- | :--- | :--- | :--- |
| **Neo-Grotesque Seca (Suíça / Real)** | **`Schibsted Grotesk`**, **`Onest`**, **`Albert Sans`**, **`Switzer`** *(Fontshare)*, **`General Sans`** *(Fontshare)* | Ferramentas pro, estúdios, SaaS maduro, índices puros | Tracking `-0.03em` em títulos grandes (`48–84px`), peso `500` ou `600` (evite `800` pesado genérico) |
| **Editorial / Livro Clássico** | **`STIX Two Text`**, **`Libre Caslon Text`**, **`Spectral`**, **`Newsreader`** *(sem abuso de itálico decorativo)* | Publicações, cultura, moda, arquitetura, escrita | Funciona melhor em páginas sem cards, com fotografia real e espaço negativo generoso |
| **Condensada / Cartaz / Impacto** | **`Big Shoulders Display`**, **`Archivo`** *(widths variáveis)*, **`Anton`**, **`Barlow Condensed`** | Marcas ousadas, eventos, mídia, esporte, cultura urbana | Escala dramática (`64–120px`), `line-height: 0.92`, caixa alta controlada |
| **Humanista / Produto Real** | **`Figtree`**, **`Public Sans`**, **`Work Sans`**, **`Atkinson Hyperlegible Next`** | Apps de consumo, saúde, educação, fintech confiável | Altíssima legibilidade sem cara de boilerplate |
| **Display Expressiva** | **`Syne`**, **`Fraunces`** *(eixo `SOFT`)*, **`Cabinet Grotesk`** *(Fontshare)*, **`Unbounded`** | Estúdios criativos, música, marcas independentes | Use apenas no Display principal, sempre pareada com corpo neutro |
| **Mono Técnico Real** | **`Fragment Mono`**, **`Martian Mono`**, **`Spline Sans Mono`**, **`IBM Plex Mono`** | Dados tabulares (`tabular-nums`), código, índices arquivísticos | Nunca use para eyebrows decorativos com `·` |

---

## 5 Direções de Materialidade & Cor (Atributos em `tokens/identities.css`)

> Cada direção só faz sentido quando casada com a **estrutura certa** (coluna "Arquétipo Natural").

| Direção (`data-identity`) | Paleta Base | Materialidade & Cantos | Tipografia Sugerida | Arquétipo Natural |
| :--- | :--- | :--- | :--- | :--- |
| **`editorial-ink`** | Papel frio `#F8F8F6`, Tinta `#0E0E0E`, Acento Vermelho Sinal `#C81E1E` ou Azul Cobalto `#0038FF` | Cantos `0px`, zero cards flutuantes, apenas divisores `1px` e fotografia recortada | `STIX Two Text` + `Schibsted Grotesk` | Índice Tipográfico ou Spread Editorial |
| **`obsidian-tool`** | `#09090B` / `#121215`, Borda `rgba(255,255,255,0.09)`, CTA branco `#FAFAFA` + 1 cor funcional | Cantos `6–8px`, highlight sutil `1px` no topo, zero glows roxos | `Onest` ou `Switzer` + `Fragment Mono` | Canvas de Ferramenta Viva |
| **`studio-raw`** | Concreto `#E9E7E1`, Tinta `#111111`, Laranja Industrial `#E63B12` ou Verde `#0E7C4B` | Cantos `0–2px`, borda seca `1.5px`, alto contraste gráfico | `Archivo` / `Big Shoulders Display` + `Public Sans` | Spread Editorial Quebrado ou Índice |
| **`photo-dark`** | Preto fotográfico `#0B0B0C`, Texto `#F2F1ED`, Muted `#9B9992`, CTA sólido branco ou creme | Sem caixas; foco 100% em fotografia/vídeo full-bleed com sobreposição limpa | `Spectral` ou `Albert Sans` | História Full-Bleed Fotográfica |
| **`flexoki`** | Flexoki 2.0 completo (`tokens/flexoki.css`): Paper `#FFFCF0` / Black `#100F0F` | Cantos `6–8px`, leitura longa confortável, contraste AAA | `Newsreader` + `IBM Plex Sans` + `IBM Plex Mono` | Docs, Leitura, Apps de Conhecimento |
