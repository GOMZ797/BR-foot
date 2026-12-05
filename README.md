# BR Foot | Brasil Manager 26

Jogo de carreira e gestão de futebol brasileiro em um único HTML. Versão estável declarada: **v13.0.0**.

## Jogar
- **Abertura no navegador: pendente.** O link de prévia HTML externo não consegue acessar o repositório privado, por isso pode exibir tela branca.
- O link do GitHub permite visualizar o código, mas não executa o jogo como uma página hospedada.
- Não tornar o repositório público nem publicar o HTML em outro local sem autorização explícita.
- Próximo passo: preparar uma distribuição HTML acessível sem expor o repositório privado, ou pedir autorização para publicar somente uma cópia do arquivo de jogo em hospedagem separada.

## Conteúdo
Brasileirão A/B, Copa do Brasil, Libertadores simplificada, cinco regionais, mercado, finanças, diretoria, base de jovens, partidas ao vivo e carreira longa.

## Projeto
- `index.html`: jogo distribuível e autocontido.
- `src/game.js`: espelho do JavaScript incorporado; deve ser idêntico.
- `tests/`: suíte funcional, simulações, stress, migração e Chromium E2E.
- `PROJECT_CONTEXT.md`, `docs/HANDOFF.md`, `docs/ROADMAP.md`: continuidade atual; substituir o estado em cada sessão em vez de acrescentar diários.

## Testes
Requer Node.js 22 para execução local:
```bash
npm test
npm run test:browser
npm run test:lineup-stress
npm run test:match-stress
npm run test:combination-matrix
```

O Quality Gate oficial possui três jobs: funcional/simulação, Chromium E2E e stress. Para iPhone XR, os testes de navegador emulam 414×896 e 896×414 CSS px com DPR 2. Isso não substitui teste em Safari real.

## Desenvolvimento
`main` permanece estável. Trabalhar em branches `feature/*` ou `fix/*`, revisar o diff e só integrar após Quality Gate. Não incluir credenciais, tokens ou saves pessoais.
