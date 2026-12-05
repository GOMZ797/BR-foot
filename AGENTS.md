# Instruções para agentes e chats | BR Foot

Antes de executar qualquer tarefa, leia:
1. `CONTINUITY.md`
2. `docs/PRODUCT_VISION.md`
3. `docs/ROADMAP.md`
4. `docs/EA_FC26_REFERENCE.md`
5. `README.md` e os testes relacionados ao código que será alterado.

## Fonte de verdade

- Código oficialmente integrado: branch `main`.
- Contexto atual, decisões e handoff: `CONTINUITY.md`.
- Regras de produto: `docs/PRODUCT_VISION.md`.
- Direção e fases propostas: `docs/ROADMAP.md`.
- Histórico de conversas é contexto auxiliar, nunca substitui o código e o estado real do GitHub.
- Não presumir que um PR, teste ou commit antigo ainda representa o estado atual. Conferir antes de trabalhar.

## Regras de execução

- Nunca fazer commit direto em `main`. Criar branch `feature/*` ou `fix/*`.
- Fazer alterações pequenas, testáveis e com impacto explícito.
- Não apagar ou reescrever saves, histórico, migrações ou funcionalidades sem necessidade demonstrada.
- Atualizar os testes correspondentes à mudança. Não enfraquecer nem remover testes para fazer o pipeline passar.
- Manter `src/game.js` e o script incorporado em `index.html` exatamente sincronizados.
- Executar `npm test` (Node.js 22+) e o teste de navegador quando a mudança afetar interface, navegação ou fluxo de carreira.
- Verificar o resultado real do GitHub Actions antes de dizer que a mudança passou.
- Atualizar `CONTINUITY.md`, `CHANGELOG.md` e `docs/ROADMAP.md` conforme o escopo.
- Informar branch, PR, commits, arquivos, testes, resultados, riscos e próxima ação.

## Direção de produto

- Simulação realista por baixo; uso simples por cima.
- Inspirar-se em categorias de sistemas do EA SPORTS FC 26, sem copiar código, layout, texto, identidade visual ou assets.
- Priorizar hub claro, partidas, elenco, tática, mercado, competições, calendário, estatísticas, scouting e progressão.
- Evitar transformar a interface em um painel de avião. Usar presets, nomes familiares e explicações curtas. Ocultar ajustes avançados até serem solicitados.
- Pensar primeiro em celular; validar também desktop.

## Decisões que não podem ser alteradas sem aprovação

- Jogadores não se aposentam automaticamente.
- Atributos técnicos dos jogadores não sofrem regressão por idade.
- O jogo é um gestor/carreira de futebol brasileiro, com realismo como objetivo e controles casuais.
- Formatos propostos de competições, inclusão de novas divisões, campeonatos estaduais e autenticidade de elencos ainda precisam ser identificados como proposta até serem definidos.

## Cuidado com propriedade intelectual

A referência ao EA SPORTS FC 26 serve para estudar padrões de experiência e categorias de mecânicas. Não copiar código, textos, logos, menus exatos, artes, modelos proprietários, arquivos ou outros materiais protegidos. Implementar sistemas originais com identidade própria.

## Classificação de decisões

Marcar tudo como:
- **Confirmado:** está no código/documentação ou foi aprovado explicitamente.
- **Em andamento:** já está em branch/PR, mas não foi integrado.
- **Proposta:** recomendação ainda não aprovada.
- **Pendente:** depende de decisão ou informação do responsável pelo produto.
