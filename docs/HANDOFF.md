# BR Foot — Passagem de bastão

Documento vivo. Atualizar ao fim de toda sessão que altere código, documentação, decisões ou plano.

## Última atualização
- Data: 2026-12-05
- Branch: fix/libertadores-tiebreak-and-tactical-presets
- PR: https://github.com/GOMZ797/BR-foot/pull/9
- Base integrada: main em 699839bbba74a19610914b66e715a42807968b8d; release declarada v13.0.0.

## Objetivo atual
Carreira brasileira com realismo sistêmico e interface casual, usando padrões gerais de experiência do EA SPORTS FC 26 como referência, sem copiar material protegido.

## Estado desta sessão
- [x] Repositório oficial localizado e arquivos canônicos lidos.
- [x] Continuidade entre chats documentada em PROJECT_CONTEXT.md, HANDOFF.md, ROADMAP.md e UX_REFERENCE.md.
- [x] PR #7 integrado: navegação em cinco áreas e Central simplificada.
- [x] Quality Gate do PR #7 aprovado nos três jobs (funcional/simulação, stress e Chromium E2E).
- [x] Corrigida a verificação E2E da área Clube antes do merge.
- [~] PR #9: desempate por pênaltis na Libertadores, exibição do placar dos pênaltis, presets táticos casuais e testes.
- [ ] Confirmar Quality Gate completo do PR #9 e integrar.
- [ ] Próxima etapa: aplicar sistema visual BR Foot em todas as áreas e auditar automações/controles.

## Fatos observados no código
- O dispatcher de renderização contém rotas: hub, squad, tactics, table, fixtures, match, finance, news, save, live, transfers, copa, regionais, academy, libertadores, board e fired.
- Navegação principal atual: Início, Elenco, Competições, Mercado e Clube; cada área agrupa páginas internas e detalhes.
- O hub já destaca próximo compromisso, posição, pontos, moral e ações rápidas.
- Existem telas próprias para finanças, diretoria, notícias, base, Libertadores, Copa do Brasil e regionais.
- Alguns fluxos de contratos/mercado usam prompt/alert do navegador; avaliar fricção em mobile.
- A lógica principal continua concentrada em src/game.js e sincronizada com index.html.
- Sistemas: A/B, Copa do Brasil, Libertadores, cinco macro-regionais, base anual, mercado, finanças e carreira.
- Regra documentada: sem aposentadoria automática e sem regressão técnica por idade.

## Referência FC 26
A EA documenta Central com tarefas prioritárias, entrada gradual, gestão de elenco/tática, treinadores de desenvolvimento, mercado/finanças, base, eventos inesperados e mercado de treinadores. Ver docs/UX_REFERENCE.md para tradução ao BR Foot e fontes oficiais.

## Próxima tarefa recomendada
Após integrar o PR #9, aplicar o sistema visual próprio definido em docs/UX_REFERENCE.md na Central, Competições, Clube, Elenco e Mercado. Fazer em blocos pequenos, preservando rotas e lógica esportiva. Cada tela deve ter uma ação principal, no máximo 3–5 prioridades e detalhes recolhidos. Auditar cada botão e automação; validar save/load, partida ao vivo, 390px e 1440px.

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

## Registro do ciclo de 05/12/2026
| PR | Entrega | Validação |
|---|---|---|
| #7 | Navegação em cinco áreas e Central simplificada | Quality Gate completo aprovado no commit bfd028a; merge 699839b |
| #9 | Desempate da Libertadores, placar de pênaltis e presets táticos casuais | Em desenvolvimento; consultar o GitHub Actions |

**Handoff:** consultar estado atual da branch/PR antes de usar este texto. O GitHub prevalece sobre este resumo se houver commits novos.
