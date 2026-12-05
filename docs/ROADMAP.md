# BR Foot — Roadmap

## Direção aprovada
- [x] Carreira brasileira com sistemas esportivos conectados.
- [x] EA SPORTS FC 26 como referência principal de experiência de carreira, menus e painéis.
- [x] Interface casual: profundidade por trás, decisões simples na superfície.
- [x] Preservar não aposentadoria e não regressão técnica por idade.
- [x] Documentação central no GitHub para continuidade entre conversas.

## Fase 0 — Continuidade e diagnóstico
Status: **Concluída**.
- [x] Criar ponto de entrada para qualquer chat.
- [x] Registrar estado conhecido, regras, decisões e limites de IP.
- [x] Registrar roadmap e passagem de bastão.
- [x] Atualizar README com links para contexto, roadmap e handoff.
- [x] Criar docs/UX_REFERENCE.md com pesquisa oficial do FC 26 e mapeamento inicial.
- [x] Integrar PR #6 após Quality Gate completo.

## Fase 1 — Experiência de carreira casual (UX)
Status: **Em desenvolvimento; PR #7 aberto**.
Objetivo: organizar a experiência em cinco áreas claras, com Central orientada a tarefas, inspirada nos padrões gerais do modo Carreira do EA FC 26.

Áreas:
1. Início: Central, tarefas, notícias, próximo jogo e objetivos.
2. Elenco: escalação, banco, táticas, comissão e base.
3. Competições: tabela, calendário, resultados e copas.
4. Mercado: alvos, propostas, jogadores livres, contratos e histórico.
5. Clube: diretoria, objetivos, finanças, histórico e save.

Implementação em PR #7:
- [x] Mapear rotas atuais.
- [x] Criar proposta de cinco áreas e documentar referência.
- [x] Alterar navegação inferior para cinco áreas.
- [x] Criar telas agregadoras Competições e Clube.
- [x] Simplificar Central e priorizar pendências.
- [x] Manter rotas internas antigas e mover detalhes de gestão para Clube.
- [x] Atualizar testes de regressão e E2E.
- [ ] Quality Gate completo verde na versão mais recente.
- [ ] Integrar PR #7.
- [ ] Atualizar handoff com SHA de merge.

Critérios permanentes:
- Não criar tela separada para cada variável interna.
- Usar cartões e ações contextuais.
- Mostrar detalhes progressivamente.
- Não exigir configurar sistemas para continuar a carreira.
- Toda ação tem consequência clara e feedback imediato.

## Fase 2 — Calendário e integração das competições
Status: Proposto; próxima prioridade técnica recomendada.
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
1. Concluir PR #7 e validar a experiência casual.
2. Especificar calendário unificado.
3. Implementar calendário com testes.
4. Expandir pirâmide e competições.
5. Evoluir base e balanceamento.
6. Modularizar continuamente.
A ordem pode mudar conforme auditoria revele bloqueios.