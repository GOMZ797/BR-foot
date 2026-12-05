# BR Foot | Continuidade do projeto

> **Ponto único de retomada para qualquer chat ou agente. Leia este arquivo antes de trabalhar.** O GitHub é a fonte de verdade; resumos de conversas são auxiliares.

## Identificação

- Projeto: **Brasil Manager 26 (BR Foot)**.
- Repositório oficial: https://github.com/GOMZ797/BR-foot
- Branch estável: `main`.
- Arquivo executável: `index.html`.
- Código-fonte legível: `src/game.js`; o script incorporado em `index.html` precisa permanecer idêntico.
- Testes: `tests/`.
- Workflow: `.github/workflows/quality.yml`.

## Último estado confirmado nesta sessão

- Último `main` consultado: v13.0.0, commit `1fbe71b77e17a8f1e4f2a94ae2548c7b7551ec25`.
- Branch de trabalho: `feature/continuity-ea-fc26-foundation`.
- PR: https://github.com/GOMZ797/BR-foot/pull/5
- Head consultado antes da atualização documental: `cf93548a6b1a22e4e353a7d41342b40f37115987`.
- Quality Gate desse head: execução `47521835431`, concluída com sucesso; os três jobs (funcional/simulação, estresse e Chromium E2E) passaram.
- O PR #5 segue em desenvolvimento até que o estado atual do GitHub confirme merge. Uma alteração documental posterior exige nova execução de CI.

**Não confiar nesses SHAs e IDs após esta sessão sem conferir o GitHub novamente.** Antes de trabalhar, consultar o head atual de `main`, branches, PRs e Actions.

## Visão confirmada do produto

BR Foot é um jogo de carreira/gestão de futebol brasileiro. O objetivo é combinar simulação esportiva realista com uso casual.

**Realismo no motor. Simplicidade na mão do jogador.**

O usuário deve sentir profundidade de carreira sem administrar dezenas de parâmetros. A interface deve ser limpa, visualmente forte, construída por blocos, com menus hierárquicos e automações reais. A inspiração no EA SPORTS FC 26 é de categorias de sistemas, fluxo e experiência. O BR Foot deve ter identidade própria, sem copiar código, textos, logotipos, artes ou telas proprietárias.

## Regras que não podem ser alteradas sem aprovação explícita

- Jogadores não se aposentam automaticamente.
- Atributos técnicos dos jogadores não regridem por idade.
- Saves existentes devem continuar carregando; mudanças de dados exigem migrações testadas.
- Não remover funcionalidades existentes sem avaliar impacto e atualizar testes.
- Realismo de simulação não é justificativa para colocar controles técnicos demais na tela.

## Princípios de interface confirmados

1. Uma ação principal clara por contexto.
2. Interface organizada em blocos, com hierarquia visual.
3. Profundidade em menus e telas internas; não despejar tudo num painel.
4. Opções avançadas recolhidas por padrão.
5. Presets e escolhas simples na superfície; complexidade no motor.
6. Automação só conta como pronta quando realmente funciona e tem teste.
7. Celular como prioridade, desktop também suportado.
8. Cada controle visível deve ter ação real ou explicar por que está indisponível.

A arquitetura de UX está especificada em `docs/UX_ARCHITECTURE.md`. As adaptações de mecânicas de referência estão em `docs/EA_FC26_REFERENCE.md`.

## Estado funcional conhecido em v13.0.0

- Brasileirão Série A e Série B, 20 clubes por divisão.
- Copa do Brasil com 40 clubes das Séries A/B.
- Libertadores simplificada com clubes brasileiros e sul-americanos.
- Cinco copas macro-regionais.
- Uma promessa de base por temporada, com potencial estimado e evolução individual.
- Mercado, contratos, finanças, diretoria, cenários, partidas ao vivo e sistema de notícias.
- Elencos gerados pelo simulador, não elencos reais/licenciados.

## Trabalho desta linha de desenvolvimento

