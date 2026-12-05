# Referência de UX — BR Foot e EA SPORTS FC 26

Este documento traduz padrões públicos do modo Carreira do EA SPORTS FC 26 em uma proposta própria para BR Foot. Não é uma especificação final de telas nem autorização para copiar elementos protegidos.

## 1. O que aproveitar da referência

Com base nas notas oficiais da EA para FC 26 e no guia oficial de Carreira:

- **Central com tarefas prioritárias:** a aba Central apresenta uma lista de tarefas em ordem de prioridade, orientando o jogador sem obrigá-lo a seguir uma única rota.
- **Entrada gradual:** o fluxo inicial foi ajustado para não despejar todas as tarefas e mensagens no jogador logo no primeiro dia.
- **Elenco e tática:** gestão do time, presets táticos e gestão de treinadores são organizados sob a área de elenco.
- **Treinadores com função clara:** treinadores podem acelerar o desenvolvimento de jogadores em departamentos específicos.
- **Mercado e finanças:** transferências, orçamento e movimentações do mercado fazem parte da gestão da carreira.
- **Base:** observação, descoberta e desenvolvimento de jovens integram a progressão do clube.
- **Eventos inesperados:** situações de curto e longo prazo criam decisões contextuais para o treinador.
- **Mercado de treinadores:** mudanças de comando alteram a dinâmica tática dos clubes.
- **Simulação mais profunda:** o jogo permite escolher ligas adicionais para simular, aumentando a conexão entre o mundo da carreira.

## 2. Tradução para uma interface casual

Não devemos reproduzir cada tela do EA FC como uma tela independente. A referência serve para a lógica de organização, não para inflar a quantidade de menus.

### Navegação principal implementada

| Área principal | O que reúne | Ações frequentes |
|---|---|---|
| Início | Central, tarefas, notícias, próximo jogo, objetivos | Jogar, avançar, resolver pendência |
| Elenco | Escalação, banco, táticas, planos simples, comissão técnica e base | Escalar, trocar formação, ver condição |
| Competições | Tabela, calendário, resultados, Copa do Brasil, regionais e Libertadores | Ver classificação, próximo jogo, chaveamento |
| Mercado | Alvos, propostas recebidas, jogadores livres, contratos, histórico | Ofertar, aceitar/recusar, renovar |
| Clube | Diretoria, objetivos, finanças resumidas, histórico da carreira e save | Ver metas, orçamento, salvar/exportar |

**Status:** navegação em cinco áreas e primeira camada do sistema visual integradas ao main pelos PRs #7 e #10. Revisão visual e auditoria funcional detalhada por tela continuam pendentes.

### Princípios de interação
- Mostrar no máximo 3 a 5 tarefas prioritárias na Central; o restante fica em uma lista secundária.
- O próximo jogo deve ser o elemento de maior destaque quando houver partida pendente.
- Ações principais em botões diretos e textos curtos.
- Usar presets de tática (ex.: Equilibrado, Pressão, Contra-ataque) e permitir ajuste avançado opcional.
- Elenco deve permitir ações comuns sem abrir sucessivas telas.
- Mostrar condição física, moral e disponibilidade com indicadores simples.
- Mercado começa com alvos e propostas; busca avançada e histórico ficam em detalhes.
- Finanças na área Clube mostram caixa, folha, receitas/despesas e alertas. Detalhamento contábil fica recolhido.
- Eventos devem apresentar contexto, impacto provável e 2 ou 3 escolhas, não um formulário.
- Base deve ter decisões compreensíveis: observar, manter, emprestar, promover ou dispensar.
- Não exigir que o jogador ajuste cada sistema para avançar a temporada.

## 3. Auditoria da interface atual

Rotas de tela identificadas no dispatcher de renderização:
- hub, squad, tactics, table, fixtures, match, finance, news, save, live, transfers, copa, regionais, academy, libertadores, board e fired.

Navegação inferior atual:
- Início, Elenco, Mercado, Tabela, Jogos e Save.

