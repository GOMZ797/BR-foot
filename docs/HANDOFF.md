# BR Foot | Handoff atual

Atualizado em 05/12/2026. Documento de estado; substituir este conteúdo a cada sessão, sem anexar novos diários.

## Onde estamos
- Repositório: https://github.com/GOMZ797/BR-foot
- Estável: `main`, commit conhecido `8d58c668a7a6211d3a91bc9437ec0019905f183d`.
- Em andamento: [PR #12](https://github.com/GOMZ797/BR-foot/pull/12), branch `feature/lineup-suggestion-and-fatigue-alerts`.
- Versão estável declarada: v13.0.0.
- Próximo objetivo: terminar validação da escalação inteligente e liberar o jogo para teste do usuário.

## Entrega do PR #12
A tela Elenco sugere onze titulares, exibe posição/overall/desgaste e contagem de lesionados, permite salvar o XI, respeita a escalação salva quando válida, substitui automaticamente titulares indisponíveis e permite voltar à seleção automática. Desgaste alto é alerta, não bloqueio. O jogo ainda não possui suspensão acumulada.

## Correção desta sessão
- Corrigida a tela Elenco para detectar uma escalação salva mesmo quando sua formação não corresponde mais à formação atual.
- Quando a formação muda, o jogo apresenta uma mensagem explícita e mostra a seleção segura para a formação atual.
- `src/game.js` e o script embutido em `index.html` foram mantidos idênticos.
- Adicionado teste E2E para troca de formação, fallback e salvamento do novo XI.
- Adicionada asserção de regressão para exigir o aviso da tela.
- Código alterado na branch do PR; consultar o HEAD atual diretamente no GitHub antes de qualquer nova alteração.

## Validação
- O PR registra execução direta anterior de 2.000.000 decisões de escalação e 200.000 partidas completas, em duas sementes para cada bateria. Esses números são evidência anterior à correção desta sessão, não uma nova execução.
- Verificação direta desta revisão: sintaxe JavaScript de `src/game.js`, script embutido e `tests/regression.js` compilou sem erros; script embutido e fonte são idênticos.
- Teste isolado das funções reais `pickLineup` e `scrSquad`: mudança de formação exibiu o aviso correto, fallback produziu 11 atletas distintos e aptos, e titular lesionado acionou o aviso de indisponibilidade.
- O novo bloco Python do Chromium E2E passou na checagem de sintaxe; o Chromium completo ainda não foi executado nesta sessão.
- O PR continua `mergeable=false`; comparação com a base mostra a branch 1 commit atrás da `main`. O repositório informa `allow_update_branch=false`.
- Não há workflow runs nem status checks no HEAD atual consultado. O workflow oferece `workflow_dispatch`, mas o conector disponível não expõe a ação de disparo manual.
- Os 2 milhões de decisões e 200 mil partidas registrados no PR são anteriores a esta correção. Repetir as quatro execuções no Quality Gate final.
- Exigir os três jobs verdes: funcional/simulação, Chromium E2E e stress. Não fazer merge com checks ausentes, pendentes ou de SHA anterior.

## Próxima ação exata
1. Resolver a divergência de um commit com `main`. A configuração do repositório não permite atualização automática da branch. Não forçar o merge nem descartar commits; sincronizar pelo GitHub com um merge/rebase explícito ou recriar a branch/PR a partir da main atual, preservando os 13 arquivos alterados.
2. Recalcular o estado do PR e exigir `mergeable=true`.
3. Executar manualmente `Actions → Quality Gate → Run workflow` escolhendo a branch final. O workflow já aceita `workflow_dispatch`; a integração atual não oferece essa ação.
4. Confirmar os três jobs verdes no mesmo SHA: funcional/simulação, Chromium E2E e stress com as quatro sementes.
5. Só então integrar, conferir a nova `main` e liberar o `index.html` para o usuário testar.
6. Depois do teste manual, continuar a auditoria da Central/Elenco. Calendário unificado permanece depois dessa estabilização.

## Regras para a próxima sessão
Ler este arquivo, `PROJECT_CONTEXT.md`, `docs/ROADMAP.md` e `docs/UX_REFERENCE.md`. Consultar GitHub novamente; não confiar em SHA ou status deste texto se o repositório tiver avançado. Trabalhar em branch, atualizar os arquivos de contexto por substituição e encerrar com resultado de testes, riscos e próxima ação. Não registrar segredos.
