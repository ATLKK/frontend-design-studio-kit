# Molde Arquitetural — Dashboard / Painel SaaS (Swiss Precision)

> **Quando usar:** Aplicações web autenticadas, painéis administrativos, analytics, CRMs, kanbans e ferramentas operacionais usadas diariamente.

---

## Configurações Recomendadas
- **Paleta:** `templates/globals-shadcn-flexoki.css` (Light `Paper` + Dark `Black` com troca instantânea)
- **Tipografia:** `Plus Jakarta Sans` ou `DM Sans` (UI) + `JetBrains Mono` (`tabular-nums` em todos os KPIs, datas e tabelas)
- **Stack:** `shadcn/ui` (Radix) + `Lucide` + `Recharts` + `Sonner` + `Motion` + `dnd kit` (se houver kanban/ordenação)
- **Taste Dials:** `DESIGN_VARIANCE: 3` · `MOTION_INTENSITY: 3` · `VISUAL_DENSITY: 7`

---

## Estrutura de Shell

```text
+------------------------------------------------------------------+
| Sidebar (240px fixa, bg --bg-2, border-r --ui)                   |
|   - Workspace Switcher (Radix DropdownMenu)                      |
|   - Busca rápida (Cmd+K Command Palette)                         |
|   - Grupos de navegação (ícone Lucide 16px + label 14px)         |
|   - Rodapé: tema Light/Dark + perfil                             |
+-------------------+----------------------------------------------+
|                   | Header contextual (h-14, border-b --ui)      |
|                   |   Breadcrumb | Filtro de Período | + Criar   |
|                   +----------------------------------------------+
|                   | Main Content (max-w-[1440px], p-6, gap-6)    |
|                   |   1. Faixa de KPIs (4 colunas, tabular-nums) |
|                   |   2. Grid 8/4: Gráfico Principal + Atividade |
|                   |   3. Tabela / Kanban com filtros e ações     |
+-------------------+----------------------------------------------+
```

---

## Padrões Obrigatórios por Bloco

### 1. Faixa de KPIs
- Superfície `--bg-2`, borda `1px solid --ui`, `rounded-[10px]`, `p-5`.
- Linha 1: Rótulo `12px font-medium text-[var(--tx-2)]` + ícone Lucide `16px`.
- Linha 2: Valor principal `28px font-semibold tabular-nums tracking-[-0.02em]`.
- Linha 3: Delta semântico com ícone direcional + cor Flexoki (`--success` ou `--danger`) — nunca só cor sem seta/sinal.

### 2. Gráficos (Recharts com Flexoki)
- **Gridlines:** `stroke="var(--ui)"` `strokeDasharray="3 3"` (quase invisíveis).
- **Eixos:** `11px` em `--tx-2`, sem linha de eixo pesada (`axisLine={false}`, `tickLine={false}`).
- **Séries:** Use `--chart-1` (`Blue`), `--chart-2` (`Orange`), `--chart-3` (`Cyan`), `--chart-4` (`Magenta`), `--chart-5` (`Green`).
- **Tooltip customizado:** Fundo `--bg`, borda `1px solid --ui-2`, `--shadow-md`, números em `tabular-nums`.

### 3. Tabelas & Listas de Alta Densidade
- Cabeçalho `11px uppercase tracking-[0.06em] text-[var(--tx-2)]`, fundo `--bg-2`.
- Linhas com `min-h-[44px]`, hover sutil `hover:bg-[var(--bg-2)]/70`, transição `120ms`.
- Colunas numéricas alinhadas à direita (`text-right tabular-nums`); textos longos com `min-w-0 truncate`.
- Mobile (`< 768px`): scroll horizontal contido (`overflow-x-auto`) ou transformação limpa em lista de itens.

### 4. Feedback & Interação (Zero Fricção)
- **Ações destrutivas:** Dialog Radix de confirmação + botão `--danger`.
- **Notificações:** `<Toaster position="bottom-right" />` do **Sonner** com estilos Flexoki e ação de "Desfazer" quando aplicável.
- **Atalhos frequentes (`Cmd+K`, setas, filtros):** `0ms` de atraso decorativo.
- **Todos os 4 estados extras obrigatórios:**
  1. **Loading:** Skeletons do mesmo tamanho real dos cards/linhas (zero layout shift).
  2. **Empty:** Ícone discreto + frase explicativa curta + 1 botão direto para criar o primeiro item.
  3. **Error:** Banner com `--danger-soft` / `--danger` + botão "Tentar novamente".
  4. **Offline / Sem resultados de filtro:** Botão "Limpar filtros" imediato.
