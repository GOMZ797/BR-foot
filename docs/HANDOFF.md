# BR Foot — Passagem de bastão

Documento vivo. Atualizar ao fim de toda sessão que altere código, documentação, decisões ou plano.

## Última atualização
- Data: 2026-12-05
- Branch desta entrega: docs/project-continuity-and-ux-foundation
- Base: main consultada nesta sessão.
- Versão declarada no README/package: v13.0.0.

## Objetivo atual
Evoluir BR Foot para carreira brasileira mais realista, mantendo experiência casual inspirada nos padrões gerais de navegação e painéis do EA SPORTS FC 26.

## Estado desta sessão
- [x] Repositório GOMZ797/BR-foot localizado.
- [x] README, CHANGELOG, package.json e src/game.js consultados.
- [x] Branch de documentação criada.
- [x] Contexto central e roadmap preparados nesta branch.
- [ ] Atualizar README com link para o contexto central.
- [ ] Criar PR e confirmar Quality Gate.
- [ ] Auditar navegação atual antes de alterar interface.
- [ ] Consultar Actions/PRs novamente antes de alteração funcional.

## Fatos observados
- README identifica release v13.0.0.
- Jogo roda localmente no navegador e mantém index.html sincronizado com src/game.js.
- Lógica principal concentrada em src/game.js.
- Sistemas: A/B, Copa do Brasil, Libertadores, cinco macro-regionais, base anual, mercado, finanças e carreira.
- Suíte documentada inclui regressão, jogo ao vivo, dez anos, clubes, cenários, finanças, Copa do Brasil, regionais/base e migrações.
- Documentação declara não aposentadoria e não regressão técnica por idade.

## Próxima tarefa recomendada
Auditoria da UX atual, sem alterar código ainda:
1. Mapear HTML/CSS e funções de renderização/navegação.
2. Inventariar telas e ações atuais.
3. Identificar telas redundantes, excesso de controles e hierarquia ruim.
4. Propor hub de carreira e painéis simples inspirados no fluxo do EA FC 26.
5. Só depois implementar em branch própria, com E2E mobile e desktop.

## Regras para quem assumir
- Ler PROJECT_CONTEXT.md, docs/ROADMAP.md e este arquivo.
- Não assumir que esta nota reflete o HEAD atual: consultar GitHub.
- Não alterar main diretamente.
- Não tratar proposta como decisão aprovada.
- Não remover sistemas/regras sem mapear dependências e migrações.
- Não declarar testes aprovados sem execução/consulta correspondente.
- Ao terminar, atualizar este arquivo com commit/PR, arquivos, testes e próxima ação.

## Registro
| Data | Branch/PR | Entrega | Validação |
|---|---|---|---|
| 2026-12-05 | docs/project-continuity-and-ux-foundation | Contexto central, roadmap e handoff inicial | Pendente |