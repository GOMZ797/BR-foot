# Repositório oficial do Brasil Manager 26

O repositório oficial do jogo é:

- https://github.com/GOMZ797/BR-foot
- Branch estável: `main`
- Desenvolvimento de novas funcionalidades: branches `feature/*` e `fix/*`
- Quality Gate: `.github/workflows/quality.yml`

O projeto PULSO está em outro repositório e não faz parte deste jogo. Nenhum arquivo ou histórico do PULSO deve ser copiado para cá.

## Publicação e desenvolvimento

1. O código jogável fica em `index.html`.
2. O espelho legível fica em `src/game.js`.
3. Sempre sincronizar os dois arquivos. `npm run check` valida a integridade.
4. Executar `npm test` antes de integrar alterações.
5. Não sobrescrever versões anteriores em `archive/`; registrar novas versões no changelog e em tags.

A visibilidade atual do repositório é definida nas configurações do GitHub e pode ser alterada pelo proprietário. Não incluir saves pessoais, tokens, credenciais ou dados do navegador.
