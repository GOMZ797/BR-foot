# BR Foot — retomada

## Estado publicado
- Código oficial https://github.com/GOMZ797/BR-foot
- Site privado https://br-foot-xr.enchantingpatch32.chatgpt.site/
- PR #47 e #48 integrados. Último merge de runtime #48 `f92280c2dea0e803f0b12f28f4a1d6f03c8d6faa`.
- Site publicado com sucesso no commit `1104fbada365846fc72816464c5986b883f42d48`, acesso do proprietário preservado.
- Quality Gate aprovado nos quatro jobs do PR #48, incluindo Chromium, WebKit XR e 200 mil partidas de stress.
- O teste temporário no site confirmou abertura da partida. Nenhum save existente foi apagado.

## Experiência atual
- Posse com progressão e chances compartilhadas entre simulação rápida e ao vivo. Movimentos por função, pressão de dois jogadores, cobertura e velocidades individuais.
- Campo 2.5D com articulação, biotipo aproximado e uniformes por clube. Legenda e barra usam as cores dos uniformes escolhidos.
- Entrosamento persistente por escalação, desgaste por calendário, lesões e ajuste de força na virada da temporada.
- Notícias de resultados, tática, lesões e mercado. Reações fictícias ligadas a resultados e clássicos. 384 ilustrações editoriais locais e fotografias ilustrativas existentes.
- Temas por tipo de competição e contraste de seleção em menus.

## Fontes e validação
- Editar `src/match-world.js`, `src/match-world.css` e, quando necessário, `scripts/world-assemble.cjs`. A experiência anterior fica em `src/experience.js` e `src/experience.css`.
- Rodar `npm run sync:html` para gerar `src/game.js` e `index.html`. O montador preserva a fonte anterior e injeta blocos identificados.
- Rodar `npm run check`, `node tests/world.cjs` e o Quality Gate no PR. Preservar saves v15.
- Próxima publicação usa o index.html integrado no mesmo Site privado, com acesso inalterado. Registrar os SHAs após publicar.

## Limites
Campo em canvas 2.5D, sem física 3D completa. Uniformes alternativos têm cobertura parcial. Notícias e reações são ficcionais, com ilustrações locais. Regulamentos simplificados. WebKit emulado não substitui teste em iPhone físico.

## Retomada
Conferir main e PRs abertos. Usar docs/CONTEXT_INDEX.md ou `node scripts/context-index.cjs partidas` para localizar a tarefa. Consultar documentação adicional por necessidade, trabalhar em branch e integrar após os testes. O grafo Graphify anterior está desatualizado; o índice modular é verificável com `--check`. O [mapa de conhecimento](KNOWLEDGE_GRAPH.md) reúne nove nós fixos, com rotas e orçamento de consulta, sem dependência do Graphify.

## Trabalho pendente
- A branch `feat/world-steering-duels` contém a proposta de aceleração, marcação individual e duelos de posse (commit b014d11). Os testes locais de movimento, mundo, equilíbrio e apresentação passaram em uma sessão anterior. Ainda não integrada, não publicada. A próxima etapa de jogo é revisar a branch, atualizar o índice, abrir PR, validar o Quality Gate completo e publicar somente após aprovação dos testes.
- Graphify web: login e autorização restrita à central BR Foot concluídos, porém a cota gratuita permanece ocupada (250 páginas); a UI bloqueia outro grafo personalizado e não encontra BR Foot. Grafo existente preservado. Não compartilhar páginas do trabalho, nem tratar espelhamento como ativo. Próximo passo de memória: liberar capacidade por via suportada e espelhar os nove nós fixos; não bloqueia desenvolvimento pelo índice GitHub.
- Entrega de memória: mapa conceitual e política de orçamento em docs/KNOWLEDGE_GRAPH.md. Somente documentação; nenhum runtime ou Site alterado. Testes de jogo NÃO EXECUTADOS nesta etapa.
