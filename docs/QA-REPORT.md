# Relatório de qualidade: Brasil Manager 26 v12

**Data da auditoria:** 05/12/2026  
**Versão:** v12.0.0  
**Versão interna do save:** `v = 14`  
**Commit validado:** `5352cb1083685ba816f205343cefd01740ef826f`  
**Arquivo jogável:** `index.html`

## Resultado executivo

A v12 passou no Quality Gate do GitHub Actions no commit `5352cb1083685ba816f205343cefd01740ef826f`, execução `47516525513`. Os três jobs terminaram com sucesso: suíte funcional/simulações, E2E em Chromium e stress repetido.

A release reúne Brasileirão Série A e B, Copa do Brasil, Libertadores, cinco copas macro-regionais e uma base simples de jovens. Os regionais abrangem os 40 clubes ativos do jogo e totalizam 218 partidas por temporada. O formato é uma simplificação de jogo baseada nas UFs dos clubes, não uma reprodução dos regulamentos oficiais de cada campeonato estadual.

A base oferece uma promessa de 16 a 18 anos por temporada e apenas duas decisões: promover ou dispensar. Um jovem já revelado e ainda sem decisão permanece disponível após a virada do ano.

A regra permanente de carreira foi preservada e testada: ninguém se aposenta e atributos técnicos não caem por idade.

## Resultado do Quality Gate

| Área | Resultado |
|---|---:|
| Suíte funcional `npm test` | Aprovada |
| E2E em Chromium headless | 73/73 verificações aprovadas |
| Exceções JavaScript / erros de console no E2E | 0 / 0 |
| Layout mobile | 390 px, sem overflow horizontal |
| Layout desktop | 1440 px, sem overflow horizontal |
| Integridade fonte/HTML | `index.html` sincronizado com `src/game.js` |
| Save | Exportação/importação v14 aprovada |
| Migração histórica | 9 snapshots, v2 a v9, aprovados |

## Competições e calendário

| Sistema | Cobertura validada |
|---|---|
| Brasileirão Série A | 20 clubes, 380 partidas |
| Brasileirão Série B | 20 clubes, 380 partidas |
| Copa do Brasil | 40 clubes, seis fases, 39 partidas |
| Libertadores | Fluxo de grupos e mata-mata coberto pelo E2E e suíte funcional |
| Copas macro-regionais | 5 competições, 40 clubes sem duplicidade, 213 jogos de grupo + 5 finais = 218 partidas |

O teste regional foi executado em carreiras iniciadas na Série A e na Série B. Em ambas, verificou a alocação única dos 40 clubes, a matriz de confrontos, ausência de partidas duplicadas, classificação, final, campeão, disputa de pênaltis quando necessária, salvamento e idempotência da simulação.

A simulação completa de temporada integra as competições regionais e a Copa do Brasil. O teste integrado concluiu 760 jogos das Séries A/B, 218 partidas regionais e 39 jogos da Copa do Brasil na mesma carreira. A virada de temporada gera novos calendários regionais de acordo com a divisão atual dos clubes após promoção e rebaixamento.

## Base de jovens

- Uma oportunidade por temporada.
- Jogador revelado entre 16 e 18 anos.
- Uma única revelação permitida por temporada.
- Ações disponíveis: **promover** ou **dispensar**.
- Promoção adiciona o jovem ao elenco e registra contrato e histórico.
- Dispensa registra a decisão no histórico.
- Jovem pendente é preservado se a temporada virar antes da decisão.
- Save v13 migra para v14 sem apagar a carreira e inicializa os novos sistemas.

## Longevidade dos jogadores

O teste dedicado avançou um jogador de 39 para 40 anos no elenco e um agente livre de 42 para 43 anos. Ambos continuaram ativos e mantiveram exatamente os valores de `ovr`, `fin`, `pas`, `def`, `fis`, `vel` e `tec`.

O teste foi repetido nas três execuções de carreira longa da etapa de stress. Não há remoção automática por idade nem queda de overall por envelhecimento.

## Simulações e stress

| Teste | Resultado |
|---|---:|
| Carreira de 10 anos na suíte funcional | 2 carreiras (Série A e B), 20 temporadas, 15.200 partidas |
| Stress repetido de carreira longa | 3 execuções, 60 temporadas somadas, 45.600 partidas |
| Copas do Brasil extras no stress | 2 execuções, 78 partidas |
| Stress adicional regional/base | 2 execuções repetidas do teste regional, incluindo promoção, dispensa, promessa pendente, migração e temporada integrada |
| Regressão | 15 temporadas, 11.400 partidas |
| Ciclos de comportamento | 1.000.000 |
| Avaliações de compatibilidade treinador/clube | 1.000.000 |
| Cenários | 120 meses, 40 eventos, 11 tipos; determinismo e idempotência aprovados |
| Finanças | 36 meses para 60 clubes; empréstimos, amortização, inadimplência e Transfer Ban |
| Partidas ao vivo | 100 partidas de usuário na suíte, com estatísticas, minutos e substituições |

## E2E de navegador

As 73 verificações percorreram criação de carreira, telas centrais, Série A/B, Copa do Brasil, Libertadores, regionais, base, mercado, finanças, táticas, save/load, partida ao vivo, substituição, intervalo, segundo tempo, fim de temporada e transição para a temporada seguinte.

O E2E confirmou 218 partidas regionais concluídas e os cinco campeões definidos. Na base, confirmou revelação única, idade válida e promoção ao elenco. Também conferiu a exportação/importação do save v14, rejeição de JSON inválido sem perda do estado, layout mobile/desktop e ausência de erros de runtime.

## Limites conhecidos

- O E2E usa Chrome headless em Linux. Ainda falta validação manual em aparelhos físicos iOS/Android e em outros navegadores.
- Os cinco torneios são copas macro-regionais simplificadas. Não substituem os formatos oficiais de Paulistão, Carioca, Mineiro, Gaúcho e outros estaduais.
- Os testes cobrem fluxos e invariantes definidos; não provam ausência absoluta de bugs.
- O stress não prova desempenho em todos os aparelhos. Tempos de execução do GitHub Actions refletem o runner de CI.

## Integridade dos arquivos

O Quality Gate executa verificação de sintaxe e compara o JavaScript embutido em `index.html` com `src/game.js`. A comparação passou no commit indicado acima.
