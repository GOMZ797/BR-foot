# BR Foot — retomada

## Estado
- [Repositório](https://github.com/GOMZ797/BR-foot). #51 integrado na main em a7315e1210150a5a67542f37f1b8b461aee94b0f (Quality Gate 51351011783 aprovado para b2ee178). Mapa em [KNOWLEDGE_GRAPH.md](KNOWLEDGE_GRAPH.md), rota partidas. Graphify externo sem sincronização por limite da conta.
- [PR #52](https://github.com/GOMZ797/BR-foot/pull/52) parte de 3a165d1 e incorpora essa main. Conferir estado e Actions na ponta do PR antes de integrar. Reverter o merge do #52 para desfazer o lote. Sem mudança no formato de saves v15.
- [Site privado](https://br-foot-xr.enchantingpatch32.chatgpt.site/) — última publicação registrada 1104fbada365846fc72816464c5986b883f42d48. Este lote não foi publicado.

## Partidas
- src/match-world.js compartilha matchMinute entre rápido e ao vivo. A partir de 55 de progressão, criação contra cobertura altera retenção salvo após chute. O duelo é coletivo. A animação não sorteia outro resultado.
- Aceleração por ritmo, frenagem, marcações exclusivas pelo lado do gol, pressão curta na disputa e segundo defensor cobrindo por dentro. Limite de passo 100 ms. A posição visual ainda não determina o contato.
- Editar a fonte modular, rodar npm run sync:html e node scripts/context-index.cjs --check. Índice inclui marcação, condução e tests/world-motion.cjs.
- Nesta revisão em V8 com arquivos em memória, índice --write/--check e teste de movimento (300 quadros, aceleração, marcação e duelos) passaram. Clone bloqueado pela rede. npm test e navegador locais, iPhone físico e publicação NÃO EXECUTADOS. Conferir Quality Gate completo no SHA final, inclusive stress e navegadores.
- Próxima ação após CI verde — observar inversões de posse em campo nos dois sentidos e validar se a cobertura mantém distância do primeiro marcador. Publicação exige autorização separada.
