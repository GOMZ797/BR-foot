# BR Foot — retomada

## Estado publicado
- Código oficial https://github.com/GOMZ797/BR-foot
- Site privado https://br-foot-xr.enchantingpatch32.chatgpt.site/
- PR #47 e #48 integrados. Main no merge de #48 `f92280c2dea0e803f0b12f28f4a1d6f03c8d6faa`.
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
Ler PROJECT_CONTEXT.md e docs/ROADMAP.md, conferir main e PRs abertos. Trabalhar em branch e integrar após os testes. O grafo antigo pode estar desatualizado. Código e este handoff prevalecem.
