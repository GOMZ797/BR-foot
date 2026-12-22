# BR Foot — retomada

## Estado
- Código oficial https://github.com/GOMZ797/BR-foot
- Site privado https://br-foot-xr.enchantingpatch32.chatgpt.site/
- Consulte main e o Quality Gate para a versão integrada. A publicação deve usar o index.html de main.
- O grafo anterior pode estar desatualizado. Código e este handoff prevalecem.

## Experiência
- Campo em perspectiva 2.5D com atletas desenhados, bola e movimentos ligados ao motor tático.
- Gols de outros jogos da data aparecem no minuto correspondente. Os resultados são os mesmos registrados ao concluir a rodada.
- Tabela mostra cor e nome da zona em cada linha. Vagas continentais são indicativas.
- Notícias usam imagens ilustrativas locais. Marcas gráficas das competições são originais.
- Mercado mostra impacto imediato da oferta e salário antes de confirmar. Finanças começam com caixa e saldo mensal.
- Arte original do campo brasileiro e paleta azul, turquesa e magenta na interface.

## Fontes e testes
- Editar src/experience.js, src/experience.css e as fontes de arte em src/cover-art.b64 e src/news-images.json.
- Executar npm run sync:html para montar src/game.js e index.html. O código base continua em src/game.js fora do bloco gerado.
- Executar npm run check e node tests/experience.cjs. O Quality Gate cobre funcional, stress, Chromium e WebKit XR.
- Preservar saves v15. WebKit emulado não substitui iPhone físico.

## Publicação vigente
- PR #45 integrado em 75dad36eb786c0c27953c2d2e7bfd911ba5744cc.
- Site privado publicado com sucesso a partir do index.html integrado. Commit do repositório do Site: 276909cc126a5e95833e2cc842e079772b2e711a.
- Endereço e acesso do proprietário preservados: https://br-foot-xr.enchantingpatch32.chatgpt.site/
- Quality Gate aprovado nos quatro jobs, incluindo WebKit XR e stress de 200 mil partidas.
- Verificação no site publicado abriu a classificação e o campo ao vivo em teste temporário. Nenhum save existente foi apagado.

## Próxima sessão
1. Ler PROJECT_CONTEXT.md, docs/HANDOFF.md e docs/ROADMAP.md e conferir main e PRs abertos.
2. Validar mudanças com npm run sync:html, npm run check e o Quality Gate.
3. Publicar o index.html integrado no mesmo Site privado após aprovação dos testes. Registrar os SHAs e preservar saves v15.

## Limites
A câmera é uma representação 2.5D em canvas, sem física 3D completa. Marcas de competição são desenhos próprios. Regulamentos continentais e estaduais ainda têm adaptações. Safari em iPhone físico não foi testado.
