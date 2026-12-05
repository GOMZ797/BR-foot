# Brasil Manager 26

Simulador de gestão de futebol brasileiro, desenvolvido em HTML e JavaScript.

## Versão de referência

**v10.0.0** · Release de 4 de dezembro de 2026

O pacote de desenvolvimento inclui:
- Jogo executável em navegador por meio de `index.html`
- Espelho do motor em `src/game.js`
- Testes automatizados de regressão, partidas ao vivo, carreiras longas, clubes, cenários, finanças e migração de saves
- Histórico de versões anteriores em `archive/`
- Relatório de auditoria em `docs/QA-REPORT.md`

## Rodar localmente

Requer Node.js 22 ou superior.

```bash
npm test
```

Para abrir o jogo, basta abrir `index.html` em um navegador moderno.

## Qualidade da v10

A auditoria automatizada da release v10 registrou:
- 59 verificações de navegador aprovadas
- 15 temporadas completas em regressão
- Duas carreiras de 10 temporadas
- 100 partidas controladas ao vivo
- 9 migrações de saves históricos
- Testes financeiros por 36 meses para 60 clubes

Consulte `docs/QA-REPORT.md` para escopo, resultados e limitações. Os testes não provam ausência absoluta de bugs; ainda falta validação manual em aparelhos físicos e navegadores adicionais.

## Organização de desenvolvimento

A branch `main` deve permanecer estável. Novas funcionalidades e correções devem entrar em branches próprias, passar pelo conjunto de testes e só então ser integradas.

Não adicionar saves pessoais, dados de navegador, tokens ou credenciais. O projeto não declara licença open-source neste momento.

## Status do repositório

O pacote local v10 já está organizado e versionado. A publicação integral dos arquivos do jogo e da suíte de testes neste repositório ainda está pendente; este README documenta o projeto e a release de referência, mas não significa que os fontes já estejam todos publicados aqui.
