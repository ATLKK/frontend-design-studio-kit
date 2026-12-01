# Anatomia Real do "AI Slop" (Pesquisa de Fóruns, HN, Reddit & Designers)

Este documento sintetiza **por que humanos identificam uma tela feita por IA em menos de 0,5 segundo** — mesmo quando você remove gradientes roxos e troca as cores para tons "elegantes".

---

## Os 7 Motivos Estruturais (Não É Só Cor!)

### 1. O "Anti-Slop" Virou o AI Slop Geração 2 (*"Claude Beige + Instrument Serif"*)
- **Geração 1 (2023–2024):** Fundo `#0F172A`, gradiente `#6366F1 -> #A855F7 -> #06B6D4`, pílula `✨ Powered by AI`, 3 cards simétricos com emojis.
- **Geração 2 (2025–2026):** Fundo bege/creme/off-white + **`Instrument Serif` com uma palavra em *itálico*** + eyebrow mono em caixa alta + borda fina `1px` + botão laranja/preto + caixinha arredondada na direita.
- **Por que acontece:** Quando todas as IAs e prompts tentaram fugir do Geração 1, convergiram para o mesmo "bom gosto seguro" editorial. Hoje o bege + Instrument Serif itálico entrega IA tão rápido quanto o roxo antigo.

### 2. Trocar "Skin" (Cores/Fontes) no Mesmo Esqueleto de Template
Mudar paleta, fonte e `border-radius` mantendo o **mesmo esqueleto** (*Eyebrow → H1 → subtítulo de 2 linhas → 2 botões → card na direita → faixa de 4 colunas embaixo*) não cria identidade. O cérebro humano lê a **silhueta estrutural** antes de ler cor ou fonte.

### 3. Interface 100% CSS Puro (Zero Mundo Real)
Sites humanos marcantes ancoram o olhar em algo que existe fora do CSS:
- Fotografia real com direção de arte, recorte intencional e luz real
- Ilustração ou gráfico vetorial autoral feito sob medida
- Produto real complexo funcionando (ou vídeo/captura real)
- Marca/tipografia com personalidade física

Quando 100% da página é construída apenas com `<div>` retangulares, bordas `1px`, texto e ícones Lucide finos, ela parece imediatamente um artefato sintético de código.

### 4. "Overbuilding" e Pânico do Espaço Vazio
Modelos de IA têm medo de deixar uma dobra com espaço negativo real (`140px–200px` de respiro entre seções ou apenas 1 imagem + 1 frase). Para "provar trabalho", eles poluem cada canto com:
- Eyebrows técnicos no topo de toda seção
- Status dots falsos (`● Online`, `● Liquidado`)
- Atalhos decorativos (`⌘K`) onde ninguém pediu
- Badges, chips e bordas em tudo — igualando o peso visual de todos os elementos e destruindo a hierarquia.

### 5. Cacoetes Textuais e de Pontuação de LLM
Mesmo num layout limpo, o texto entrega a IA na hora:
- **Middle dot (`·` ou `•`) em eyebrows:** `VERSÃO 2.4 · DESIGN` ou `FINANCEIRO · PAINEL`
- **Antítese binária ("X, não Y"):** *"em 11 minutos, não 3 dias"*, *"clareza, não ruído"*
- **Travessão (`—`) excessivo e adjetivos vazios:** *"sem ruído visual"*, *"escale seu fluxo"*, *"experiência fluida e moderna"*.

### 6. Regressão à Média Estatística (Zero Risco)
LLMs calculam o centro da curva normal do que é "seguro e educado". Design humano memorável quase sempre contém **pelo menos uma decisão opinativa, assimétrica ou ligeiramente "estranha"** específica para aquela marca (uma foto ocupando 100% da tela, um índice sem nenhum card, um título que sangra a largura inteira, uma navegação fora do padrão).

### 7. A Armadilha da Iteração (*Self-Optimizing to the Mean*)
Cada vez que você pede para a IA *"deixar mais limpo / polido / profissional"* iterando sobre a própria saída dela, o modelo remove qualquer traço autoral e puxa o layout de volta para o padrão médio de Tailwind/shadcn.

---

## As 4 Regras de Quebra Real

1. **Simplicidade artesanal em vez de template engessado:** escolha um molde limpo em `molds/artisanal-patterns.mold.md` e aplique os 8 detalhes silenciosos de `references/artisanal-craft-details.md` (raios aninhados, luz no topo dos botões, sombra em 3 camadas, divisores finos).
2. **Mídia real obrigatória em páginas de marca/marketing:** planeje fotografia real, ilustração autoral ou ferramenta viva real — nunca "card KPI de brinquedo com 4 barrinhas".
3. **Corte de 40% (Subtração Ativa):** antes de entregar, delete pelo menos 40% da decoração que a IA inseriu por reflexo (eyebrows com `·`, badges sobrando, bordas redundantes, status dots falsos, métricas de preenchimento).
4. **Preserve 1 escolha autoral de risco:** defina explicitamente no `DESIGN_SPEC.md` qual decisão foge da média estatística para aquele produto específico.
