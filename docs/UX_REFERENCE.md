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

### Navegação principal proposta

| Área principal | O que reúne | Ações frequentes |
|---|---|---|
| Início | Central, tarefas, notícias, próximo jogo, objetivos | Jogar, avançar, resolver pendência |
| Elenco | Escalação, banco, táticas, planos simples, comissão técnica e base | Escalar, trocar formação, ver condição |
| Competições | Tabela, calendário, resultados, Copa do Brasil, regionais e Libertadores | Ver classificação, próximo jogo, chaveamento |
| Mercado | Alvos, propostas recebidas, jogadores livres, contratos, histórico | Ofertar, aceitar/recusar, renovar |
| Clube | Diretoria, objetivos, finanças resumidas, histórico da carreira e save | Ver metas, orçamento, salvar/exportar |

**Status:** proposta de organização. Ainda não foi implementada nem aprovada tela a tela.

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
- O menu inferior atual expõe seis destinos, mas algumas áreas de gestão ficam acessíveis por atalhos no hub.
- Há comandos de prompt/alert em fluxos de contrato e mercado; precisam ser avaliados para reduzir fricção em mobile.
- A tela de save está na navegação principal, embora seja uma ação menos frequente que as áreas esportivas.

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
