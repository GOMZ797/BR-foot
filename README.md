# BR Foot | Brasil Manager 26

Jogo de carreira e gestão de futebol brasileiro em um único HTML. Versão de desenvolvimento contínuo.

## Jogar

Abra uma cópia de `index.html` em um navegador. Se o navegador bloquear arquivos locais, execute `python3 -m http.server 3000 --bind 127.0.0.1` no checkout e abra `/index.html` no servidor local. O jogo é autocontido. Para retomar uma carreira, use a mesma origem ou exporte e importe o backup JSON.

## Gestão do elenco

Em Elenco, escolha Força máxima, Equilibrada, Rotação ou Desenvolvimento. Para recalcular os titulares em cada data, use a seleção automática. Aplicar uma sugestão fixa o XI salvo.

## Mercado da v15 em desenvolvimento

Em Mercado → Alvos, durante a janela, procure jogadores elegíveis para empréstimo. O clube recebe o atleta até o fim da temporada e paga metade do salário. Em Contratos, exerça a opção de compra antes da virada ou aguarde a devolução automática.

Em Mercado → Propostas, compare os compradores de cada jogador. **Negociar** permite pedir um valor em milhões, como `5,25`. Se o clube concordar, a proposta revisada fica salva até você decidir ou a janela terminar. Se recusar, as ofertas dos outros clubes continuam disponíveis. **Aceitar** pede confirmação antes de vender e encerrar as demais ofertas por aquele atleta.

A primeira janela abre após a rodada 10. A rodada 35 substitui as propostas e a 38 encerra as negociações.

## Conteúdo
Brasileirão A/B, Copa do Brasil, Libertadores simplificada, estaduais por UF com formato adaptado, mercado, finanças, diretoria, base de jovens, partidas ao vivo e carreira longa.

## Projeto
- `index.html`: jogo distribuível e autocontido.
- `src/game.js`: fonte do JavaScript incorporado.
- `src/experience.js` e `src/experience.css`: apresentação de partidas, mercado e notícias.
- `src/match-world.js` e `src/match-world.css`: campo, uniformes, redação e temas.
- `src/matchday.css`: estilos base. Após editar as fontes, execute `npm run sync:html`.
- `tests/`: suíte funcional, simulações, stress, migração, Chromium e WebKit E2E.
- `docs/HANDOFF.md`: estado atual. `docs/CONTEXT_INDEX.md`: rotas de consulta por assunto; `node scripts/context-index.cjs partidas` mostra somente os símbolos necessários. Atualizar contexto e roadmap quando mudarem.

## Testes
Requer Node.js 22 ou superior:
```bash
npm test
node tests/market-windows.js
npm run test:lineup-stress
npm run test:match-stress
npm run test:combination-matrix
```

Para o E2E, instale `requirements-e2e.txt` em um ambiente virtual Python e inicie o Chromium headless com um perfil descartável. O runner usa CDP em `http://127.0.0.1:9222`. Quando essa porta for reservada, use outra porta livre no Chromium e informe o endereço em `BR_FOOT_CDP_URL` ao executar `npm run test:browser` com o ambiente virtual ativo.

O Quality Gate oficial possui quatro jobs: funcional/simulação, Chromium E2E, WebKit e stress. Para iPhone XR, os testes de navegador emulam 414×896 e 896×414 CSS px com DPR 2. Isso não substitui teste em Safari real.

## Desenvolvimento
`main` permanece estável. Trabalhar em branches `feature/*` ou `fix/*`, revisar o diff e só integrar após Quality Gate. Não incluir credenciais, tokens ou saves pessoais.
