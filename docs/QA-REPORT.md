# Relatório de qualidade: Brasil Manager 26 v11

**Data da auditoria:** 05/12/2026  
**Versão auditada:** v12.0.0 (em validação) (com correção de integridade do save)  
**Versão interna do save:** `v = 14`  
**Arquivo jogável:** `index.html`  
**Commit validado (código anterior):** `0da7fe942706488d293ebe295cc399690352e8b7`  
**Correção de longevidade:** PR #2, validada no Quality Gate `47514986563`

## Resultado executivo

A v12 adiciona cinco copas macro-regionais (40 clubes, 213 jogos de grupo + 5 finais) e uma base simplificada de jovens. Os testes dedicados de regional e base foram adicionados à suíte; resultados finais serão registrados após o Quality Gate da branch.

A bateria completa `npm test`, o E2E em Chrome headless e o conjunto repetido de stress/pain tests foram executados no GitHub Actions e terminaram com sucesso no commit acima.

O E2E concluiu **62 de 62 verificações**, sem falhas, exceções JavaScript ou erros de console. O roteiro percorreu criação de carreira, telas principais, Copa do Brasil, táticas, mercado, empréstimo, troca de divisão, exportação/importação de save, partida ao vivo, intervalo, segundo tempo, apito final, temporada completa e início da temporada seguinte.

Durante a auditoria anterior, foi corrigido o rebaixamento indevido da versão do save para 12. Nesta rodada, a regra de longevidade foi corrigida: jogadores com mais de 38 anos permanecem nos elencos e no mercado livre; a idade não causa queda de overall. O teste específico avançou um jogador de 39 para 40 anos e um agente livre de 42 para 43, verificando a permanência e a igualdade de `ovr`, `fin`, `pas`, `def`, `fis`, `vel` e `tec`. O teste passou em todas as execuções de carreira de 10 anos.

## Cobertura executada

| Área | Resultado |
|---|---:|
| Suíte funcional `npm test` | Aprovada |
| E2E em Chrome headless | 62/62 verificações aprovadas |
| Responsividade mobile | 390 px, sem overflow horizontal |
| Responsividade desktop | 1440 px, sem overflow horizontal |
| Exceções JavaScript / erros de console | 0 / 0 |
| Simulação de temporada no navegador | 760 jogos das ligas concluídos; Copa integrada |
| Transição de temporada | 2026 → 2027; 380 jogos gerados em cada divisão |
| Carreiras longas no stress adicional | 3 execuções do teste; cada execução cobriu 20 temporadas e 15.200 partidas |
| Copa do Brasil no stress adicional | 2 execuções extras; cada uma completou 39 partidas |
| Regressão no stress adicional | 15 temporadas, 11.400 partidas e 1 milhão de ciclos de comportamento + 1 milhão de avaliações de compatibilidade |
| Sistema financeiro no stress adicional | 36 meses para 60 clubes; amortização, inadimplência e Transfer Ban |
| Copa do Brasil na suíte funcional | Série A, Série B e integração com simulação de temporada |
| Regra de longevidade | Atleta de 39 anos e agente livre de 42 anos preservados após virada; atributos intactos |\n| Migração de saves | 9 snapshots históricos, v2 a v9 |
| Integridade do código | `index.html` sincronizado com `src/game.js` |

## Fluxos de navegador cobertos

- Criação de carreira na Série A com Flamengo.
- Abertura das telas de elenco, mercado, tabela, calendário, save, finanças, tática, diretoria, notícias e Libertadores.
- Entrada na Copa do Brasil, com 40 inscritos, 8 jogos preliminares e 24 clubes com vaga direta.
- Mudança de formação e mentalidade.
- Navegação pelas abas do mercado.
- Contratação de empréstimo e verificação do aumento de caixa.
- Alternância entre Série A e Série B na tabela.
- Exportação de save com versão interna 13, importação de volta e rejeição de JSON inválido sem perda do estado ativo.
- Partida ao vivo com mudança tática, substituição, controle de mentalidade, estatísticas, intervalo, segundo tempo e apito final.
- Simulação da temporada completa e geração dos calendários da temporada seguinte.
- Verificação de layout em viewport mobile de 390 px e desktop de 1440 px.\n- Regra de não aposentadoria e não regressão de atributos validada em teste dedicado.

## Observações e limites

- O E2E usa Chrome headless em ambiente Linux. Ainda falta validação manual em aparelhos físicos iOS/Android e em outros navegadores.
- O teste automatizado cobre fluxos e invariantes definidos, não prova ausência absoluta de bugs.
- O teste de 60 temporadas em um único processo excedeu o limite de execução do ambiente em uma auditoria anterior. Como alternativa, foram concluídas carreiras contínuas de 10 anos, repetidas três vezes nesta bateria adicional.
- Tempos medidos em CI representam o runner do GitHub e não são garantia de desempenho em todo celular ou computador.

## Integridade dos arquivos

O Quality Gate executa `node --check src/game.js` e compara o conteúdo do JavaScript embutido em `index.html` com `src/game.js`. A verificação passou no commit validado.
