# BR Foot — Roadmap

## Direção aprovada
- [x] Carreira brasileira com sistemas esportivos conectados.
- [x] EA SPORTS FC 26 como referência principal de experiência de carreira, menus e painéis.
- [x] Interface casual: profundidade por trás, decisões simples na superfície.
- [x] Preservar não aposentadoria e não regressão técnica por idade.
- [x] Documentação central no GitHub para continuidade entre conversas.

## Fase 0 — Continuidade e diagnóstico
Status: Concluído no main em 05/12/2026.
- [x] Criar ponto de entrada para qualquer chat.
- [x] Registrar estado conhecido, regras, decisões e limites de IP.
- [x] Registrar roadmap e passagem de bastão.
- [x] Atualizar README com links para contexto, roadmap e handoff.
- [x] Criar docs/UX_REFERENCE.md com pesquisa oficial do FC 26 e mapeamento inicial.
- [x] Quality Gate de PR #7 e #9 aprovado nos três jobs; Quality Gate pós-merge do main também passou.

## Fase 1 — Auditoria da experiência de carreira (UX)
Status: Em desenvolvimento. Auditoria e navegação agrupada implementadas; acabamento visual e auditoria completa dos controles ainda pendentes.
Objetivo: reorganizar a experiência em torno de um hub de carreira inspirado no modo Carreira do EA FC 26, sem copiar sua interface.

Proposta de cinco áreas principais:
1. Início: Central, tarefas, notícias, próximo jogo e objetivos.
2. Elenco: escalação, banco, táticas, treino simples, comissão e base.
3. Competições: tabela, calendário, resultados e copas.
4. Mercado: alvos, propostas, livres, contratos e histórico.
5. Clube: diretoria, objetivos, finanças resumidas, histórico e save.

A organização em cinco áreas foi integrada no PR #7. A aplicação do sistema visual e a auditoria por tela seguem no PR #10. Mapeamento de sistemas e critérios ficam em docs/UX_REFERENCE.md.

Regras:
- Não criar tela separada para cada variável interna.
- Usar cartões e ações contextuais.
- Mostrar detalhes progressivamente.
- Não exigir configurar sistemas para continuar a carreira.
- Toda ação tem consequência clara e feedback imediato.