Observações:
- O hub já possui cartão do próximo compromisso, posição/pontos/moral e atalhos de ação.
- Existem telas específicas para finanças, diretoria, notícias, base, Libertadores, Copa do Brasil e regionais.
- A navegação em cinco áreas foi implementada no PR #7, agrupando páginas internas sem apagar suas rotas.
- Há comandos de prompt/alert em fluxos de contrato e mercado; precisam ser avaliados para reduzir fricção em mobile.
- Salvar/exportar fica dentro de Clube, uma ação menos frequente que as áreas esportivas.

## 4. O que não copiar literalmente

- Não replicar telas, layout, textos, ícones, fontes, artes, escudos, animações ou código do EA FC.
- Não implementar toda mecânica só porque existe no jogo de referência. Adaptar à escala de BR Foot.
- Não tornar scouting, staff, treino ou finanças obrigatórios em cada sessão.
- Não sacrificar velocidade de jogo em troca de microgerenciamento.

## 5. Sequência de trabalho

1. Fazer inventário de cada rota atual, suas ações e dependências.
2. Desenhar um mapa de navegação de cinco áreas e definir onde cada rota atual será agrupada.
3. Preservar os destinos antigos internamente durante a migração, se necessário, para não quebrar testes e saves.
4. Implementar primeiro agrupamento de navegação e central de tarefas, sem alterar motor de simulação.
5. Validar mobile e desktop com E2E.
6. Só depois mexer em mecânicas de treino, olheiros, staff ou eventos.

## 6. Fontes oficiais consultadas

- EA SPORTS FC 26 — Career Mode Deep Dive (Pitch Notes): https://www.ea.com/pt-br/games/ea-sports-fc/fc-26/news/pitch-notes-fc26-career-mode-deep-dive
- EA Help — Career Mode guide: https://help.ea.com/en/articles/ea-sports-fc/career-mode/
- EA SPORTS FC 26 — Career features: https://careers.ea.com/games/ea-sports-fc/fc-26/features/fc-26-career-mode


## 7. Sistema visual BR Foot

**Direção aprovada:** interface de futebol contemporânea, escura, limpa, com blocos visuais fortes e hierarquia clara. Usar uma paleta própria, sem reproduzir logotipos, escudos, mascotes ou componentes proprietários de outras ligas/jogos.

### Paleta de trabalho

| Token | Valor | Aplicação |
|---|---|---|
| Fundo principal | `#0B0D12` | Fundo geral |
| Superfície | `#151923` | Cartões principais |
| Superfície elevada | `#202635` | Modais, menus e seleção |
| Roxo de impacto | `#37003C` | Destaque de seção, hero e elementos de marca |
| Verde-lima BR Foot | `#C7F36B` | Ação primária e estados positivos |
| Ciano BR Foot | `#55D6E8` | Dados e informação secundária |
| Texto principal | `#F4F6FA` | Títulos e conteúdo |
| Texto auxiliar | `#A8B0C0` | Metadados |
| Divisor | `#2A3140` | Separação discreta entre blocos |

A combinação de roxo profundo e verde-lima é uma referência cromática do futebol moderno. O BR Foot deve construir seus próprios componentes, proporções, ícones, tipografia e identidade. Não usar a marca Premier League nem reproduzir sua identidade gráfica.

### Regras visuais

- Um cartão principal de destaque por tela; os demais apoiam a decisão.
- Usar espaço e contraste para organizar informação, não bordas e cores em todos os elementos.
- Números importantes grandes, metadados discretos e rótulos curtos.
- Ação principal com verde-lima; estado selecionado com roxo; ciano reservado à informação.
- Cartões em blocos de 8/16/24 px de espaçamento, cantos consistentes e divisores leves.
- Mobile: cartões em uma coluna e navegação inferior de cinco áreas.
- Desktop: aproveitar colunas e espaço horizontal sem transformar a tela em um painel de indicadores.

## 8. Automações que precisam ser reais

Uma automação só pode ser chamada de funcional se tiver regra clara, usar estado atual, executar ou sugerir de forma explícita, mostrar resultado e possuir tratamento de erro/teste.

