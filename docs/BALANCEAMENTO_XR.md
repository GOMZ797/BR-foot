# BR Foot | Equilíbrio da carreira • 20/12/2026

## Como repetir

Use Node 22+ na raiz. O código-base é aa90458 e a revisão avaliada é 77da1cc. Para reproduzir o antes, use o mesmo tests/league-profile.js em um checkout separado da base.

- npm test inclui tests/career-flow.js. Confere 12 rotas e a proteção da partida para cada clube. Usa 15 temporadas sem demissão em uma carreira separada e verifica os dois campeonatos nacionais a cada ano, títulos das copas, validade dos saves e virada de ano.
- node tests/league-profile.js 20 0 usa 20 calendários completos de Série A para calibração isolada. A cada jogo a semente depende da rodada e do índice no calendário. Intervalo fixo semanal, sem transferências, copas ou diretoria. Não representa 20 carreiras.
- node tests/league-profile.js 50 500 repete com sementes independentes. node tests/league-profile.js 50 2000 faz outra validação.
- node tests/modes.js compara 3.800 confrontos por modo, com elencos restaurados a cada jogo. A sequência aleatória diverge entre os motores. Não mede intervenção humana nem progressão financeira.
- node tests/trend.js mostra ano, gols por jogo, pontos dos extremos, menor e maior média dos 11 melhores OVR e clubes com caixa negativo em uma carreira sem demissão. Não é uma estimativa da probabilidade de falência.

## Referência e escolha

[Série A 2024](https://www.soccerstats.com/en-gb/leagues/brazil/serie-a/brazil/season/2024/matchlist) e [2025](https://www.soccerstats.com/blog/leagues/brazil/serie-a/brazil/season/2025/table/daterange) no SoccerSTATS. Total de 760 jogos, 1.888 gols, 371 vitórias locais, 200 empates e 189 vitórias visitantes. Referência para o agregado da Série A, sem impor placares ou taxas às partidas individuais. Os parâmetros compartilhados também afetam copas e Série B. Não há calibração independente por torneio.

| Ataque local | Conversão base | Expoente de força na conversão | Gols/jogo | Vitórias locais | Empates |
|---|---|---|---|---|---|
| 1,08 | 0,30 | 1,25 | 2,688 | 3521 | 1767 |
| 1,11 | 0,265 | 1,25 | 2,485 | 3588 | 1895 |
| 1,12 | 0,27 | 1 | 2,487 | 3630 | 1901 |
| 1,13 | 0,27 | 0,85 | 2,467 | 3657 | 1917 |
| 1,12 | 0,265 | 1,15 | 2,489 | 3645 | 1891 |
| 1,14 | 0,26 | 1 | 2,465 | 3753 | 1891 |
| **1,13** | **0,265** | **1** | **2,477** | **3682** | **1898** |

7.600 jogos por linha antes da correção dos mandos. A escolha aproxima a média e a proporção de vitórias locais sem duplicar tanto o efeito da força na criação e na finalização. Empates ainda abaixo da referência. No calendário novo, os 20 clubes têm 9 ou 10 mandos por turno e no máximo duas partidas consecutivas na mesma condição. Isso se aplica às rodadas de liga, sem contar partidas intercaladas de copas. Calendários existentes são preservados.

| Sementes | Jogos | Gols | Casa | Empates | Fora | 0 × 0 | 5+ gols |
|---|---:|---:|---:|---:|---:|---:|---:|
| Base 501–550 | 19000 | 50461 | 8615 | 4733 | 5652 | 1380 | 2495 |
| Só motor 501–550 | 19000 | 46914 | 9270 | 4781 | 4949 | 1655 | 1976 |
| Motor e mandos 501–550 | 19000 | 47014 | 9300 | 4787 | 4913 | 1676 | 2052 |
| Motor e mandos 2001–2050 | 19000 | 46279 | 9165 | 4905 | 4930 | 1734 | 1913 |

Modos isolados com os mesmos pares de elencos deram 9.349 gols em simulação rápida e 8.933 ao vivo. Investigar o efeito de clima, teto dos atributos e decisões antes de aproximar mais os modos. Não compensar com gols artificiais.

## Navegação

[Controle e saída](https://www.nngroup.com/articles/user-control-and-freedom/), [tamanho dos alvos](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) e [foco sob barra fixa](https://www.w3.org/WAI/WCAG22/Techniques/failures/F110). O alvo de 48 px para a formação é próprio do jogo. A aprovação em WebKit emulado não certifica o aparelho físico nem a acessibilidade completa.

## Paridade ao vivo após a integração

Base b2a3e8a. A comparação usa os mesmos pares iniciais, com mando alternado do usuário e sem comandos do jogador. A partida rápida e a ao vivo consomem aleatoriedade diferente. Os resultados descrevem estas amostras, sem garantia de placares iguais ou de significância estatística.

| Experimento | Jogos por modo | Gols rápidos | Gols ao vivo |
|---|---:|---:|---:|
| Base | 3800 | 9349 | 8933 |
| Sem corte superior da força | 3800 | 9349 | 9098 |
| Sem penalidade de chuva | 3800 | 9349 | 9051 |
| Sem trocas regulares da IA | 3800 | 9349 | 8929 |
| Sem reação da IA aos 55, 70 e 80 | 3800 | 9349 | 8873 |
| Validação base | 11400 | 28091 | 27291 |
| Validação sem penalidade da chuva | 11400 | 28091 | 27685 |
| Validação com força efetiva | 11400 | 28091 | 27816 |

O teste final encontrou 2304 ataques mandantes acima de 99 no pontapé inicial. A alteração mantém chuva, substituições e resposta tática. Rode node tests/modes.js e node tests/modes.js 30 100. Não some as repetições como se fossem partidas independentes. Em 100 jogos ao vivo houve 50 trocas no teste específico. O ganho médio do treinador adaptável no ensaio pareado foi de 0,11 ponto por partida.
