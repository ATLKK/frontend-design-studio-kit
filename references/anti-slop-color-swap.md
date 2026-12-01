# Flexoki 2.0 — Tabela Anti-AI-Slop de Substituição de Cores

Extraído e verificado diretamente dos **10 cartões oficiais Flexoki (Steph Ango, MIT)** para eliminar o visual genérico e estridente que modelos de IA geram por padrão.

---

## Mapa Direto: "Clichê de IA" → "Tinta & Papel Flexoki"

| # | Família | Papel Semântico | ❌ Clichê de IA (Evitar) | ✅ Flexoki Light (`BG`/`600`) | ✅ Flexoki Dark (`BG`/`400`) | OKLCH Ref | Contraste Oficial | Uso Recomendado |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | **Paper** | Fundo Claro (`BG`) | `#FFFFFF` branco puro ofuscante | `#FFFCF0` *(BG-2: `#F2F0E5`)* | — | `99.0% 0.016 95°` | `18.6:1 AAA` (TX Black) / `5.0:1 AA` (TX-2 600) | Fundo principal claro quente; secundário em `50`, bordas em `100–200` |
| 02 | **Black** | Fundo Escuro (`BG`) | `#0F172A` azul-escuro genérico de IA | — | `#100F0F` *(BG-2: `#1C1B1A`)* | `17.0% 0.002 17°` | `12.0:1 AAA` (TX 200) / `5.2:1 AA` (TX-2 500) | Fundo escuro principal em `Black`, cards em `950`, texto principal em `200` (`#CECDC3`) |
| 03 | **Red** | Erro / Perigo | `#EF4444` vermelho alarme gritante | `#AF3029` | `#D14D41` | `50.4% 0.165 28°` | Light `6.2:1 AA` / Dark `4.4:1 LG` | Erros de formulário, confirmação destrutiva, exceções de código |
| 04 | **Orange** | Destaque Principal (`Accent`) | `#6366F1` botão roxo-índigo padrão de IA | `#BC5215` | `#DA702C` | `56.7% 0.152 45°` | Light `4.7:1 AA` / Dark `5.8:1 AA` | Botão primário, tag em foco, KPI destacado — cobre quente sobre Paper |
| 05 | **Yellow** | Aviso / Pendente | `#FACC15` amarelo neon fluorescente | `#AD8301` | `#D0A215` | `63.3% 0.129 86°` | Light `3.4:1 LG` / Dark `8.1:1 AAA` | Badges de alerta, avisos, nomes de função em código — ocre quente |
| 06 | **Green** | Sucesso / Positivo | `#22C55E` verde menta plástico | `#66800B` | `#879A39` | `55.9% 0.134 123°` | Light `4.4:1 LG` / Dark `6.1:1 AA` | Validação aprovada, status online, variação positiva — verde oliva contido |
| 07 | **Cyan** | Código / Tags / Dados | `#06B6D4` ciano neon cyberpunk | `#24837B` | `#3AA99F` | `55.4% 0.086 187°` | Light `4.4:1 LG` / Dark `6.7:1 AA` | Highlight de strings, tags técnicas, linha auxiliar de gráfico |
| 08 | **Blue** | Links / Info / Foco | `#3B82F6` azul elétrico de template | `#205EA6` | `#4385BE` | `48.2% 0.131 255°` | Light `6.4:1 AA` / Dark `4.9:1 AA` | Hiperlinks no texto, anéis de foco (`focus-visible`), callouts informativos |
| 09 | **Purple** | Sintaxe / Badges Pequenos | `#A855F7` roxo neon onipresente | `#5E409D` | `#8B7EC8` | `45.4% 0.145 295°` | Light `7.6:1 AAA` / Dark `5.4:1 AA` | Apenas constantes em código e pequenas badges de categoria — nunca como fundo/gradiente principal |
| 10 | **Magenta** | Séries de Gráficos / Notas | `#EC4899` rosa fluorescente barato | `#A02F6F` | `#CE5D97` | `49.5% 0.161 350°` | Light `6.5:1 AA` / Dark `5.1:1 AA` | Séries adicionais em gráficos multidimensionais e marcações secundárias |

---

## Regra de Ouro dos Degraus Light vs Dark

1. **No Light Mode (sobre `Paper #FFFCF0`)**:
   - Texto / ícones coloridos: use o degrau **`-600`** (ou **`-700`** para texto pequeno sobre `Yellow`/`Green`/`Cyan` se precisar de AAA rigoroso).
   - Fundos suaves de badges/alertas: use o degrau **`-50`** com borda **`-100`/`-200`** e texto **`-700`**.
2. **No Dark Mode (sobre `Black #100F0F` ou `950 #1C1B1A`)**:
   - Texto / ícones coloridos: use o degrau **`-400`** (nunca `-600`, que some no escuro).
   - Fundos suaves de badges/alertas: use o degrau **`-900`** (ou `color-mix(in oklch, var(--flexoki-*-400) 14%, transparent)`) com texto **`-300`/`-400`**.
3. **Ordem Recomendada para Séries de Gráficos (Recharts)**:
   1. Blue (`#205EA6` / `#4385BE`)
   2. Orange (`#BC5215` / `#DA702C`)
   3. Cyan (`#24837B` / `#3AA99F`)
   4. Magenta (`#A02F6F` / `#CE5D97`)
   5. Green (`#66800B` / `#879A39`)
   6. Purple (`#5E409D` / `#8B7EC8`)
