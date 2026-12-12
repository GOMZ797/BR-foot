# BR Foot | Roadmap vigente

Atualizado em 12/12/2026. Este documento mostra somente o plano atual. O histórico detalhado está no Git.

## Direção aprovada
Carreira brasileira de futebol com motor sistêmico e interface casual. Profundidade nas consequências do jogo, simplicidade nos comandos. Preservar saves e longevidade dos atletas.

## Estado das frentes
| Frente | Estado | Próximo critério |
|---|---|---|
| Brasileirão A/B, Copa do Brasil, Libertadores | Implementados com formatos simplificados | Ajustar apenas após teste de jogo |
| Cinco copas macro-regionais | Implementadas | Decidir futuramente se serão substituídas por estaduais |
| Base anual de jovens | Implementação inicial | Evoluir sem microgerenciamento |
| Navegação em cinco áreas e sistema visual | Integrados na main | Revisão visual e funcional por uso real |
| Escalação inteligente | PRs #12, #14 e #15 reunidos localmente | Quality Gate da integração e teste físico |
| Compatibilidade iPhone XR | HTML mobile aprimorado | Validar Safari real, save e toque |
| Calendário unificado | Proposta documentada | Revisar as [regras de datas, descanso e conflitos](CALENDARIO.md) |

## Prioridade imediata
1. Testar no iPhone XR o HTML atual, sem adicionar novos sistemas.
2. Corrigir apenas bugs comprovados na utilização real.
3. Executar Chromium E2E e Quality Gate oficial no SHA final.
4. Revisar a branch de integração com a main após os três jobs aprovados.
5. Consolidar uma versão estável para o usuário jogar.

## Próximas fases, depois da estabilização
- Auditar Central e Elenco: botões, feedback, lesões, rotação, save/load e erros de estado.
- Implementar o calendário de liga e copas após revisar a [especificação](CALENDARIO.md).
- Avaliar Série C/D, estaduais e formato da Libertadores como decisões de produto separadas.
- Evoluir base de jovens e balanceamento com métricas.
- Modularizar aos poucos, sem reescrita total.

## Restrições
Não implementar agora Série C/D, estaduais completos, suspensão acumulada ou novos sistemas de calendário. Não aposentar jogadores nem reduzir atributos por idade. Não reduzir cobertura de teste para conseguir CI verde. Atualizar HTML e fonte em conjunto; manter saves legados.


## Em revisão · 11/12/2026

Calibração do motor na carreira, com matriz 5×5 e controle independente de reação tática. Antes do aceite da interface, conferir posse, pausa, horário das trocas e leitura do campo no Safari do iPhone XR. O calendário unificado segue como entrega separada.
