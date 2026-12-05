# Relatório de qualidade: Brasil Manager 26 v10

**Data da auditoria:** 05/12/2026
**Versão auditada:** v11.0.0
**Versão interna do save:** `v = 13`
**Arquivo jogável:** `index.html`

## Resultado executivo

A bateria completa `npm test` da v11.0.0 foi executada no GitHub Actions e terminou com sucesso. Além das regressões existentes, os testes novos concluíram a Copa do Brasil em carreiras de Série A e Série B e validaram a integração com a ação de simular uma temporada inteira. O teste visual de navegador descrito abaixo foi executado na v10; o roteiro foi atualizado para cobrir a Copa do Brasil na v11, mas ainda precisa ser reexecutado em Chromium.

## Cobertura executada

| Área | Resultado |
|---|---:|
| Regressão multi-carreira | 15 temporadas completas, 11.400 partidas |
| Carreiras longas | 20 temporadas em duas carreiras de 10 anos, 15.200 partidas |
| Partidas controladas ao vivo | 100 partidas, 1.414 finalizações, 260 gols, 31 substituições |
| Personalidade de jogador | 1.000.000 avaliações de comportamento |
| Compatibilidade treinador-clube | 1.000.000 avaliações |
| Matriz de clubes | 40 pontos de partida (20 Série A + 20 Série B) |
| Copa do Brasil | 3 execuções: duas copas completas (Série A e B) e uma integração com simulação de temporada; 39 partidas por copa |
| Migração de saves | 9 snapshots históricos, v2 a v9 |
| Motor de cenários | 120 meses; 40 eventos; 11 tipos distintos; determinismo e cooldown verificados |
| Sistema financeiro | 36 meses para 60 clubes; amortização, inadimplência e Transfer Ban verificados |
| Navegador ponta a ponta | 59 verificações aprovadas na v10; roteiro v11 atualizado, execução pendente |

## Detalhes relevantes

- As carreiras longas preservaram 20 clubes na Série A e 20 na Série B, saves válidos, limites de histórico e continuidade de evolução/mercado de treinadores.
- A bateria de partidas ao vivo validou placar, minutos de atletas, finalizações, gols e substituições.
- A matriz de 40 clubes verificou criação de carreira, elenco, IDs de jogadores, personalidades, contratos, treinador, projeto, finanças e calendário.
- A Copa do Brasil usa uma regra interna simplificada: 16 equipes na preliminar, 24 com entrada direta na fase de 32, mata-mata em jogo único e pênaltis em caso de empate. O teste da competição verifica os 40 inscritos, chaveamento completo, campeão, histórico e migração de saves.
- O teste de integração simulou os 760 jogos das duas ligas e concluiu automaticamente os 39 confrontos da Copa do Brasil em uma carreira da Série B.
- Os nove arquivos históricos migraram para o modelo atual com projetos, perfil do treinador, gestor e sistema financeiro inicializados.
- O motor de cenários foi verificado quanto à idempotência mensal, determinismo, cooldown, limite de histórico e limites de atributos.
- O sistema financeiro foi verificado com amortização de empréstimo, 2 meses de inadimplência aplicando Transfer Ban e bloqueio de contratação durante a sanção.
- O E2E da v10 foi realizado no Chromium headless em larguras de 390 px e 1440 px. Não houve overflow horizontal, exceções JavaScript ou erros de console. O roteiro agora também cobre a tela e o sorteio da Copa do Brasil, mas essa nova parte ainda não foi executada em Chromium.
- A simulação da temporada completa no Chromium terminou em aproximadamente 0,4 s neste ambiente de teste. Esse número é referência deste ambiente, não promessa de desempenho em todo celular/computador.
- O teste de regressão levou aproximadamente 25 s; o conjunto de partidas ao vivo, aproximadamente 3 s; as migrações históricas, menos de 1 s, no ambiente auditado.

## Limites e ressalvas

- Nenhum teste prova ausência absoluta de bugs. A aprovação vale para os fluxos, estados, seeds e invariantes cobertos por esta bateria.
- O navegador foi executado em Chromium headless neste ambiente; ainda falta validação manual em aparelhos físicos iOS/Android e navegadores diferentes.
- O teste de 60 temporadas em um único processo ultrapassou o limite de execução do ambiente e não foi contado como aprovado. Em substituição, foram concluídas duas carreiras contínuas de 10 temporadas e a bateria multi-carreira de 15 temporadas.
- O teste automatizado de partidas ao vivo verifica o motor e as transições de estado; a experiência visual e a responsividade precisam continuar recebendo teste manual em dispositivos reais.

## Integridade dos arquivos

`index.html` contém um único bloco JavaScript e ele deve corresponder byte a byte, após remoção de espaços nas extremidades, com `src/game.js`. A validação de integridade está incluída no Quality Gate da v11.

### Medições locais adicionais

- Duas carreiras independentes de 10 temporadas: 15.200 partidas em 15,30 s, pico de memória do processo de aproximadamente 112 MB.
- Regressão de 15 temporadas: 25,15 s, pico de aproximadamente 114 MB.
- 100 partidas ao vivo no motor: 3,11 s, pico de aproximadamente 79 MB.
- Matriz de 40 clubes: 1,54 s, pico de aproximadamente 96 MB.
- Nove migrações históricas: 0,43 s, pico de aproximadamente 70 MB.

Essas medições descrevem este ambiente de execução e servem para comparar versões futuras sob a mesma bateria.
