# Registro de Uso de IA Generativa

> **Política da disciplina:** O uso de IA generativa é permitido como
> assistente. O discente é **integralmente responsável** por testar, auditar e
> defender todo o código entregue, independentemente de como foi gerado.

## Instruções

Para cada aula ou entrega, registre abaixo:
- **Data**
- **Ferramenta** (ChatGPT, Copilot, Claude, etc.)
- **Prompt(s) utilizado(s)** (resumo ou cópia)
- **O que foi feito com a saída** (copiado integralmente, adaptado, usado como referência, descartado)

---

## Registro

| Data | Aula | Ferramenta | Prompt (resumo) | Uso da saída |
|------|------|------------|-----------------|--------------|
| 25/11/2026 | Avaliação A2 (Grupo 5) | Antigravity (Gemini) | "Aplicar otimizações básicas de Performance no React (React.memo, useMemo, useCallback, React.lazy/Suspense e Profiler) na listagem de beneficiários do SocialConnect, gerar documentação básica e slides." | Implementação base das otimizações em `socialconnect-front/`, geração do relatório resumido e dos slides, revisados e testados localmente pelo grupo. |

### O que o grupo revisou e domina
- Diferença entre `React.memo` (componente), `useMemo` (valor calculado) e `useCallback` (referência de função).
- Como o `React.lazy` + `Suspense` separa `BeneficiarioForm` e `BeneficiarioList` em chunks distintos no build do Vite.
- Como identificar re-renders desnecessários com `<Profiler>` e React DevTools Profiler em listas grandes (1.200 registros).
- Trade-offs: quando evitar otimização prematura (listas pequenas, props que mudam sempre, custo de memória/comparação).

---

_Declaração: Ao submeter este repositório, confirmo que todo o código foi
revisado, testado e compreendido por mim._