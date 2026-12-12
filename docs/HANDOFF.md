# BR Foot | Handoff atual

Atualizado em 12/12/2026.

## Estado

A branch `feature/integrar-entregas-br-foot` reúne a main `8d58c66` e a ponta `9c9e691` da sequência de PRs #12, #14 e #15. A entrega inclui sugestão e persistência do XI, alertas de desgaste e lesões, layout e backup mobile, controles ao vivo e equilíbrio tático. O último Quality Gate consultado na main foi o run `47525258688`, concluído com sucesso.

## Validação local da integração

- Node.js 24: `npm test` passou, incluindo migrações, simulação e calibração tática. A checagem de paridade do JavaScript incorporado também passou.
- Chromium: 165 verificações E2E passaram, sem exceções ou erros no console. As dimensões emuladas incluem iPhone XR em retrato e paisagem.
- O runner aceita `BR_FOOT_CDP_URL` para usar uma porta de teste dedicada. O CI abre o Chrome com um perfil temporário.

## Conversão mobile
O jogo já é uma aplicação HTML autocontida, sem scripts ou assets externos. Foram preservados o motor, clubes, competições, navegação, saves e fluxos existentes.

A revisão mobile considerou:
- iPhone XR em 414×896 CSS px, DPR 2, retrato.
- Paisagem em 896×414 CSS px, DPR 2.
- `viewport-fit=cover`, safe-area do iOS, altura dinâmica, scroll e navegação inferior.
- Fonte de inputs em 16px para evitar zoom automático em campos.
- Botões, abas e controles secundários com altura mínima de 44px.
- Espaço inferior para a navegação fixa não encobrir conteúdo.

## Aceite pendente

Confirmar o Quality Gate da integração no GitHub. Em um iPhone XR físico, verificar início de carreira, escalação, partida ao vivo e retomada do save após fechar e reabrir o Safari. Para distribuir o HTML, usar uma origem de acesso autorizada e estável. Exportar backup JSON antes de trocar de origem.

A branch `feature/agenda-compacta` implementa o [calendário unificado](CALENDARIO.md) com seis rodadas de liga às quartas. O teste `node tests/calendar.js` cobre temporadas A/B, descanso, retomada e virada de save legado. O Chromium passou em 168 verificações. Avaliar a rotação em carreiras prolongadas e definir o tratamento de adiamentos. Série C/D, estaduais e mudanças de formato das copas seguem como decisões separadas.

## Calibração do duelo tático · 11/12/2026

Branch `feature/duelo-tatico-balanceado` sobre `feature/live-match-substitution-ux` (PR #14). A versão jogável está em `index.html`. O teste reproduzível é `npm run test:balance`.

Duas séries de 2.000 partidas por cenário, alternando o mando, totalizam 108.000 jogos rápidos. Em 4.000 jogos por cenário, o 71 venceu 531 em equilíbrio, 237 com pressão contra jogo direto, 974 com jogo direto contra pressão e 1.326 com o mesmo encaixe mais onze titulares repetidos e treinador tático 84 contra 62. O 85 venceu 1.565 nesse último cenário. A matriz mantém os estilos fixos. Nos dois lotes de 1.000 pares ao vivo, a reação do treinador do 71 partindo de um encaixe ruim rendeu +0,095 e +0,087 ponto por partida. Conferida a posse em 374.056 minutos simulados. Reproduzir com a semente padrão e com `BALANCE_SEED=294846977 npm run test:balance`. Os resultados medem o modelo do jogo.

O modo rápido e o ao vivo compartilham a decisão de posse, finalização e conversão em jogo corrido. Os modos ainda diferem em substituições, arbitragem e clima. O entrosamento usa a quantidade de titulares repetidos da última partida. Verificar a experiência no Safari do iPhone XR antes de fechar o aceite de interface.
