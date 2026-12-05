# BR Foot | Roadmap vigente

Atualizado em 05/12/2026. Manter apenas o plano atual; substituir esta página quando prioridades ou estados mudarem.

## Direção aprovada
Carreira brasileira sistêmica, com interface casual e original. Profundidade por consequências no motor, não por excesso de controles. Preservar saves e regras permanentes de longevidade.

## Estado das frentes
| Frente | Estado | Próximo critério |
|---|---|---|
| Competições nacionais A/B, Copa do Brasil e Libertadores | Implementadas, formatos simplificados | Melhorar calendário e autenticidade sem quebrar saves |
| Cinco copas macro-regionais | Implementadas | Decidir futuramente se serão substituídas por estaduais |
| Base de jovens | Implementação inicial | Evoluir observação/desenvolvimento sem microgerenciamento |
| Navegação em cinco áreas e identidade visual | Integradas na main | Auditoria visual e funcional por tela |
| Escalação sugerida e salva | PR #12 em validação | Quality Gate final verde e teste do usuário |
| Calendário unificado | Ainda não iniciado | Especificar datas, descanso, conflitos e virada antes de codificar |

## Próxima sequência
1. Fechar PR #12 com sincronização da branch e Quality Gate oficial no SHA final.
2. Liberar v13.x para teste manual e recolher problemas concretos de jogo.
3. Auditar Central e Elenco: botões, alertas, rotação, feedback, save/load e estados indisponíveis.
4. Definir regras do calendário unificado e seus testes antes da implementação.
5. Avaliar Série C/D, estaduais e formato da Libertadores como decisões de produto separadas.
6. Evoluir base e balanceamento com métricas, sem reescrita total.

## Restrições
- Não implementar Série C/D, estaduais completos ou suspensão acumulada sem especificação aprovada.
- Não iniciar calendário junto da correção do Elenco.
- Não aposentar atletas nem regredir atributos por idade.
- Não reduzir testes para obter CI verde.
- Toda alteração deve sincronizar `src/game.js` com `index.html`, preservar saves e atualizar o handoff substituindo a versão anterior.
