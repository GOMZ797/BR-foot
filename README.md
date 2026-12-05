# Brasil Manager 26

Simulador de gestão de futebol brasileiro em HTML/JavaScript, atualmente na release **v13.0.0**.

## Abrir o jogo

Abra `index.html` em um navegador moderno. O jogo é executado localmente, sem servidor e sem dependências de runtime.

## Continuidade entre chats

Comece por [CONTINUITY.md](CONTINUITY.md). Ele é a fonte de retomada do estado, decisões, testes e próxima tarefa. Siga [AGENTS.md](AGENTS.md) e consulte:
- [Visão do produto](docs/PRODUCT_VISION.md)
- [Arquitetura de experiência](docs/UX_ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Referência de sistemas do FC 26](docs/EA_FC26_REFERENCE.md)

**Prompt para qualquer novo chat:** "Leia o CONTINUITY.md do BR Foot, confira o estado atual do GitHub e continue da próxima ação registrada. Preserve as decisões aprovadas, teste as alterações e atualize a continuidade ao encerrar."

Para retomar o desenvolvimento em qualquer conversa, comece por [CONTINUITY.md](CONTINUITY.md). Ele reúne o estado confirmado, decisões, regras do produto, trabalho em andamento e a próxima tarefa. As instruções gerais estão em [AGENTS.md](AGENTS.md), com a visão em [docs/PRODUCT_VISION.md](docs/PRODUCT_VISION.md) e o roadmap em [docs/ROADMAP.md](docs/ROADMAP.md).

**Prompt de retomada:** "Leia o CONTINUITY.md deste repositório, confira o estado atual do GitHub e continue da próxima ação registrada. Atualize a continuidade ao encerrar."

## Estrutura

- `index.html`: versão jogável e distribuível, com o código incorporado.
- `src/game.js`: espelho legível do JavaScript da versão jogável.
- `tests/`: testes de regressão, partidas ao vivo, longevidade, clubes, cenários, finanças e migração de saves.
- Competições: Brasileirão A/B, Copa do Brasil, Libertadores e cinco copas macro-regionais com os 40 clubes das duas divisões. O histórico de campeões regionais permanece no save.
- Base: revelação anual orientada pela carência do elenco, com potencial estimado, confiança de observação e evolução limitada pelo teto individual.
- Regra de carreira: jogadores não se aposentam e seus atributos técnicos não sofrem regressão por idade.
- `archive/`: versões anteriores preservadas para histórico e testes de compatibilidade.
- `.github/workflows/quality.yml`: executa automaticamente `npm test` em pushes e pull requests para `main`.

`npm run check` verifica sintaxe e garante que o código incorporado em `index.html` é idêntico a `src/game.js`.

## Testes locais

Requer Node.js 22 ou superior:

```bash
npm test
```

A bateria inclui simulações completas de temporadas, stress de carreira prolongada, partidas ao vivo, matriz de clubes, Copa do Brasil (39 jogos em seis fases), cinco copas regionais (218 jogos ao todo), promoção e dispensa de jovens, migração de saves e testes de finanças/eventos. Os testes usam sementes determinísticas quando apropriado para permitir repetição.

### Teste visual de navegador

O teste de interface usa Chromium com remote debugging na porta `9222` e Python:

```bash
python -m pip install -r requirements-e2e.txt
chromium --headless --no-sandbox --disable-gpu --remote-debugging-port=9222 --user-data-dir=/tmp/bm26-chrome about:blank
python tests/browser-e2e.py
```

Esse teste cobre o fluxo de carreira, telas centrais, ações táticas, empréstimo, save/load, partida ao vivo, substituições, intervalo, segundo tempo, fim de temporada e layout móvel/desktop. Ele grava uma captura local em `tests/artifacts/`.

## Controle de versões

`main` deve permanecer sempre estável. Mudanças futuras entram em branches `feature/*` ou `fix/*`, passam pelo Quality Gate e só depois são integradas. Não sobrescrever releases anteriores: criar tags/releases versionadas.

## Privacidade e propriedade

A visibilidade pode permanecer pública durante a importação inicial e ser alterada para privada depois. Não incluir saves pessoais, dados de navegador, tokens ou credenciais. Não foi adicionada licença open-source.