PR #5 contém:
- Documentação de continuidade e instruções para qualquer chat/agente.
- Visão do produto e roadmap.
- Referência de categorias de mecânicas do EA SPORTS FC 26.
- Correção de desempates no mata-mata da Libertadores por pênaltis, com placar e vencedor persistidos.
- Presets táticos nomeados; ajuste manual recolhido como opção avançada.
- Testes funcionais e de navegador para essas mudanças.

O Quality Gate do head `cf93548a6b1a22e4e353a7d41342b40f37115987` passou nos três jobs. Se forem adicionados commits, revalidar.

## Lacunas de produto conhecidas

- A navegação atual ainda distribui áreas em atalhos diretos; precisa de agrupamento e hierarquia.
- A Central atual mistura próximo jogo, identidade/comissão técnica, finanças e vários atalhos numa página longa.
- O calendário ainda não integra todos os torneios numa cronologia única.
- Os formatos de Libertadores, Copa do Brasil e macro-regionais são simplificados.
- O sistema de base é anual e não uma academia contínua.
- O motor precisa de validação estatística de temporadas, além de testes funcionais.
- O código principal está concentrado em `src/game.js`; modularizar com cuidado.

## Roadmap prioritário

1. **Continuidade e correções:** concluir PR #5 e registrar o estado integrado.
2. **Experiência e navegação:** agrupar telas por seção, renovar a Central e implantar o sistema visual original BR Foot.
3. **Calendário único:** conectar Brasileirão, Copa do Brasil, Libertadores e regionais em uma mesma sequência temporal.
4. **Competições:** rever vagas, formatos, pirâmide e estaduais. Decisões sobre Séries C/D e estaduais seguem pendentes.
5. **Realismo:** calibrar gols, força, mando, forma, lesões, fadiga, rotação e IA com muitas temporadas.
6. **Elenco e carreira:** melhorar mercado, base, eventos, estatísticas e histórico.
7. **Arquitetura:** modularizar o monólito sem quebrar saves e execução local.

A ordem detalhada e critérios estão em `docs/ROADMAP.md`. Organização da interface está em `docs/UX_ARCHITECTURE.md`.

## Protocolo obrigatório de cada sessão

1. Ler este arquivo, `AGENTS.md`, `docs/PRODUCT_VISION.md`, `docs/ROADMAP.md`, `docs/UX_ARCHITECTURE.md` e `docs/EA_FC26_REFERENCE.md`.
2. Conferir no GitHub o head atual de `main`, branches, PRs abertos, commits recentes e Actions.
3. Ler o código e os testes relacionados à tarefa. Não confiar só em resumos de chat.
4. Distinguir claramente **confirmado**, **em andamento**, **proposta** e **pendente**.
5. Trabalhar em branch `feature/*` ou `fix/*`; não fazer commit direto em `main`.
6. Entregar mudanças pequenas, testáveis e sem apagar histórico ou saves.
7. Manter `src/game.js` e o JavaScript incorporado no `index.html` sincronizados.
8. Rodar `npm test` e E2E para alterações relevantes de interface/navegação.
9. Atualizar `CONTINUITY.md`, `CHANGELOG.md` e `docs/ROADMAP.md` no mesmo PR.
10. Antes de encerrar, registrar branch, PR, SHA, arquivos, testes, resultado real, riscos e próxima ação.

## Modelo obrigatório de handoff

- **Estado:** concluído / em andamento / bloqueado.
- **Branch / PR:** link e situação.
- **Commit de referência:** SHA conferido no GitHub.
- **O que mudou:** arquivos e comportamento.
- **Testes:** comandos e resultado real.
- **Riscos / pendências:** o que ainda falta.
- **Próxima ação exata:** uma tarefa pequena e executável.

## Prompt para abrir qualquer novo chat

> Continue o BR Foot. Leia primeiro o arquivo CONTINUITY.md do repositório https://github.com/GOMZ797/BR-foot, depois os documentos indicados nele. Confira o estado real do GitHub antes de alterar qualquer arquivo. Siga as decisões confirmadas, trabalhe em branch, execute os testes e atualize o CONTINUITY.md com um handoff claro antes de encerrar. Não dependa do histórico de outros chats.
