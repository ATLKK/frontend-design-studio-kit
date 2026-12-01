# Os Pequenos Detalhes que Fazem um Frontend Simples Parecer Artesanal (e Não IA)

> **Princípio Central:** A maioria dos produtos não precisa de um layout maluco ou experimental. Precisa de uma **interface limpa, intuitiva e simples**, onde o acabamento silencioso nos pequenos detalhes elimina o estigma de "feito por IA".

---

## Os 2 Extremos a Evitar
- ❌ **AI Slop (Gen-1 e Gen-2):** gradiente roxo no fundo escuro, bege + `Instrument Serif` itálico padronizado, eyebrow com `·`, card KPI de brinquedo com 4 barrinhas, excesso de badges e copy vazia.
- ❌ **Exagero Experimental:** layouts confusos, tipografia ilegível gigante, controles teatrais sem utilidade real que atrapalham o usuário.
- ✅ **Zona Alvo (Artesanal & Simples):** layout limpo e familiar, elevado pelos **8 detalhes táteis abaixo**.

---

## Os 8 Detalhes Silenciosos de Acabamento Artesanal

### 1. Raios de Borda Aninhados Matematicamente (`outer = inner + padding`)
Um dos sinais mais imediatos de trabalho humano sênior:
- Se um card tem `padding: 8px` e um botão/item interno tem `border-radius: 6px`, o card externo DEVE ter `border-radius: 14px` (`6 + 8`).
- IAs quase sempre colocam `rounded-xl` fora e `rounded-lg` dentro sem calcular — as curvas ficam visualmente "tortas" nos cantos.

### 2. Luz Sutil no Topo dos Botões (Física Real, Sem Gradiente Chamativo)
Em vez de um botão chapado plano (que parece wireframe HTML) ou um gradiente neon:
```css
.btn-primary {
  background: #18181B;
  color: #FAFAFA;
  border: 1px solid #09090B;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.16),
    0 1px 2px rgba(0, 0, 0, 0.14);
}
.btn-primary:active {
  transform: scale(0.985);
}
```
É quase imperceptível conscientemente, mas faz o botão parecer um objeto acabado e tátil.

### 3. Sombras em 3 Camadas Suaves (Anel + Contato + Ambiente)
Nunca use `shadow-lg` genérico do Tailwind. Combine um anel hairline translúcido com duas sombras suaves:
```css
--shadow-surface:
  0 0 0 1px rgba(15, 23, 42, 0.06),
  0 1px 2px rgba(15, 23, 42, 0.04),
  0 6px 16px -4px rgba(15, 23, 42, 0.06);
```
No modo escuro, troque a sombra escura por **borda translúcida de `rgba(255,255,255,0.08)` + brilho interno superior `inset 0 1px 0 rgba(255,255,255,0.05)`**.

### 4. Superfície Calma em 2 Degraus (Sem Caixas Dentro de Caixas)
- Escolha um fundo base limpo e neutro (ex.: `#FCFCFB` no claro ou `#111113` no escuro) e apenas **1 degrau de superfície** (`#F5F5F3` ou `#18181B`).
- Deixe texto e controles respirarem direto no fundo sempre que possível — use divisores finos de `1px` em vez de embrulhar cada bloco em um card.

### 5. Tipografia Serena e Bem Ajustada (Sem Fontes Clichê de IA)
- Evite `Inter` padrão e evite o uniforme `Instrument Serif` itálico.
- Prefira fontes limpas e humanas: **`Onest`**, **`Switzer`**, **`Schibsted Grotesk`**, **`Figtree`**, **`Public Sans`**, **`IBM Plex Sans`** (e **`Newsreader`** ou **`STIX Two Text`** apenas quando houver leitura editorial real).
- Ajuste fino: títulos com `letter-spacing: -0.025em`, `line-height: 1.12`, `text-wrap: balance`; números sempre em `font-variant-numeric: tabular-nums`; parágrafos limitados a `58ch–64ch`.

### 6. Copy Humana, Curta e Direta
A maneira mais rápida de tirar o cheiro de IA de um site simples é limpar o texto:
- Corte 100% dos eyebrows com `·` (`VERSÃO 2.4 · PRODUTO`).
- Corte 100% das fórmulas *"X, não Y"* (*"em 11 minutos, não 3 dias"*).
- Corte adjetivos inflados (*"revolucione"*, *"escale"*, *"zero ruído visual"*).
- Escreva como uma pessoa explicando o produto para um amigo em uma frase simples.

### 7. Contenção (Corte de 30–40% do Excesso)
Antes de considerar pronto, remova tudo o que a IA colocou "por garantia":
- Status dots verdes falsos (`● Online`)
- Atalhos `⌘K` que não abrem nada
- Badges/chips repetidos em todas as linhas
- Ícones decorativos em cima de cada parágrafo

### 8. Micro-Interações Honestas (`< 220ms`)
- Clique tátil discreto (`scale(0.985)` em `100ms`), hover suave em `150ms`, popovers e modais em `180–240ms` com `cubic-bezier(0.23, 1, 0.32, 1)`.
- Zero animações chamativas pulando na tela quando o usuário só quer trabalhar.
