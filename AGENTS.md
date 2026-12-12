# BR Foot — início de cada sessão

1. Leia PROJECT_CONTEXT.md, docs/ROADMAP.md e docs/HANDOFF.md nesta ordem. Para interface, consulte docs/UX_REFERENCE.md. Para agenda, consulte docs/CALENDARIO.md na branch correspondente.
2. Confira git status, main remota, PRs abertos, bases, commits e GitHub Actions. Reconcilie registros antigos com o código. Se um PR já cobre a tarefa, continue da sua ponta ou da integração que o contém.
3. Execute a primeira tarefa aberta da versão prioritária até concluir uma entrega verificável. Prossiga autonomamente nas decisões técnicas aprovadas. Consulte o usuário para decisões relevantes de produto ainda abertas, ações irreversíveis ou bloqueios concretos.
4. Use branches feature/*, fix/* ou docs/* e PRs. Preserve alterações locais, compatibilidade de saves e histórico. Preserve as regras de longevidade dos atletas. Mantenha a navegação simples e as opções avançadas facultativas.
5. Mantenha o JavaScript de index.html idêntico a src/game.js. Rode npm test, testes específicos e o E2E do navegador para mudanças de jogo. Confira o Quality Gate completo sobre o SHA a integrar, inclusive stress. Registre falhas, pendências e testes físicos separadamente.
6. Atualize o handoff na mesma entrega com branch, revisão testada, PRs, evidências, pendências e próximo passo executável. Atualize o roadmap quando uma etapa mudar e o contexto quando uma regra mudar. Só marque uma versão lançada após confirmar a publicação. Preserve a privacidade do repositório e dos saves.
