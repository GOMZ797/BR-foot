# Calendário unificado da carreira

**Estado: proposta para revisão.** Esta especificação mantém os formatos e as regras de classificação da versão atual.

## Datas da temporada

O primeiro domingo de janeiro é o dia 0 da temporada. Todas as datas são dias civis, sem horário de jogo. Em cada dia do calendário, um clube disputa no máximo uma partida. Entre duas partidas do mesmo clube, a diferença mínima é de três dias civis.

| Competição | Janela proposta | Regras |
|---|---|---|
| Regionais | Domingos e quartas do dia 0 ao 59 | 17 datas de grupos e uma data comum para as finais. Cada regional mantém seu número de rodadas e suas folgas. |
| Séries A e B | 38 domingos, do dia 63 ao 322 | Uma rodada por domingo nas duas divisões. |
| Copa do Brasil | Quartas após as rodadas 5, 11, 17, 23, 29 e 35 da liga | Preliminar, fase de 32, oitavas, quartas, semifinal e final, nessa ordem. |
| Libertadores | Dez datas, do dia 325 ao 357 | Sorteio após a última rodada da Série A. Os 16 primeiros mantêm as vagas. Seis rodadas de grupos e quatro fases eliminatórias em jogo único. |

Em 2026, a primeira data regional cai em 4 de janeiro, a rodada de abertura da liga em 8 de março, a última rodada em 22 de novembro e a final continental em 27 de dezembro. O Sudeste ocupa as 17 datas de grupos. Um regional mais curto usa as primeiras datas disponíveis e aguarda a final comum, quando os dois classificados estiverem definidos. O quadro comporta os 218 jogos regionais, os 760 da liga, os 39 da Copa do Brasil e os 111 da Libertadores.

A primeira versão usa datas fixas. Se uma partida perder a data por inconsistência do save ou conflito, preserve o resultado de partidas encerradas. Para reagendar uma partida pendente, procure a primeira data futura que respeite a ordem da fase e a folga dos dois clubes. Se for preciso mover partidas dependentes, faça isso no mesmo avanço, antes de gravar. O motor não precisa de cancelamentos aleatórios nem de um modelo de viagens nesta entrega.

## Avanço e descanso

- Central e Calendário leem a mesma agenda. O próximo compromisso indica data, competição, fase, adversário e mando. Fases sem adversário definido mostram a data e a condição de classificação.
- Ao avançar para o próximo compromisso, o jogo simula datas anteriores em ordem, inclusive quando o clube do jogador folga ou está eliminado. Nos dias em que o usuário disputa uma partida, os demais jogos do dia avançam com ela. As telas das copas levam ao próximo compromisso da carreira; simular uma competição isoladamente não pode saltar jogos pendentes de outra.
- O modo rápido e o modo ao vivo usam o mesmo registro de conclusão. Cada chave identifica temporada, competição, fase ou rodada e confronto. Repetir uma ação ou reabrir o save não altera um placar concluído, repete uma partida nem reaplica despesas mensais.
- Na primeira partida conhecida de um clube, mantenha a recuperação atual de até 20 pontos. Depois, aplique `min(20, floor(20 × dias desde a última partida / 7))` antes de escalar, tanto para o usuário quanto para a IA. Pela fórmula, três dias recuperam até 8 pontos, quatro dias até 11 e sete dias até 20. O desgaste produzido em campo e as regras de lesão ficam sob o motor de partidas atual.
- A abertura das janelas de mercado continua vinculada às rodadas 10 e 35. Finanças e eventos mensais acompanham o avanço da data, inclusive quando o clube fica sem jogar. A virada anual espera liga e copas terminarem e segue para a abertura seguinte. A regra de recesso fixo de 100 dias deixa de ser aplicada quando a carreira passa ao novo calendário.

## Saves existentes

Preserve os resultados, as chaves em andamento, os campeões e o histórico. Uma carreira já iniciada termina a temporada atual pelo fluxo legado. A agenda passa a valer em uma temporada nova, sem recuar o relógio do save. Casos legados em que a abertura de janeiro já passou precisam de um plano de transição testado antes da migração; mantenha o fluxo legado enquanto a transição não puder ser feita com segurança. A data real de uma partida antiga não deve ser inferida quando o save nunca a registrou.

## Aceite de implementação

1. Rodar temporadas completas com pelo menos duas seeds, um clube da Série B e um finalista da Libertadores. Conferir totais, classificação, promoção e rebaixamento.
2. Checar a unicidade dos confrontos e a folga de três dias para todos os clubes, incluindo finalistas que disputam múltiplas competições. Testar uma remarcação que afete a fase seguinte.
3. Confirmar recuperação equivalente nos modos rápido e ao vivo e atraso de recuperação em semanas com dois jogos.
4. Salvar e recarregar após uma partida ao vivo, entre fases de copa e na virada da temporada. Verificar que resultados, descanso e lançamentos mensais continuam consistentes.
5. Verificar que Central, Calendário e telas de copa apontam para a mesma partida e que um usuário eliminado consegue avançar até a próxima temporada.

A janela proposta foi verificada em 400 anos consecutivos. As 72 datas distintas de competição cabem no ano civil, com três dias ou mais entre datas e pelo menos sete dias entre a final continental e a abertura seguinte. Essa checagem valida o espaço no calendário. A execução e a migração serão verificadas com a implementação.
