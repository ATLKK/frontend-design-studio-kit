# Catálogo de Identidades Visuais & Tipografia Curada (Anti-Uniformidade)

> **Regra Central:** Nunca aplique a mesma paleta (nem Flexoki!) em todo projeto. Escolha **1 dos 6 mundos visuais abaixo** conforme o nicho do produto e rejeite templates genéricos de galeria ("Dribbblização").

---

## Os 6 Mundos Visuais Prontos (`tokens/identities.css`)

### 01. Swiss Print & Editorial (`data-identity="swiss"`)
*Referências reais: Stripe Press, Kinfolk, Pentagram, Are.na, New York Times Magazine*
- **Sensação:** Editorial, confiante, arquitetural, atemporal. Zero enfeite infantil.
- **Paleta:** Fundo `#FAFAF8` · Superfície `#F1F0EB` · Tinta `#111111` · Muted `#5C5B57` · Accent Vermilion `#D92D20` ou Cobalt `#0047FF`.
- **Tipografia:** Display **`Instrument Serif`** ou **`Newsreader`** (usar *itálico* em 1–2 palavras-chave do título!) + Body **`Hanken Grotesk`** ou **`Inter Tight`** + Mono **`IBM Plex Mono`**.
- **Materialidade & Geometria:** Cantos secos **`0px–2px`**, **zero cards flutuantes** — use linhas divisórias `1px` (`border-t`, `divide-x`), contraste forte de escala (`64px` display vs `15px` body), colunas assimétricas.
- **Ideal para:** Produtos editoriais, estúdios, consultorias, fintechs sérias, portfólios, IA de escrita/pesquisa.

---

### 02. Dark Precision Instrument (`data-identity="instrument"`)
*Referências reais: Linear, Raycast, Vercel, Zed, Arc*
- **Sensação:** Instrumento de precisão, engenharia de software premium, silêncio visual.
- **Paleta:** Fundo `#09090B` · Superfície `#111113` · Elevação `#18181B` · Borda `rgba(255,255,255,0.08)` · Texto `#F4F4F5` · Muted `#8E8E93` · CTA primário monocromático **branco puro `#FAFAFA` com texto `#09090B`** + 1 micro-accent funcional (ex.: `#38BDF8` ou `#F59E0B` só em status/foco).
- **Tipografia:** Display & UI **`Geist`** ou **`Satoshi`** (peso `500`, tracking `-0.03em`) + Mono **`Geist Mono`** / **`JetBrains Mono`**.
- **Materialidade & Geometria:** Cantos **`8px–10px`**, highlight metálico no topo (`inset 0 1px 0 rgba(255,255,255,0.08)`), atalhos de teclado visíveis (`⌘K`), tabelas densas, **zero blobs roxos ou gradientes arco-íris**.
- **Ideal para:** DevTools, SaaS B2B técnico, analytics, plataformas de agentes, infraestrutura.

---

### 03. Tactile Consumer Soft (`data-identity="tactile"`)
*Referências reais: Apple, Airbnb, Notion, Superhuman, Cron, Things 3*
- **Sensação:** Amigável, tátil, polido, produto de consumo de altíssimo acabamento.
- **Paleta:** Fundo `#FFFFFF` (usado com profundidade real, não chapado!) · Superfície `#F6F6F4` · Texto `#18181B` · Muted `#636366` · 1 cor de marca vibrante bem dosada (ex.: Apple Blue `#0071E3`, Coral `#FF385C` ou Forest `#15803D`).
- **Tipografia:** Display **`Plus Jakarta Sans`** ou **`Bricolage Grotesque`** (`600–700`, tracking `-0.03em`) + Body **`DM Sans`** ou **`Manrope`**.
- **Materialidade & Geometria:** Cantos generosos **`14px–22px`** (squircles), **sombras compostas em 3 camadas** (`0 1px 2px`, `0 8px 24px -6px`, `0 0 0 1px rgba(0,0,0,0.05)`), botões com brilho interno sutil no topo, fotografia real e avatares humanos.
- **Ideal para:** Apps de consumo, marketplaces, produtividade, saúde, educação, SaaS para equipes não-técnicas.

---

### 04. Neo-Brutalist Industrial (`data-identity="industrial"`)
*Referências reais: Teenage Engineering, Nothing Tech, Poolsuite, Bloomberg Terminal*
- **Sensação:** Hardware físico, utilitário, corajoso, inesquecível. Impossível confundir com template genérico.
- **Paleta:** Concreto claro `#ECEBE6` · Painel `#E2E0D8` · Tinta `#121212` · Accent Laranja Sinal `#FF4D00` (ou Verde Técnico `#00A859`) · Dark opcional `#141414` + `#FF4D00`.
- **Tipografia:** Display **`Space Grotesk`** ou **`Syne`** ou **`Archivo`** (peso `700`, caixa alta em etiquetas técnicas) + Body **`IBM Plex Sans`** + Mono **`IBM Plex Mono`**.
- **Materialidade & Geometria:** Cantos **`0px–4px`**, bordas firmes `1.5px solid #121212`, grids visíveis estilo painel de sintetizador, botões mecânicos com sombra dura ou rebaixo (`active:translate-y-[1px]`), indicadores pontilhados/LED.
- **Ideal para:** Produtos de áudio/hardware, criatividade, ferramentas indie ousadas, eventos tech, Web3/fintech moderna.

