# BR Foot | Roadmap de evolução

**Regra:** itens futuros são propostas até serem implementados e validados. Decisões de formato estrutural devem ser registradas antes de alterar os dados da carreira.

## Fase 0 | Estabilidade e continuidade

- [x] Registrar visão e princípios de produto.
- [x] Criar ponto único de continuidade para chats/agentes.
- [x] Criar arquitetura de UX com navegação em blocos, hierarquia e direção visual.
- [~] Correção de pênaltis no mata-mata da Libertadores (PR #5; conferir status atual).
- [~] Presets táticos casuais com ajuste fino recolhido (PR #5; conferir status atual).
- [ ] Confirmar merge e Quality Gate pós-merge.

## Fase 1 | Experiência e navegação

**Objetivo:** transformar as telas atuais numa carreira organizada por áreas, com profundidade sem excesso de opções.

- Navegação principal em cinco seções: Central, Plantel, Competições, Mercado e Clube.
- Páginas internas contextuais; no máximo dois níveis permanentes de menu.
- Renovar Central para priorizar próximo jogo, até três pendências acionáveis, forma/objetivo, agenda e notícias relevantes.
- Tirar comissão técnica e dados financeiros detalhados do topo da Central e levá-los às páginas próprias.
- Sistema visual original BR Foot: grafite, roxo profundo, verde-lima próprio e cartões em blocos.
- Padrões reutilizáveis para títulos, alertas, cartões, listas e painéis.
- Revisar todos os botões, filtros, abas, estados vazios e ações de retorno.
- Validar celular 390 px e desktop 1440 px.

## Fase 2 | Calendário único

**Objetivo:** fazer a temporada acontecer numa cronologia coerente, em vez de simular torneios isoladamente.

- Brasileirão, Copa do Brasil, Libertadores e regionais no mesmo calendário.
- Uma ação principal de avançar/jogar lida com o próximo compromisso e os resultados da rodada.
- Descanso, deslocamentos, fadiga, suspensões e lesões consideram a sequência de datas.
- Mostrar conflitos e intervalos curtos de recuperação.
- Não simular jogos restantes de forma invisível.
- Testar temporadas completas, clubes A/B, participação continental e virada de temporada.

## Fase 3 | Competições brasileiras e continentais

- Rever distribuição de vagas da Libertadores.
- Rever entrada, fases e critérios da Copa do Brasil.
- Avaliar Séries C/D e promoção/rebaixamento.
- Decidir se os macro-regionais permanecem, se serão substituídos por estaduais ou se haverá uma combinação.
- Definir universo de clubes antes de implementar estaduais.
- **Pendente de decisão:** pirâmide, estaduais e critérios finais de classificação.

## Fase 4 | Realismo do motor

- Calibrar gols, finalizações, posse, cartões, pênaltis, mando, força e forma por amostras grandes.
- Melhorar escalação e rotação da IA, considerando condição e importância da partida.
- Modelar cansaço, viagens, lesões e suspensões em relação ao calendário.
- Evitar resultados excessivamente determinísticos ou aleatórios.
- Testar múltiplas temporadas com faixas estatísticas e tendências plausíveis.

## Fase 5 | Elenco e construção de carreira

- Escalação automática sugerida com prévia e possibilidade de desfazer.
- Alertas de desgaste e sugestões de rotação.
- Mercado com necessidades por posição, limites financeiros, propostas, contratos e empréstimos.
- Formação contínua de jovens, observação e desenvolvimento individual.
- Eventos com escolhas, efeitos claros e registro histórico.
- Avaliar mercado de treinadores, cenários opcionais e desafios da carreira.
- Preservar a regra de não aposentadoria e não regressão técnica.

## Fase 6 | Dados, manutenção e acabamento

- Estatísticas por jogador, clube, competição e temporada.
- Histórico e notícias que expliquem campanhas e rivalidades.
- Modularizar `src/game.js` em blocos pequenos preservando execução local e `index.html`.
- Consolidar contratos de dados e migrações de saves.
- Ampliar testes de navegador, acessibilidade e responsividade.

## Decisões pendentes antes de implementação estrutural

1. Pirâmide nacional: Séries A/B ou A/B/C/D.
2. Destino dos cinco macro-regionais: manter, substituir por estaduais ou combinar.
3. Vagas e quantidade de clubes da Libertadores.
4. Nível de autenticidade de nomes e plantéis.
5. Quais automações podem aplicar mudanças diretamente e quais exigem confirmação.

## Regra de priorização

Uma fase principal por vez. Não construir calendário, novas divisões e estaduais em paralelo. Cada entrega precisa funcionar de ponta a ponta, preservar saves, incluir testes e atualizar a continuidade.
