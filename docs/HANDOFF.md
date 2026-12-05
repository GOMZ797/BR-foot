# BR Foot — Passagem de bastão

Documento vivo. Atualizar ao fim de toda sessão que altere código, documentação, decisões ou plano.

## Última atualização
- Data: 2026-12-05
- Branch: feature/brfoot-visual-system
- PR: https://github.com/GOMZ797/BR-foot/pull/10
- Main integrado: 19de5a4b6e5535429a49ea7e1cdc661891378b78; release declarada v13.0.0.

## Objetivo atual
Carreira brasileira com realismo sistêmico e interface casual, usando padrões gerais de experiência do EA SPORTS FC 26 como referência, sem copiar material protegido.

## Estado desta sessão
- [x] Repositório oficial localizado e arquivos canônicos lidos.
- [x] Continuidade entre chats documentada em PROJECT_CONTEXT.md, HANDOFF.md, ROADMAP.md e UX_REFERENCE.md.
- [x] PR #7 integrado: navegação em cinco áreas e Central simplificada.
- [x] Quality Gate do PR #7 aprovado nos três jobs (funcional/simulação, stress e Chromium E2E).
- [x] Corrigida a verificação E2E da área Clube antes do merge.
- [x] PR #9 integrado: desempate por pênaltis, placar na chave, presets táticos e ajuste fino recolhido.
- [x] Quality Gate pré-merge e pós-merge do PR #9 passou nos três jobs.
- [~] PR #10: primeira camada visual BR Foot, navegação desktop lateral e layout responsivo em colunas.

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
Após validar o PR #10, revisar Central, Competições e Clube em 390px/1440px; então estender os padrões para Elenco, Mercado e telas de partida. Fazer em blocos pequenos, preservando rotas e lógica esportiva. Cada tela deve ter uma ação principal, no máximo 3–5 prioridades e detalhes recolhidos. Auditar cada botão e automação; validar save/load, partida ao vivo, 390px e 1440px.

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
| #9 | Desempate da Libertadores, placar de pênaltis e presets táticos casuais | Quality Gate completo e pós-merge aprovados; merge 19de5a4 |

**Handoff:** consultar estado atual da branch/PR antes de usar este texto. O GitHub prevalece sobre este resumo se houver commits novos.


## Atualização do ciclo visual de 05/12/2026
- Main atual: `19de5a4b6e5535429a49ea7e1cdc661891378b78`; o Quality Gate pós-merge passou nos três jobs.
- PR #5 foi fechado como superseded pelo PR #9 integrado.
- PR #10 inicia a primeira camada visual; conferir o estado real do PR e Actions antes de continuar.


## Atualização do ciclo visual de 05/12/2026
- Main atual: `19de5a4b6e5535429a49ea7e1cdc661891378b78`; o Quality Gate pós-merge passou nos três jobs.
- PR #5 foi fechado como substituído pelo PR #9 integrado.
- PR #10 inicia a primeira camada visual; conferir o estado real do PR e Actions antes de continuar.


## Atualização do PR #12 — stress de escalação

- PR #12 adiciona sugestão de onze, aplicação persistente, fallback de jogador lesionado e retorno à seleção automática.
- O Quality Gate inicial passou nos três jobs.
- Esta atualização acrescenta stress determinístico de 1.000.000 de decisões de escalação por execução, cobrindo todos os clubes, todas as formações, listas salvas válidas/incompletas/corrompidas, IDs ausentes/duplicados, atleta lesionado, incompatibilidade de formação e save serialization.
- O job stress executará a bateria duas vezes com sementes distintas (0xB12F007 e 0xA17E2026), totalizando 2.000.000 de decisões adicionais por Quality Gate.
- O teste também cobre elenco com menos de 11 atletas aptos: a aplicação deve falhar sem sobrescrever a escalação salva.
- O ambiente do GitHub Actions executa este stress em CPU, não em GPU.


## Stress do motor de partidas — PR #12

- Nova bateria `test:match-stress`: 100.000 partidas completas por execução.
- O job executa duas sementes distintas (0xCAFE2026 e 0xD1CE2026): 200.000 partidas adicionais por Quality Gate.
- Varia 40 clubes ativos A/B, cinco formações, condição física, moral, forma e lesões.
- Verifica placares, posse, finalizações, finalizações no alvo, cartões e faixas estatísticas amplas para gols, posse e distribuição de resultados.
- Não confundir esse teste de CPU com execução em GPU.
