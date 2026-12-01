# Moldes Estruturais Reais — 4 Arquiteturas Opostas (Zero Skin-Swapping)

> **Por que este arquivo substituiu o antigo molde único:** Trocar paleta e fonte mantendo o mesmo esqueleto (*Hero 2 colunas + eyebrow + 2 botões + card na direita + strip de 4 colunas*) sempre parece IA. Escolha **1 dos 4 arquétipos estruturalmente opostos** abaixo conforme a natureza real do produto.

---

## Arquétipo A — Full-Bleed Media / Photographic Story
*Para marcas físicas, arquitetura, moda, hospitalidade, produtos autorais, estúdios criativos e hardware.*

```text
+------------------------------------------------------------------+
| Logo discreto                                     Menu minimal   |
|                                                                  |
|                                                                  |
|            [ FOTOGRAFIA REAL / VÍDEO / CENA 90dvh ]              |
|            (zero cards flutuantes, zero badges,                  |
|             zero grade de 3 ícones acima da dobra)               |
|                                                                  |
|  Título grande (Spectral / Albert Sans)                          |
|  Uma frase concreta.  [ Ação única ]                             |
+------------------------------------------------------------------+
```

- **Regra estrutural:** A mídia real ocupa **70–100% da primeira dobra**. O texto senta com discrição na base (ou canto), sem caixa atrás.
- **Corte obrigatório:** Zero eyebrow com `·`, zero barra de métricas falsa, zero segundo botão competindo.
- **Ritmo abaixo da dobra:** Seções de `160px+` alternando foto grande (`4:5` ou `16:10`) com blocos curtos de texto (`max-w-[46ch]`).

---

## Arquétipo B — Zero-Card Typographic Index
*Para estúdios, arquivos, consultorias técnicas, publicações, portfólios sérios e catálogos.*

```text
+------------------------------------------------------------------+
| Nome do Estúdio                  Trabalhos    Notas    Contato   |
+------------------------------------------------------------------+
|                                                                  |
|  TÍTULO GIGANTE DIRETO NO FUNDO (64px–88px)                      |
|  Sem borda, sem sombra, sem pílula, sem eyebrow acima.           |
|                                                                  |
+------------------------------------------------------------------+
| 01   Projeto / Item Real                   Categoria       2026  |
+------------------------------------------------------------------+
| 02   Projeto / Item Real                   Categoria       2026  |
+------------------------------------------------------------------+
| 03   Projeto / Item Real                   Categoria       2026  |
+------------------------------------------------------------------+
```

- **Regra estrutural:** **PROIBIDO usar cards arredondados ou sombras.** Toda hierarquia vem de escala tipográfica, alinhamento rigoroso e linhas horizontais `1px`.
- **Interação:** Hover/clique na linha revela imagem real ou resumo contextual lateral (sem abrir modal desnecessário).
- **Direção natural:** `editorial-ink` (`STIX Two Text` + `Schibsted Grotesk`) ou `studio-raw`.

---

## Arquétipo C — Tool-First Live Canvas (Sem Hero de Marketing)
*Para ferramentas usadas diariamente, DevTools, utilitários web, calculadoras, trackers e SaaS técnicos.*

```text
+------------------------------------------------------------------+
| Workspace   [ Filtro real funcional... ]           [ + Novo ]    |
+------------------+-----------------------------------------------+
| Vistas reais     |  Lista / Canvas / Tabela viva manipulável     |
| - Ativos (12)    |  (o usuário já testa, filtra e interage nos   |
| - Revisão (3)    |   primeiros 2 segundos — sem bloco de venda)  |
| - Arquivados     |                                               |
+------------------+-----------------------------------------------+
```

- **Regra estrutural:** O produto **É** a primeira tela. Nenhuma frase motivacional gigante, nenhum botão "Começar Agora" vazio.
- **Corte obrigatório:** Nenhum `⌘K` se não houver paleta de comandos real funcionando; nenhum status dot decorativo.
- **Direção natural:** `obsidian-tool` (`Onest` / `Switzer` + `Fragment Mono`) ou `flexoki` (para ferramentas de escrita/leitura).

---

## Arquétipo D — Broken Editorial Spread (Grid Quebrado de Revista)
*Para marcas opinativas, mídia independente, eventos, produtos culturais e lançamentos marcantes.*

```text
+------------------------------------------------------------------+
| MANCHETE CONDENSADA ENORME SANGRANDO 10 COLUNAS (80px–112px)     |
+------------------------+-----------------------------------------+
|                        |  [ Imagem / Arte sangrando até a borda  |
|  Espaço negativo real  |    direita da tela, sem border-radius ] |
|  (intencionalmente     |                                         |
|   vazio no topo)       +-----------------------------------------+
|                        |  Parágrafo direto de 3 linhas (42ch)    |
|  Nota de rodapé real   |  Link simples sublinhado →              |
+------------------------+-----------------------------------------+
```

- **Regra estrutural:** Assimetria assumida — deixe uma coluna inteira respirando vazia no topo para criar tensão visual real com o bloco principal.
- **Direção natural:** `studio-raw` (`Archivo` / `Big Shoulders Display` + `Public Sans`) com bordas `1.5px` secas e `0px` de raio.
