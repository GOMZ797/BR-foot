# BR Foot — Passagem de bastão

Documento vivo. Atualizar ao fim de toda sessão que altere código, documentação, decisões ou plano.

## Última atualização
- Data: 2026-12-05
- Branch: docs/project-continuity-and-ux-foundation
- PR: https://github.com/GOMZ797/BR-foot/pull/6
- Base consultada: main, release declarada v13.0.0.

## Objetivo atual
Carreira brasileira com realismo sistêmico e interface casual, usando padrões gerais de experiência do EA SPORTS FC 26 como referência, sem copiar material protegido.

## Estado desta sessão
- [x] Repositório GOMZ797/BR-foot localizado.
- [x] README, CHANGELOG, package.json, src/game.js e partes do index.html consultados.
- [x] PROJECT_CONTEXT.md, docs/ROADMAP.md e docs/HANDOFF.md criados.
- [x] README atualizado para apontar para os documentos de continuidade.
- [x] docs/UX_REFERENCE.md criado com pesquisa oficial e proposta de agrupamento de menus.
- [x] PR #6 aberto.
- [x] E2E Chromium do PR passou.
- [x] Suíte funcional/simulação do PR passou.
- [ ] Suíte repetida de stress/pain tests ainda em execução no último polling.
- [ ] Confirmar conclusão do Quality Gate e merge do PR.
- [ ] Iniciar implementação de UX em branch separada após validar estado do PR.

## Fatos observados no código
- O dispatcher de renderização contém rotas: hub, squad, tactics, table, fixtures, match, finance, news, save, live, transfers, copa, regionais, academy, libertadores, board e fired.
- Navegação inferior atual: Início, Elenco, Mercado, Tabela, Jogos e Save.
- O hub já destaca próximo compromisso, posição, pontos, moral e ações rápidas.
- Existem telas próprias para finanças, diretoria, notícias, base, Libertadores, Copa do Brasil e regionais.
- Alguns fluxos de contratos/mercado usam prompt/alert do navegador; avaliar fricção em mobile.
- A lógica principal continua concentrada em src/game.js e sincronizada com index.html.
- Sistemas: A/B, Copa do Brasil, Libertadores, cinco macro-regionais, base anual, mercado, finanças e carreira.
- Regra documentada: sem aposentadoria automática e sem regressão técnica por idade.

## Referência FC 26
A EA documenta Central com tarefas prioritárias, entrada gradual, gestão de elenco/tática, treinadores de desenvolvimento, mercado/finanças, base, eventos inesperados e mercado de treinadores. Ver docs/UX_REFERENCE.md para tradução ao BR Foot e fontes oficiais.

## Próxima tarefa recomendada
Implementar a navegação agrupada em cinco áreas, sem alterar o motor esportivo:
1. Início.
2. Elenco.
3. Competições.
4. Mercado.
5. Clube.
Antes de editar: inventariar ações, rotas e dependências completas. Preservar go() e rotas internas enquanto migra a navegação visível. Mover salvar/exportar para Clube/Configurações, mantendo acesso rápido.
Critérios: E2E das rotas, save/load, jogo ao vivo e layouts 390px/1440px.

## Regras para quem assumir
- Ler PROJECT_CONTEXT.md, docs/ROADMAP.md, docs/UX_REFERENCE.md e este arquivo.
- Consultar estado atual de main, branches, PRs e Actions; esta nota pode ficar desatualizada.
- Não alterar main diretamente.
- Não tratar proposta como decisão aprovada além da direção de cinco áreas registrada como proposta.
- Não remover sistemas/regras sem mapear dependências e migrações.
- Não declarar testes aprovados sem execução/consulta correspondente.
- Ao terminar, atualizar este arquivo com commit/PR, arquivos, testes e próxima ação.

## Registro
| Data | Branch/PR | Entrega | Validação |
|---|---|---|---|
| 2026-12-05 | PR #6 | Contexto central, roadmap, handoff, README e referência de UX | E2E e funcional passaram; stress pendente |