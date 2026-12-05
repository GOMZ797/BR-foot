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