### Automações prioritárias

1. **Escalação sugerida:** melhor equipe possível por posição, condição física, lesão e suspensão; apresentar prévia antes de aplicar.
2. **Gestão de desgaste:** alerta simples e ação de rotação recomendada, sem substituir decisões manuais silenciosamente.
3. **Pendências da Central:** cada alerta abre a tela correta e desaparece quando resolvido.
4. **Mercado orientado por necessidade:** sugerir posições carentes, faixa de preço e impacto na folha.
5. **Avanço de temporada:** processar o próximo compromisso válido e nunca simular torneios escondidos.
6. **Pós-jogo:** explicar em poucas linhas resultado, pontos fortes/fracos e efeitos para o próximo compromisso.

### Contrato de aceite de automação

- Dados de entrada e regra verificáveis.
- Ação ou recomendação claramente identificada.
- Feedback de sucesso, indisponibilidade ou erro.
- Sem sobrescrever ajustes do jogador sem confirmação.
- Testes funcionais e E2E para o fluxo acessível pela interface.
- Estados vazios e elenco incompleto tratados sem quebrar a carreira.

## 9. Estado de implementação após a reorganização

- A navegação principal em cinco áreas foi integrada no PR #7: Início, Elenco, Competições, Mercado e Clube.
- O hub foi simplificado, e as rotas internas continuam funcionando.
- Os presets táticos nomeados e a tela de pênaltis da Libertadores estão em correção no PR #9; não marcar como concluídos até o Quality Gate.


## 9. Mapa ampliado de sistemas do EA SPORTS FC 26

Este mapa usa as notas oficiais de carreira do FC 26 como fonte de pesquisa. As adaptações são propostas de produto BR Foot, não promessa de paridade técnica nem autorização para copiar a implementação da EA.

| Categoria oficial | Comportamento documentado pela EA | Adaptação proposta para BR Foot | Prioridade |
|---|---|---|---|
| Central / Manager Live Hub | Entrada centralizada, tarefas prioritárias e conteúdo contextual por time, popularidade, destaques e desafios | Central da carreira com continuar, próximo compromisso, tarefas, alertas e desafios brasileiros opcionais | Alta |
| Perfil do treinador | Identidade e clubes escolhidos influenciam recomendações personalizadas | Perfil simples, histórico, filosofia e clubes favoritos para filtros e narrativas | Média |
| Desafios de carreira | Cenários com data inicial, clube elegível, objetivos, prazos e regras próprias | Desafios nacionais como acesso, fuga do Z4, clássico, reconstrução e base | Média |
| Regras de desafio | Restrições de idade/nacionalidade, transferências, competições, estilo tático e recursos ativados/desativados | Configurações avançadas opcionais ao iniciar um desafio; carreira normal continua simples | Média |
| Objetivos e progresso | Metas de posição, pontos, vitórias, troféus, gols, média de nota, transferências e minutos | Objetivos da diretoria e desafios acompanhados por progresso, prazo e consequência | Alta |
| Mercado de treinadores | Demissão, contratação por outro clube, saída voluntária, interino e compatibilidade por reputação/filosofia | Mercado de técnicos brasileiro; desempenho e filosofia alteram clubes, tática da IA e necessidades de elenco | Média/Alta |
| Simulação aprofundada | Escolha de ligas adicionais e dados históricos/estatísticos para tornar o mundo mais conectado | Escolha opcional de competições/regiões simuladas conforme desempenho do dispositivo; não expor detalhes técnicos | Média |
| Classificação e estatísticas | Navegação entre competições, tabelas, calendários, resultados e estatísticas por temporada/competição | Tela Competições como centro de tabelas, calendário, chaves, artilharia, assistências e histórico | Alta |
| Observação orientada por dados | Relatórios de olheiro ligados a estatísticas completas e comparação de atletas | Perfil do jogador acessível direto do relatório; comparar forma, minutos, idade, custo e encaixe | Alta |
| Jogabilidade autêntica | Preset orientado por simulação e controles personalizados como camada opcional | Realismo de partida calibrado no motor; treinador escolhe estilo e intensidade em presets casuais | Alta |
| Eventos inesperados | Eventos de atleta, clube/diretoria, torcida/mídia e pontos de decisão com efeitos de curto/longo prazo | Eventos brasileiros contextualizados com 2 ou 3 respostas, efeitos visíveis e registro no histórico | Alta |
| Renovação de contratos | Jogadores sinalizam quando estão abertos a negociar ou recusam renovação | Alertas de contrato por janela e intenção do jogador; negociação vinculada à relação, papel e salário | Alta |
| Escalação da IA | Decisões melhoradas conforme importância da partida | IA considera força, condição, lesões, suspensões, sequência de jogos e prioridade do torneio | Alta |
| Base e desenvolvimento | Observação e desenvolvimento de jovens com ferramentas de progressão | Academia contínua, relatórios de potencial incerto, minutos e decisões simples de promover/emprestar/manter | Alta |
| Conclusão de desafios | Resumo final, objetivos concluídos/perdidos e opção de continuar ou reiniciar | Resumo de temporada/carreira com consequências, conquistas e próximo passo sugerido | Média |

