# Relatório de qualidade: Brasil Manager 26 v10

**Data da auditoria:** 04/12/2026
**Versão auditada:** v10
**Versão interna do save:** `v = 12`
**Arquivo jogável:** `index.html`

## Resultado executivo

Os testes automatizados executados nesta auditoria passaram. Não foi necessário alterar o código funcional da v10: os dois alertas iniciais no teste de navegador eram expectativas incorretas do próprio roteiro (campo de versão `v`, não `version`, e rótulos estilizados em caixa alta). O roteiro foi corrigido e repetido em contexto Chromium limpo.

## Cobertura executada

| Área | Resultado |
|---|---:|
| Regressão multi-carreira | 15 temporadas completas, 11.400 partidas |
| Carreiras longas | 20 temporadas em duas carreiras de 10 anos, 15.200 partidas |
| Partidas controladas ao vivo | 100 partidas, 1.414 finalizações, 260 gols, 31 substituições |
| Personalidade de jogador | 1.000.000 avaliações de comportamento |
| Compatibilidade treinador-clube | 1.000.000 avaliações |
| Matriz de clubes | 40 pontos de partida (20 Série A + 20 Série B) |
| Migração de saves | 9 snapshots históricos, v2 a v9 |
| Motor de cenários | 120 meses; 40 eventos; 11 tipos distintos; determinismo e cooldown verificados |
| Sistema financeiro | 36 meses para 60 clubes; amortização, inadimplência e Transfer Ban verificados |
| Navegador ponta a ponta | 59 verificações aprovadas, 0 falhas |

## Detalhes relevantes

- As carreiras longas preservaram 20 clubes na Série A e 20 na Série B, saves válidos, limites de histórico e continuidade de evolução/mercado de treinadores.
- A bateria de partidas ao vivo validou placar, minutos de atletas, finalizações, gols e substituições.
- A matriz de 40 clubes verificou criação de carreira, elenco, IDs de jogadores, personalidades, contratos, treinador, projeto, finanças e calendário.
- Os nove arquivos históricos migraram para o modelo atual com projetos, perfil do treinador, gestor e sistema financeiro inicializados.
- O motor de cenários foi verificado quanto à idempotência mensal, determinismo, cooldown, limite de histórico e limites de atributos.
- O sistema financeiro foi verificado com amortização de empréstimo, 2 meses de inadimplência aplicando Transfer Ban e bloqueio de contratação durante a sanção.
- O E2E foi realizado no Chromium headless em larguras de 390 px e 1440 px. Não houve overflow horizontal, exceções JavaScript ou erros de console.
- A simulação da temporada completa no Chromium terminou em aproximadamente 0,4 s neste ambiente de teste. Esse número é referência deste ambiente, não promessa de desempenho em todo celular/computador.
- O teste de regressão levou aproximadamente 25 s; o conjunto de partidas ao vivo, aproximadamente 3 s; as migrações históricas, menos de 1 s, no ambiente auditado.

## Limites e ressalvas

- Nenhum teste prova ausência absoluta de bugs. A aprovação vale para os fluxos, estados, seeds e invariantes cobertos por esta bateria.
- O navegador foi executado em Chromium headless neste ambiente; ainda falta validação manual em aparelhos físicos iOS/Android e navegadores diferentes.
- O teste de 60 temporadas em um único processo ultrapassou o limite de execução do ambiente e não foi contado como aprovado. Em substituição, foram concluídas duas carreiras contínuas de 10 temporadas e a bateria multi-carreira de 15 temporadas.
- O teste automatizado de partidas ao vivo verifica o motor e as transições de estado; a experiência visual e a responsividade precisam continuar recebendo teste manual em dispositivos reais.

## Integridade dos arquivos

`index.html` contém um único bloco JavaScript e ele foi comparado byte a byte, após remoção de espaços nas extremidades, com `src/game.js`. O espelho atual corresponde ao código testado.

### Medições locais adicionais

- Duas carreiras independentes de 10 temporadas: 15.200 partidas em 15,30 s, pico de memória do processo de aproximadamente 112 MB.
- Regressão de 15 temporadas: 25,15 s, pico de aproximadamente 114 MB.
- 100 partidas ao vivo no motor: 3,11 s, pico de aproximadamente 79 MB.
- Matriz de 40 clubes: 1,54 s, pico de aproximadamente 96 MB.
- Nove migrações históricas: 0,43 s, pico de aproximadamente 70 MB.

Essas medições descrevem este ambiente de execução e servem para comparar versões futuras sob a mesma bateria.
