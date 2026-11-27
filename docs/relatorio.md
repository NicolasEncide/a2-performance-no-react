# Relatório Técnico — Grupo 5: Performance no React (SocialConnect)

## 1. Objetivo
Aplicar e medir técnicas fundamentais de otimização de performance no front-end React do projeto **SocialConnect** (`socialconnect-front`), com foco no cenário de listas grandes (**1.000+ beneficiários**), code splitting e análise com **React Profiler**.

---

## 2. O que foi implementado

| Técnica | Onde foi aplicada | Para que serve |
|---|---|---|
| **`React.lazy` + `Suspense`** | `socialconnect-front/src/App.tsx` | Separa `BeneficiarioList` e `BeneficiarioForm` em chunks JS independentes, carregando o formulário apenas quando o usuário acessa a tela de cadastro/edição. |
| **`React.memo`** | `socialconnect-front/src/components/BeneficiarioRow.tsx` | Evita que todas as linhas da tabela re-renderizem quando apenas um estado não relacionado no componente pai muda. |
| **`useCallback`** | `App.tsx` (`handleEditBeneficiario`) e `BeneficiarioList.tsx` (`handleDelete`) | Mantém a referência das funções estável entre renders para não invalidar o `React.memo` das linhas. |
| **`useMemo`** | `socialconnect-front/src/components/BeneficiarioList.tsx` | Memoriza o resultado da filtragem/ordenação da lista para não recalcular em re-renders não relacionados. |
| **`<Profiler>` + Modo Demo** | `socialconnect-front/src/components/BeneficiarioList.tsx` e `src/utils/demoData.ts` | Gera 1.200 beneficiários em memória para teste sem depender do banco e exibe o tempo real de render (ms) em modo desenvolvimento (`npm run dev`). |

---

## 3. Resultados Medidos

### 3.1. Code Splitting (`npm run build` com Vite)
- `index-*.js` (bundle inicial): **289.49 kB** (gzip: 95.08 kB)
- `api-*.js` (cliente Axios): **143.92 kB** (gzip: 47.91 kB)
- `BeneficiarioList-*.js` (chunk sob demanda): **78.69 kB** (gzip: 24.69 kB)
- `BeneficiarioForm-*.js` (chunk sob demanda com RHF + Zod): **100.94 kB** (gzip: 29.01 kB)

### 3.2. Tempo de Re-render com 1.200 Beneficiários (`npm run dev` + `<Profiler>`)
Ao clicar no botão **Re-render Pai** (alterando um contador no componente pai sem modificar os dados da tabela):
- **Com otimizações (`memo` + `useMemo` + `useCallback`):** `1.40 ms – 1.80 ms` por render.
- **Sem otimizações:** `695.20 ms – 706.90 ms` por render (recalculando filtro e re-renderizando todas as 1.200 linhas).

---

## 4. Trade-offs e Boas Práticas (Para o Debate)
- **Não otimizar prematuramente:** `React.memo`, `useMemo` e `useCallback` têm custo de memória e comparação de dependências/props. Em listas pequenas (ex.: 10 itens paginados), o ganho costuma ser irrelevante.
- **Armadilha comum:** Usar `React.memo` passando funções inline (`onClick={() => ...}`) ou objetos/arrays criados dentro do render invalida a comparação rasa (`shallow comparison`) e anula o benefício.
- **Complemento em produção:** Para listas enormes exibidas de uma só vez sem paginação no servidor, a próxima evolução natural é **virtualização de lista** (renderizar apenas as linhas visíveis na janela).