### O que deve aparecer nos painéis, sem virar painel de avião

- **Central:** próximo jogo, no máximo três prioridades acionáveis, forma recente e agenda curta. O restante fica em listas internas.
- **Elenco:** visão resumida da escalação, disponibilidade, condição e moral. Formação e identidade tática em presets; ajustes finos recolhidos.
- **Competições:** uma visão central para campeonato, copas, calendário e estatísticas. O usuário escolhe a competição em abas internas, não em dezenas de botões.
- **Mercado:** propostas recebidas e oportunidades primeiro. Busca detalhada, filtros e histórico ficam em segundo nível.
- **Clube:** diretoria, caixa, folha e projeção em resumo. Relatórios financeiros, notícias e save em páginas próprias.
- **Eventos:** interromper somente quando existir decisão relevante; explicar contexto, impacto provável e consequência depois da escolha.
- **Desafios:** configurar regras especiais ao iniciar o modo desafio, nunca transformar a carreira padrão num formulário.

### Ordem de construção sugerida

1. Fechar identidade visual e hierarquia de blocos.
2. Integrar calendário, competições e estatísticas num único fluxo.
3. Tornar escalação/rotação, tarefas da Central e mercado realmente acionáveis.
4. Criar eventos e desafios com consequências persistentes.
5. Evoluir academia e mercado de treinadores.
6. Adicionar simulação aprofundada somente após medir impacto de performance e equilíbrio.

### Fontes oficiais
- EA SPORTS FC 26 — [Análise detalhada do Modo Carreira](https://www.ea.com/pt-br/games/ea-sports-fc/fc-26/news/pitch-notes-fc26-career-mode-deep-dive), 1º de agosto de 2025.
- EA SPORTS FC 26 — [Novos recursos da Carreira](https://www.ea.com/pt-br/games/ea-sports-fc/fc-26/features/fc-26-career-mode).
- EA Help — [Guia do Modo Carreira](https://help.ea.com/en/articles/ea-sports-fc/career-mode/).

## 10. Implementação visual PR #10 (integrado em 05/12/2026)

- O código usa tokens próprios do BR Foot para grafite, roxo profundo, verde-lima e ciano.
- Em telas de carreira, o conteúdo passa por um contêiner semântico `.screen-content` com identificador da rota.
- Em mobile, a navegação permanece inferior com cinco áreas.
- Em desktop, a navegação vira uma barra lateral e as telas de Central, Competições e Clube usam colunas quando o conteúdo permite.
- Quality Gate da branch PR #10 passou: 88 verificações E2E, zero falhas; funcional/simulação e stress também passaram. Mobile 390 px e desktop 1440 px validados sem overflow.\n- O sistema visual é uma primeira camada; cada tela ainda precisa ser revisada com screenshots, interações e testes específicos em 390 px e 1440 px.
