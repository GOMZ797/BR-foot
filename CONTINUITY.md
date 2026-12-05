# BR Foot | Continuidade do projeto

> **Leia este arquivo antes de qualquer trabalho em qualquer chat ou agente.** Ele é o ponto de entrada para retomar o projeto sem depender do histórico de uma conversa.

## Estado confirmado

- Projeto: **Brasil Manager 26 (BR Foot)**.
- Repositório oficial do código: https://github.com/GOMZ797/BR-foot
- Branch estável: `main`.
- Última versão confirmada em `main`: **v13.0.0**.
- Último commit confirmado em `main`: `1fbe71b77e17a8f1e4f2a94ae2548c7b7551ec25`.
- Último Quality Gate confirmado: execução `47519624809`, concluída com sucesso em 05/12/2026.
- Arquivo de código legível: `src/game.js`.
- Jogo executável: `index.html`, cujo JavaScript incorporado deve ser idêntico a `src/game.js`.
- Testes: diretório `tests/`; automação: `.github/workflows/quality.yml`.

**Atenção:** esses dados são o último estado registrado neste documento, não uma garantia de que nada mudou depois. Antes de trabalhar, confira o head atual de `main`, branches, PRs e Actions no GitHub.

## Visão do produto

Construir um jogo de carreira/gestão de futebol brasileiro com simulação esportiva convincente e experiência casual. O jogador deve sentir que está gerindo um clube, não operando um painel técnico cheio de controles.

O EA SPORTS FC 26 é referência de direção de produto e categorias de mecânicas: hub de carreira, partidas, elenco, mercado, tática, desenvolvimento, scouting, estatísticas, eventos e decisões de longo prazo. A implementação precisa ter identidade própria. Não copiar código, assets, marcas gráficas, textos ou telas proprietárias.

### Regras confirmadas de experiência

1. **Realismo no motor, simplicidade na interface.** A complexidade fica no simulador; o usuário vê decisões claras e poucas opções de cada vez.
2. Uma ação principal por contexto: jogar/avançar, escalar, contratar, decidir ou acompanhar.
3. Preferir opções nomeadas e presets compreensíveis a sliders e parâmetros técnicos expostos.
4. Detalhes avançados podem existir, mas ficam recolhidos e são opcionais.
5. As telas devem explicar o impacto das decisões em linguagem simples.
6. A interface deve funcionar bem em celular e desktop.

### Regras de carreira já estabelecidas

- Jogadores **não se aposentam automaticamente**.
- Atributos técnicos **não caem por idade**.
- Essas duas regras só podem mudar com autorização explícita do responsável pelo produto.
- Saves existentes precisam continuar carregando por meio de migrações testadas.
- Não remover funcionalidades existentes sem avaliar impacto nos saves e nos testes.

## Estado funcional conhecido em v13.0.0

- Brasileirão Série A e Série B, com 20 clubes em cada divisão.
- Copa do Brasil com 40 clubes das Séries A/B, seis fases e 39 partidas.
- Libertadores simplificada com clubes brasileiros e sul-americanos.
- Cinco copas macro-regionais, cobrindo os 40 clubes ativos das Séries A/B.
- Uma promessa de base por temporada, com idade, posição, potencial individual estimado e decisão de promover ou dispensar.
- Mercado, contratos, finanças, diretoria, personalidade dos clubes/treinadores, cenários e partidas ao vivo.
- Elencos de jogadores são gerados pelo jogo; não devem ser tratados como elencos reais/licenciados.

## Trabalho em andamento registrado

- Branch: `feature/continuity-ea-fc26-foundation`.
- PR: https://github.com/GOMZ797/BR-foot/pull/5
- Head registrado nesta atualização: `df15ac4581a296bc6a91a21fca42f415cfca74a4`.
- Quality Gate: execução `47521788365` para esse head, em andamento no momento desta atualização.
- O último `main` continua em v13.0.0 até o PR ser mesclado.

