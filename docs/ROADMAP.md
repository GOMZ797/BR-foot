# BR Foot | Roadmap de evolução

**Status do roadmap:** direção em consolidação. Itens futuros abaixo são propostas, salvo quando identificados como corrigidos/concluídos em commits integrados.

## Fase 0 | Estabilidade e continuidade

- [x] Registrar visão e regras de produto.
- [x] Criar ponto único de continuidade para chats/agentes.
- [x] Corrigir desempate no mata-mata da Libertadores (implementado na branch; depende de Quality Gate e merge).
- [x] Presets táticos casuais com ajuste fino recolhido (implementado na branch; depende de Quality Gate e merge).
- [ ] Quality Gate e PR concluídos.

## Fase 1 | Calendário único (prioridade principal proposta)

**Objetivo:** fazer a temporada acontecer em uma linha do tempo coerente, em vez de simular as ligas e depois resolver torneios inteiros em blocos separados.

- Um calendário central para os compromissos do clube.
- Brasileirão, Copa do Brasil, Libertadores e competições regionais precisam ter datas no mesmo fluxo.
- Uma única ação de avançar/jogar deve lidar com a próxima partida e com os resultados da rodada.
- Descanso, viagens, desgaste, suspensões e lesões dependem da sequência real de partidas.
- Mostrar conflitos de datas e intervalos curtos de recuperação.
- Não simular partidas restantes de forma invisível quando o usuário avança o calendário.
- Testar temporadas completas, clubes A/B, participação/não participação continental e viradas de temporada.

## Fase 2 | Competições brasileiras e continentais

- Rever a distribuição de vagas da Libertadores; o atual top 16 da Série A é simplificação, não regra realista.
- Rever as fases de entrada e critérios da Copa do Brasil.
- Avaliar Série C/D e promoção/rebaixamento entre divisões.
- Avaliar campeonatos estaduais. Os cinco macro-regionais atuais não equivalem aos estaduais.
- **Pendente de decisão:** manter macro-regionais, substituir por estaduais ou combinar estaduais com torneios regionais.
- Definir o tamanho do universo de clubes necessário antes de criar estaduais completos.

## Fase 3 | Realismo da simulação

- Calibrar gols, finalizações, posse, cartões, pênaltis, mando e força relativa usando amostras grandes de temporadas.
- Melhorar escalação da IA, rotação e prioridade de partidas.
- Modelar o impacto de cansaço, clima, lesões e suspensões no calendário.
- Evitar resultados determinísticos ou aleatórios demais.
- Criar testes estatísticos para faixas plausíveis e tendências, além dos testes funcionais.

## Fase 4 | Elenco, mercado e formação

- Escalação e rotação com recomendações simples.
- Funções e perfis táticos que tenham impacto verificável.
- Mercado de transferências com lógica de necessidade por posição, orçamento e espaço no elenco.
- Melhorar empréstimos, renovações, propostas e comportamento de IA.
- Evoluir base para processo contínuo, scouting e desenvolvimento com potencial estimado.
- Preservar a regra de não aposentadoria e não regressão de atributos.

## Fase 5 | Carreira e apresentação

- Hub mais enxuto com próximo compromisso como ação principal.
- Notícias com relevância real para o clube.
- Eventos dinâmicos com escolhas e consequências legíveis.
- Estatísticas por jogador, clube, competição e temporada.
- Mercado de treinadores e histórico da carreira.
- Desafios e objetivos opcionais inspirados na categoria Manager Live, com identidade própria.

## Fase 6 | Arquitetura e manutenção

- Dividir o monólito `src/game.js` em módulos pequenos, preservando a execução local e o build em `index.html`.
- Consolidar contratos de dados e migrações de saves.
- Ampliar testes de navegador mobile/desktop.
- Manter releases e histórico de mudanças.

## Decisões que precisam ser registradas antes de implementação

1. Estrutura final da pirâmide nacional (A/B ou A/B/C/D).
2. Se os regionais atuais serão substituídos por estaduais.
3. Quantidade de clubes e critérios de vagas na Libertadores.
4. Nível de autenticidade dos nomes dos jogadores e elencos.
5. Quais opções avançadas devem ficar disponíveis sem comprometer a simplicidade.

## Regra de priorização

Não começar várias fases ao mesmo tempo. Cada entrega deve resolver um problema de ponta a ponta, atualizar saves e testes, e terminar com um handoff claro em `CONTINUITY.md`.