---

### 05. Organic Luxury & Boutique (`data-identity="luxury"`)
*Referências reais: Aesop, Studio KO, Byredo, Framer Gallery, Arquitetura & Moda*
- **Sensação:** Calmo, artesanal, caro, respiração generosa, foco em fotografia e textura.
- **Paleta:** Travertino `#F4F0EA` · Areia `#EAE4DA` · Espresso `#1F1B18` · Muted `#6E655E` · Accent Bronze `#8C6239` ou Oliva Escuro `#3F4D3A`.
- **Tipografia:** Display **`Cormorant Garamond`** ou **`Fraunces`** (peso `300–400`, grande `64px–88px`, itálico elegante) + Body **`DM Sans`** ou **`Outfit`** (`14px–15px`).
- **Materialidade & Geometria:** Cantos **`0px` ou `999px` (pill)** — nunca `rounded-lg` genérico no meio termo; fotografia full-bleed com proporção editorial (`4:5`, `16:10`), espaçamento amplo (`py-28`).
- **Ideal para:** E-commerce premium, arquitetura, gastronomia, hotelaria, marcas pessoais de alto padrão, beleza/bem-estar.

---

### 06. Warm Analog Ink — Flexoki 2.0 (`data-identity="flexoki"`)
*Referências reais: Obsidian, Steph Ango, ferramentas de leitura e escrita*
- **Paleta:** Paper `#FFFCF0` / Black `#100F0F` + escalas completas em `tokens/flexoki.css`.
- **Tipografia:** **`Newsreader`** + **`IBM Plex Sans`** + **`JetBrains Mono`**.
- **Regra anti-Gen-2-slop:** Use Flexoki para **leitura, docs, apps de notas e ferramentas de conhecimento** — evitando sempre a fórmula batida *eyebrow mono + card KPI de brinquedo*.

---

## Biblioteca Curada de Fontes (Fuja do `Inter` Padrão!)

Todas gratuitas e prontas para produção (**Google Fonts** ou **Fontshare**):

| Categoria | Fontes Recomendadas | Personalidade | Tracking Ideal (Display) |
| :--- | :--- | :--- | :--- |
| **Display Serif Editorial** | `Instrument Serif`, `Newsreader`, `Fraunces`, `Cormorant Garamond`, `Playfair Display` | Autoridade editorial, contraste dramático, humano | `-0.02em` a `-0.035em` |
| **Neo-Grotesque Moderna** | `Geist`, `Satoshi` *(Fontshare)*, `Switzer` *(Fontshare)*, `Hanken Grotesk`, `Inter Tight` | Precisão suíça, SaaS maduro (Linear/Stripe feel) | `-0.03em` a `-0.04em` |
| **Expressiva / Contemporânea** | `Bricolage Grotesque`, `Cabinet Grotesk` *(Fontshare)*, `Syne`, `Clash Display` *(Fontshare)*, `Space Grotesk` | Presença forte, memorável, marcas modernas | `-0.03em` |
| **Corpo / UI Ultra-Legível** | `DM Sans`, `Plus Jakarta Sans`, `Manrope`, `IBM Plex Sans`, `Outfit`, `Geist` | Leitura longa confortável, interface limpa | `0` a `-0.01em` |
| **Mono Técnico** | `JetBrains Mono`, `Geist Mono`, `IBM Plex Mono`, `Commit Mono` | Tabelas, código, `tabular-nums`, etiquetas técnicas | `0` (ou `+0.06em` em caps) |

### Regra de Ouro de Combinação
1. **Contraste de escala real:** `H1 >= 3.2×` o tamanho do corpo (ex.: `56px` vs `16px`). Títulos pequenos (`20px–24px`) sobre texto `14px` matam qualquer identidade.
2. **Contraste de voz:** Combine **1 fonte com personalidade** no Display (ex.: `Instrument Serif` ou `Cabinet Grotesk`) com **1 fonte neutra** no corpo (ex.: `DM Sans` ou `Hanken Grotesk`).
3. **Carregamento real:** Sempre importe as fontes via `<link>` / `next/font` — nunca julgue um layout rodando em fallback de fonte do sistema (`Arial`/`Segoe UI`).