Critérios de aceite:
- [x] Mapear rotas de tela no dispatcher.
- [x] Identificar navegação inferior atual e áreas existentes.
- [x] Comparar fluxo com padrões gerais documentados oficialmente pela EA.
- [x] Propor arquitetura de navegação agrupada.
- [ ] Revisar inventário completo de ações e dependências.
- [x] Implementar navegação agrupada preservando rotas internas (PR #7 integrado em 05/12/2026).
- [ ] Validar o novo sistema visual em 390px e 1440px.
- [x] E2E cobrindo navegação principal, telas agrupadas e rotas internas; [ ] ampliar cobertura visual e auditoria por tela.
- [x] Quality Gate do PR #7 aprovado: funcional, stress e Chromium E2E. [ ] Revalidar no próximo ciclo e ampliar auditoria.

## Fase 2 — Calendário e integração das competições
Status: Proposto; prioridade técnica recomendada.
Definir datas/rodadas, conflitos, descanso, viagens, recuperação, adiamentos, congestionamento, virada da temporada, classificação e histórico.
Aceite: regras aprovadas; testes de conflitos/jogos duplicados, descanso/fadiga, virada anual e temporadas completas em múltiplas seeds.

## Fase 3 — Pirâmide nacional
Status: Proposto; formato pendente.
Avaliar Série C/D, número de clubes, promoção/rebaixamento e vagas em copas. Não implementar antes de definir formato e impacto no calendário.

## Fase 4 — Competições
Status: Proposto; decisões pendentes.
Avaliar estaduais reais ou recorte inicial; substituir macro-regionais apenas após decisão; rever Copa do Brasil e qualificação/formato da Libertadores; preservar saves.

## Fase 5 — Base e desenvolvimento
Status: Proposto.
Evoluir o fluxo anual para observação, potencial estimado, desenvolvimento por idade/minutos/treinador/estrutura e decisões simples: manter, emprestar, promover ou dispensar. Categorias só se agregarem sem microgerenciamento.

## Fase 6 — Realismo e balanceamento
Status: Proposto.
Medir resultados/gols, zebras, campanhas improváveis, evolução/valor, finanças, transferências, acessos/rebaixamentos, fadiga, moral e lesões em muitas temporadas. Definir métricas antes de ajustar o motor.

## Fase 7 — Modularização
Status: Proposto.
Separar gradualmente estado/persistência, jogadores/elencos, partidas, calendário/competições, mercado/finanças e interface. Sem reescrita total; testes de caracterização e index.html sempre sincronizado.

## Ordem recomendada
1. Continuidade e leitura do estado atual.
2. Agrupamento casual em cinco áreas implementado.
3. Aplicar sistema visual original e auditar os fluxos por tela.
4. Especificar calendário unificado.
5. Implementar calendário com testes.
6. Expandir pirâmide e competições.
7. Evoluir base e balanceamento.
8. Modularizar continuamente.
A ordem pode mudar conforme auditoria revele bloqueios.

## Atualização do ciclo de 05/12/2026

- PR #7 integrado: navegação em cinco áreas, tela Competições, tela Clube e Central mais enxuta.
- Quality Gate do PR #7 aprovado no commit `bfd028a1a7ba46548e458a2fccd4baeda267a45a`: funcional/simulação, stress repetido e E2E Chromium.
- Em desenvolvimento no PR #9: desempate correto e persistido na Libertadores, exibição do placar de pênaltis, presets táticos casuais com ajuste manual recolhido e testes específicos.
- Próxima etapa depois do PR #9: aplicar o sistema visual BR Foot em todas as telas e fazer auditoria de controles/automação sem alterar o motor esportivo em bloco.


## Atualização da rodada visual (05/12/2026)

- PR #7 e PR #9 integrados ao main; navegação, Libertadores e presets táticos passaram Quality Gate completo.
- PR #10 aplica a primeira camada visual BR Foot: tokens, blocos, navegação lateral no desktop, navegação inferior no mobile e layout em colunas em telas adequadas.
- A nova camada visual não muda a lógica de partidas nem o schema do save.
- Próximo bloco após esta fase: auditoria visual/funcional por tela e automações do elenco, mercado e Central.


## Atualização da rodada visual (05/12/2026)

- PR #7 e PR #9 integrados ao main; navegação, Libertadores e presets táticos passaram Quality Gate completo.
- PR #10 aplica a primeira camada visual BR Foot: tokens, blocos, navegação lateral no desktop, navegação inferior no mobile e layout em colunas em telas adequadas.
- A nova camada visual não muda a lógica de partidas nem o schema do save.
- Próximo bloco após esta fase: auditoria visual/funcional por tela e automações do elenco, mercado e Central.


## Atualização de QA — PR #12
- Adicionada bateria específica de 1 milhão de decisões de escalação por execução.
- CI repetirá essa bateria duas vezes por ciclo, com sementes distintas e cobertura de todos os clubes e cenários de dados íntegros/incompletos/inconsistentes.
- O stress do recurso de escalação é separado da simulação de temporadas completas para que falhas sejam localizáveis.


## Stress estatístico do motor de partidas
- Acrescentada bateria de 100.000 partidas completas por semente.
- CI executará duas sementes (200.000 partidas), variando clubes A/B, formações, condição, moral, forma e lesões.
- O teste monitora faixas de sanidade para gols, finalizações, posse e distribuição de vitórias/empates, além de bloquear valores inválidos.


## Status do PR #12 — 05/12/2026
- Em andamento: escalação sugerida e persistente, com fallback de lesionados.
- Stress direto do código: 2 milhões de decisões de escalação em duas sementes, cobrindo 60 clubes e cinco formações.
- Stress direto do motor: 200 mil partidas completas em duas sementes, cobrindo 40 clubes A/B, cinco formações e estados variáveis de jogador.
- Testes manuais de stress passaram; Quality Gate oficial precisa rodar no head 2a974409 antes do merge.
- Próxima ação: obter execução oficial do Quality Gate no head atual e confirmar os três jobs verdes. Não usar o run antigo como aprovação.
