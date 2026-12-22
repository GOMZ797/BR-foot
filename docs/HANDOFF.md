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

## Publicação
1. Integrar por PR após os quatro jobs verdes.
2. Copiar index.html de main para dist/index.html no repositório do Site, preservando .openai/hosting.json.
3. Publicar no mesmo endereço privado e confirmar status succeeded.
4. Atualizar este handoff com os SHAs do merge e do Site após publicar. Não apagar saves.

## Limites
A câmera é uma representação 2.5D em canvas, sem física 3D completa. Marcas de competição são desenhos próprios. Regulamentos continentais e estaduais ainda têm adaptações.
