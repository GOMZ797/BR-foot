# BR Foot — retomada

## Estado vigente
- Código oficial https://github.com/GOMZ797/BR-foot
- Site privado https://br-foot-xr.enchantingpatch32.chatgpt.site/
- Consulte o último commit de main e o Quality Gate antes de continuar. A publicação deve corresponder ao index.html de main.
- O grafo anterior pode estar desatualizado. Este arquivo e o código prevalecem.

## Partidas e interface
- O motor compartilha a resolução de chances entre simulação rápida e ao vivo. A posse alterna por ações e a criação depende de força, tática e posicionamento.
- Treinadores podem reagir ao placar, à pressão e às mudanças do adversário em momentos definidos. O painel da partida mostra a resposta e o motivo.
- O campo usa deslocamentos independentes por função, eventos em etapas e pausa no intervalo. A velocidade pode ser ajustada durante a partida.
- Início, elenco e partida receberam composição visual própria, informações progressivas e indicadores gráficos de energia.
- Edite src/game.js e src/matchday.css. Execute npm run sync:html para atualizar o HTML distribuível e npm run check para conferir o JavaScript incorporado.

## Verificação
- tests/matchday-balance.js cobre confrontos equilibrados e de forças distintas nas duas modalidades.
- tests/matchday-visual.js cobre ritmo, movimentos independentes, eventos, intervalo e respostas táticas.
- O Quality Gate também executa regressão, stress, Chromium e WebKit. Teste em viewport XR não substitui iPhone físico.
- Preserve saves existentes. O formato continua v15.

## Publicação
1. Trabalhe em branch e abra PR. Confira todos os jobs do Quality Gate.
2. Após merge, copie o index.html de main para dist/index.html no repositório do Site, preservando .openai/hosting.json.
3. Publique como privado no mesmo endereço e mantenha as permissões atuais. Confirme succeeded e teste o link.
4. Atualize este arquivo com o SHA de main, PR e SHA do Site após a publicação.

## Limites
O campo é uma representação tática 2D orientada por eventos. Regulamentos e escudos ainda têm simplificações documentadas no código.