Entregas deste lote:
- Documentação de continuidade e instruções para agentes/chats.
- Correção do desempate no mata-mata da Libertadores, agora com pênaltis e placar persistido.
- Três estilos táticos nomeados; ajuste manual recolhido em opção avançada.
- Testes funcionais e E2E adicionados.
- `src/game.js` e `index.html` sincronizados.

**Status:** PR aberto, validação automatizada pendente. Não considerar integrado em `main` até o merge e um Quality Gate bem-sucedido no commit integrado.

### Próxima ação exata

Consultar a execução do Quality Gate do PR #5. Se algum job falhar, abrir os logs, corrigir no mesmo branch e atualizar este arquivo. Se todos passarem, integrar o PR e registrar aqui o SHA de merge e a execução pós-merge. Depois iniciar a Fase 1 do roadmap: calendário único, começando pela especificação das datas e regras sem alterar ainda os formatos das competições.

## Próximas prioridades propostas

1. Calendário único e coerente: Brasileirão, Copa do Brasil, torneios continentais e competições regionais com datas, descanso e sequência de jogos no mesmo fluxo.
2. Corrigir os formatos e critérios de classificação das competições, especialmente vagas da Libertadores e entrada na Copa do Brasil.
3. Definir a pirâmide nacional (avaliar Séries C/D) e o escopo dos campeonatos estaduais.
4. Aprofundar realismo de partidas, escalações da IA, rotação, desgaste, lesões e estatísticas.
5. Evoluir a base para um sistema contínuo de formação e observação.
6. Melhorar a experiência de carreira: hub mais limpo, notícias/eventos, mercado de treinadores e histórico.
7. Modularizar o código sem interromper a compatibilidade dos saves.

Esses itens são **propostas de roadmap**, não decisões de formato aprovadas. Não implementar mudanças estruturais como campeonatos estaduais, Séries C/D ou nova distribuição de vagas sem registrar a decisão e seus impactos.

## Protocolo obrigatório de continuidade

Ao iniciar uma nova conversa ou sessão:

1. Ler `CONTINUITY.md`, `AGENTS.md`, `docs/PRODUCT_VISION.md`, `docs/ROADMAP.md` e `docs/EA_FC26_REFERENCE.md`.
2. Consultar o GitHub: head atual de `main`, branches, PRs abertos, últimos commits e Actions. O estado do GitHub prevalece sobre qualquer resumo de chat.
3. Ler os arquivos de código/teste relacionados à tarefa. Não confiar apenas em descrições antigas.
4. Separar claramente **confirmado**, **em andamento**, **proposta** e **pendente de decisão**.
5. Trabalhar em branch `feature/*` ou `fix/*`. Não fazer commit direto em `main`.
6. Antes de encerrar, executar ou solicitar o Quality Gate, registrar o que mudou, arquivos afetados, testes, resultado, limitações e próximo passo.
7. Atualizar este arquivo e o roadmap no mesmo PR, para que o próximo chat encontre o estado real.
8. Depois do merge, atualizar o status para integrado e registrar o commit final e a execução do Quality Gate.

### Formato de handoff a cada sessão

- **Estado:** concluído / em andamento / bloqueado.
- **Branch e PR:** links e estado atual.
- **Commit de referência:** SHA.
- **Mudanças:** arquivos e comportamento alterado.
- **Testes:** comandos executados e resultado real.
- **Riscos/pendências:** o que ainda não foi validado.
- **Próxima ação exata:** tarefa pequena que o próximo chat deve executar.

## Prompt curto para abrir qualquer novo chat

> Continue o projeto BR Foot. Antes de sugerir ou alterar qualquer coisa, leia o arquivo `CONTINUITY.md` do repositório https://github.com/GOMZ797/BR-foot e siga o protocolo descrito nele. Confira o estado atual do GitHub, não confie cegamente no histórico de outros chats, preserve as regras aprovadas, trabalhe em branch, teste as mudanças e atualize a continuidade antes de encerrar.
