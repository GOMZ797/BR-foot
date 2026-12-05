# BR Foot — Roadmap

## Direção aprovada
- [x] Carreira brasileira com sistemas esportivos conectados.
- [x] EA SPORTS FC 26 como referência principal de experiência de carreira, menus e painéis.
- [x] Interface casual: profundidade por trás, decisões simples na superfície.
- [x] Preservar não aposentadoria e não regressão técnica por idade.
- [x] Documentação central no GitHub para continuidade entre conversas.

## Fase 0 — Continuidade e diagnóstico
Status: Em desenvolvimento.
- [x] Criar ponto de entrada para qualquer chat.
- [x] Registrar estado conhecido, regras, decisões e limites de IP.
- [x] Registrar roadmap e passagem de bastão.
- [ ] Adicionar instrução curta no README.
- [ ] Confirmar estado atual de main, PRs e Quality Gate.

## Fase 1 — Auditoria da experiência de carreira (UX)
Status: Proposto; direção geral aprovada, detalhes pendentes.
Objetivo: reorganizar a experiência em torno de um hub de carreira inspirado no modo Carreira do EA FC 26, sem copiar sua interface.

Painéis conceituais:
1. Central: resumo do clube, próximo jogo, notícias/eventos, objetivos prioritários e atalhos.
2. Elenco: titulares, reservas, condição física, moral e gestão rápida.
3. Táticas: formação, estilo e escalação com presets claros; ajustes avançados opcionais.
4. Calendário: próximos jogos, resultados e visão mensal.
5. Competições: classificação, chaveamento, fase e objetivos.
6. Transferências: alvos, propostas, contratos e necessidades do elenco.
7. Base: jovens, observação e evolução, com decisões simples.
8. Clube: diretoria, finanças e infraestrutura em resumo.

Regras:
- Não criar tela separada para cada variável interna.
- Usar cartões e ações contextuais.
- Mostrar detalhes progressivamente.
- Não exigir configurar sistemas para continuar a carreira.
- Toda ação tem consequência clara e feedback imediato.

Critérios de aceite:
- [ ] Mapear telas e navegação atuais.
- [ ] Comparar fluxo atual com padrões gerais de carreira esportiva do EA FC 26.
- [ ] Propor arquitetura de navegação antes de redesenhar.
- [ ] Validar responsividade em 390px e desktop.
- [ ] E2E cobrindo navegação e ações principais.
- [ ] Sem regressão de save/load ou partida.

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
2. Auditoria UX e navegação casual.
3. Especificar calendário unificado.
4. Implementar calendário com testes.
5. Expandir pirâmide e competições.
6. Evoluir base e balanceamento.
7. Modularizar continuamente.
A ordem pode mudar conforme auditoria revele bloqueios.