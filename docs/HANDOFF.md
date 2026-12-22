# BR Foot — estado atual

## Retomar
Leia AGENTS.md e consulte graphify-out/GRAPH_REPORT.md ou graph.json. Confirme a função em src/game.js. Confira a ponta da main e PRs abertos. O código prevalece sobre este resumo.

## Última entrega
V6 integrada no PR #37, merge bdbd078f47aca6e2103b19b2a0543c661db58fcb. Central reconstruída com próxima partida, campo do XI, classificação e prioridades. Navegação por áreas com acesso direto às seções e contexto por tela. HTML autocontido. Saves e motor preservados.

Quality Gate do último commit aprovado nos quatro grupos. Evidência https://github.com/GOMZ797/BR-foot/actions/runs/50975943920 . WebKit e Chromium emulados. iPhone físico ainda depende de validação do usuário.

## Publicação confirmada
- Jogo https://br-foot-xr.enchantingpatch32.chatgpt.site — deploy succeeded, fonte do Site aa75e1990710a321ebac97f44a462bbd1d92bb92.
- Grafo https://br-foot-grafo-consulta.enchantingpatch32.chatgpt.site — deploy succeeded, fonte do Site a652e8e05bdb018eacc7db9a63312e5a5d70ccdc.
- Graphify V6: 330 nós, 1081 conexões, 15 comunidades. Snapshot de src/game.js.

## Próxima ação
Validar no iPhone a central, Áreas, navegação por toque e retorno ao save. Registrar rota e reprodução de qualquer falha. Na próxima entrega sincronizar src/game.js e index.html, executar testes, reconstruir o grafo e substituir este handoff. Conferir o SHA efetivamente publicado e registrar o resultado.

## Reversão
Reverter o PR de código e republicar o commit anterior no mesmo Site. Preservar localStorage e backups. Nunca presumir acesso a outro chat ou aos saves locais.
