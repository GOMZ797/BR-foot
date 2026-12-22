# BR Foot — estado atual

## Retomar
Leia AGENTS.md, consulte graphify-out/GRAPH_REPORT.md ou graph.json e confirme a função em src/game.js. O código e os testes prevalecem sobre este resumo. Confira a ponta da main e PRs abertos antes de editar.

## Entrega · espaço de trabalho V6
Base anterior: main 354ffa7 (V5 e índice Graphify). Esta entrega reorganiza a navegação da carreira por áreas, adiciona acesso direto a todas as seções, reconstrói a central com partida, campo do XI, classificação e prioridades. As telas de área ganham contexto e navegação própria. O HTML continua autocontido para Safari. Nenhuma alteração no formato dos saves ou na simulação.
 
## Validação
Execute npm test, npm run test:browser com Chrome CDP e o workflow Quality Gate. O grafo cobre src/game.js e foi reconstruído com graphifyy 0.9.132. Confira o resultado do PR e o SHA efetivamente publicado no Site privado antes de declarar implantação concluída. Emulação não substitui teste em iPhone físico.

## Acesso
- Jogo privado https://br-foot-xr.enchantingpatch32.chatgpt.site
- Grafo privado https://br-foot-grafo-consulta.enchantingpatch32.chatgpt.site
- Repositório https://github.com/GOMZ797/BR-foot

## Próxima ação
Validar a central e a navegação em retrato e paisagem no link privado. Registrar falhas com rota e largura. Antes da próxima entrega, sincronizar src/game.js com index.html, reconstruir o grafo e substituir este handoff. Preservar saves existentes.

## Reversão
Reverter o PR da V6 e republicar o commit anterior no mesmo Site. Não limpar localStorage. O usuário autorizou atualizar o link privado para a versão validada.
