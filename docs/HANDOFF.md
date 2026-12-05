# BR Foot — Passagem de bastão

Documento vivo. Atualizar ao fim de toda sessão que altere código, documentação, decisões ou plano.

## Última atualização
- Data: 2026-12-05
- Branch desta atualização: docs/handoff-ux-navigation-progress
- PR de continuidade: https://github.com/GOMZ797/BR-foot/pull/6 (merged)
- PR de navegação: https://github.com/GOMZ797/BR-foot/pull/7 (aberto, validação em andamento)
- Base principal após PR #6: 2076e1316e8da756fa281d917744e7c24c2f7016
- Versão declarada no package/README: v13.0.0; PR #7 ainda não altera versão.

## Objetivo atual
Carreira brasileira com realismo sistêmico e interface casual, usando padrões gerais de experiência do EA SPORTS FC 26 como referência, sem copiar material protegido.

## Estado desta sessão
- [x] Repositório GOMZ797/BR-foot localizado e estado atual consultado.
- [x] PROJECT_CONTEXT.md criado como ponto de entrada.
- [x] docs/ROADMAP.md criado com fases e critérios.
- [x] docs/HANDOFF.md criado como passagem de bastão.
- [x] docs/UX_REFERENCE.md criado com fontes oficiais da EA e proposta de navegação.
- [x] README atualizado para apontar para a documentação central.
- [x] PR #6 integrado em main. Quality Gate da versão final do PR #6: E2E, funcional/simulação e stress todos concluídos com sucesso.
- [x] Branch feature/casual-career-navigation criada para implementação de UX.
- [x] Navegação reorganizada em cinco áreas: Início, Elenco, Competições, Mercado e Clube.
- [x] Criadas telas agregadoras Competições e Clube; rotas antigas preservadas.
- [x] Central simplificada com próximo jogo, três métricas, até quatro pendências e quatro atalhos principais.
- [x] Atalhos para Táticas e Base adicionados ao Elenco.
- [x] Detalhes de projeto esportivo e treinador movidos para a área Clube.
- [x] Testes de regressão e E2E atualizados para a nova arquitetura.
- [ ] PR #7 Quality Gate da última revisão do PR #7 está em execução (run 47522721998), após ajustar a asserção E2E da tela Clube. Consultar o estado mais recente no GitHub.
- [ ] Se todos os jobs passarem, integrar PR #7.
- [ ] Depois da integração, atualizar versão/changelog se a entrega justificar uma nova release.

## Arquivos funcionais alterados no PR #7
- src/game.js
- index.html (espelho executável)
- tests/browser-e2e.py
- tests/regression.js

## Auditoria atual da interface
Rotas existentes preservadas: hub, squad, tactics, table, fixtures, match, finance, news, save, live, transfers, copa, regionais, academy, libertadores, board e fired.

Nova navegação inferior:
- Início: hub
- Elenco: squad, tactics e academy
- Competições: table, fixtures, copa, regionais e libertadores
- Mercado: transfers
- Clube: finance, board, news e save

A central agora prioriza partida e pendências, em vez de mostrar detalhes técnicos extensos de personalidade, histórico e finanças. A área Clube concentra esses detalhes. O motor de simulação e o formato do save não foram alterados nesta etapa.

## Histórico de validação do PR #7
- A primeira execução detectou testes desatualizados que ainda exigiam informações estratégicas no hub antigo e uma asserção E2E inadequada para a tela Clube.
- O código foi ajustado para manter projeto esportivo e perfil do treinador na tela Clube.
- Os testes foram atualizados para verificar a nova divisão de responsabilidades.
- A execução mais recente conhecida é run 47522595821. Consultar seu estado antes de qualquer conclusão. Não assumir que os testes passaram.

## Próxima tarefa
1. Consultar PR #7 e run 47522721998 (ou a execução mais recente que o substituir).
2. Se houver falha, ler logs do job e corrigir na mesma branch; não desativar testes.
3. Confirmar E2E em 390px e 1440px, suíte funcional e stress.
4. Integrar PR #7 somente com Quality Gate verde.
5. Atualizar esta passagem com SHA de merge e resultados reais.
6. Próxima fase técnica recomendada: especificar calendário unificado e a interação entre Brasileirão, copas, descanso e fadiga. Não expandir Série C/D antes de aprovar o formato do calendário.

## Regras para quem assumir
- Ler PROJECT_CONTEXT.md, docs/ROADMAP.md, docs/UX_REFERENCE.md e este arquivo.
- Consultar estado atual de main, branches, PRs e Actions; esta nota pode ficar desatualizada.
- Não alterar main diretamente.
- Não tratar proposta como decisão aprovada além das direções explicitamente aprovadas.
- Não remover sistemas/regras sem mapear dependências e migrações.
- Não declarar testes aprovados sem execução/consulta correspondente.
- Ao terminar, atualizar este arquivo com commit/PR, arquivos, testes e próxima ação.

## Registro
| Data | Branch/PR | Entrega | Validação |
|---|---|---|---|
| 2026-12-05 | PR #6 | Contexto central, roadmap, handoff, README e referência de UX | Integrado; Quality Gate completo verde |
| 2026-12-05 | PR #7 | Navegação casual em cinco áreas e Central simplificada | Quality Gate em andamento; consultar run 47522721998 |