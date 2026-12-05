# BR Foot | Brasil Manager 26

Simulador de carreira/gestão de futebol brasileiro em HTML, CSS e JavaScript. Release estável declarada: **v13.0.0**.

## Abrir o jogo
Abra `index.html` em um navegador moderno. O jogo roda localmente, sem servidor e sem dependências de runtime.

## Estrutura
- `index.html`: jogo executável.
- `src/game.js`: espelho legível da lógica. Deve permanecer idêntico ao script do HTML.
- `tests/`: testes funcionais, simulação, stress, migração e Chromium E2E.
- `archive/`: versões anteriores para histórico e compatibilidade.
- `PROJECT_CONTEXT.md`, `docs/HANDOFF.md` e `docs/ROADMAP.md`: contexto atual e próxima tarefa. Atualizar por substituição, sem acumular relatórios.

## Testes locais
Requer Node.js 22 ou superior:

```bash
npm test
npm run test:browser
npm run test:lineup-stress
npm run test:match-stress
```

O Quality Gate do GitHub executa três jobs: suíte funcional/simulação, navegador Chromium e stress repetido. O job de stress adicional executa 1 milhão de decisões de escalação em cada uma de duas sementes e 100 mil partidas completas em cada uma de duas sementes. Execução em CPU, sem dependência de GPU.

Para o E2E local, instale `requirements-e2e.txt`, inicie Chromium com remote debugging na porta `9222` e rode `python tests/browser-e2e.py`.

## Produto e preservação
Competições: Brasileirão A/B, Copa do Brasil, Libertadores e cinco copas macro-regionais. Há mercado, finanças, diretoria, partidas ao vivo e base anual. Jogadores não se aposentam automaticamente e atributos técnicos não regridem por idade.

`main` deve permanecer estável. Mudanças entram em branches `feature/*` ou `fix/*`, passam pelo Quality Gate e só então são integradas. Nunca incluir credenciais, tokens ou saves pessoais no repositório.
