# BR Foot — roadmap aprovado, v14 a v20

A sequência atual de evolução segue [as 11 diretrizes](DIRETRIZES.md). Consulte o HANDOFF para o passo ativo. As versões anteriores são referência histórica.

O jogo deve permitir avançar rapidamente na carreira e oferecer gestão detalhada a quem quiser. Consulte [a passagem de bastão](HANDOFF.md) para saber qual branch retomar. Consulte o handoff para a versão publicada.

## v14 — Gestão do elenco e calendário · integrada à main pelo PR #20

- [x] Reunir escalação, interface mobile e duelo tático na branch do PR #16.
- [x] Especificar o calendário no PR #17 e implementar no #18 as 72 datas com intervalo mínimo de três dias e seis rodadas extras de meio de semana.
- [x] Consolidar a sequência numa entrega para main. Implementar Força máxima, Equilibrada, Rotação e Desenvolvimento. Usar Equilibrada por padrão, respeitar o XI salvo e cobrir indisponibilidades.
- [x] Considerar entrosamento, importância, desgaste e posição. Exibir orientação da comissão, recuperação individual e lesões por sobrecarga.
- [x] Validar partidas rápidas e ao vivo, temporadas A/B, folgas, rotação, saves legados e layout em Chromium. O Quality Gate da integração passou em `645fad0`.
- [ ] Validar retomada e backup no Safari de um iPhone XR físico e confirmar a publicação antes de fechar a versão.

## v15 — Mercado e economia · base integrada pelo [PR #21](https://github.com/GOMZ797/BR-foot/pull/21)

- [x] Receber por empréstimo com divisão salarial, opção de compra e devolução automática.
- [x] Comparar ofertas pelo mesmo atleta e negociar separadamente. Manter o preço revisado após recarga, validar caixa, folha e limites dos elencos e encerrar as ofertas concorrentes ao vender.
- [x] Implementar renovações com luvas e multa rescisória. Conferir o custo real da renovação e da contratação de livres, com recarga e virada anual.
- [ ] Aprofundar empresários, pedidos de saída, valorização e planejamento da IA. Revisar patrocínios.
- [x] Comparar receitas, despesas, caixa e crédito em carreiras de 15 temporadas. Ver [Economia](ECONOMIA.md).
- [ ] Validar o ajuste do PR #29 no Safari físico e confirmar publicação.

## Partidas e estaduais · PRs #39 e #40
- [x] Conectar posse, formação, estilo e reação do adversário à partida ao vivo.
- [x] Registrar resultados e atualizar classificações.
- [x] Usar participantes de 2026 do Paulistão, Cariocão e Gauchão.
- [x] Validar funcional, Chromium, WebKit emulado e stress.
- [ ] Publicar #40 no link privado e validar no Safari físico.
- [ ] Implementar regulamentos oficiais e ampliar composição dos demais estaduais.

## Próximas entregas aprovadas

| Versão | Funcionalidades | Critério para encerrar |
|---|---|---|
| v15 · Mercado e economia | Empréstimos com divisão salarial e opção de compra, propostas concorrentes, contrapropostas, multas, luvas, renovações, empresários, pedidos de saída, valorização, IA por necessidade, patrocínios, receitas e despesas | Simular janelas e virada anual com contratos, retorno ou compra, orçamentos e folhas reconciliados após recarga. |
| v16 · Formação | Categorias de base, olheiros, potencial estimado, treino coletivo e individual, especialização, evolução por minutos, desempenho e estrutura, promoção e acompanhamento de emprestados | Seguir jovens da descoberta ao profissional por várias temporadas, respeitando potencial e longevidade. |
| v17 · Competições | Séries C/D, estaduais, Copa do Brasil ampliada, Libertadores, Sul-Americana, Supercopa, Recopa e Mundial | Documentar formatos e vagas antes de programar. Simular acessos, quedas, classificações, calendário e histórico sem conflitos ou duplicatas. |
| v18 · IA e carreira | Identidade e reação dos treinadores, planejamento de contratações, reputação nacional e internacional, propostas, demissão com continuidade, rivalidades e ciclos dos clubes | Retomar a carreira em outro clube e validar adversários e histórico após várias temporadas. |
| v19 · Imersão | Central, notícias, entrevistas, personalidade, moral, relações, ídolos, recordes, troféus, rankings, estatísticas e identidade visual original | Auditar os controles e concluir os fluxos de carreira por toque e desktop com feedback e persistência. |
| v20 · Lançamento | Balanceamento estatístico, auditoria de automações, desempenho, tamanho e migração de saves, navegadores, distribuição e documentação | Publicar versão identificada com testes reproduzíveis, instruções de acesso e recuperação de backup. |

## Como avançar

Trabalhe em incrementos testáveis. Cada entrega exige fluxo normal da interface, tratamento de erros, persistência, regressão e documentação atualizada. Confira a integração antes de iniciar a versão seguinte. Mantenha os resultados em números observados e registre separadamente implementação, testes, merge e lançamento.

## Partidas e apresentação
- [x] Unificar chances e posse na simulação rápida e ao vivo.
- [x] Exibir decisões dos treinadores e respostas a mudanças táticas.
- [x] Desacelerar a partida e separar movimentos e eventos por função.
- [x] Reorganizar início e elenco com energia gráfica e detalhes expansíveis.
- [ ] Validar fluidez percebida e toque em iPhone físico.

## Campo e identidade visual
- [x] Campo em perspectiva, gols paralelos e notícias ilustradas.
- [x] Zonas visíveis por linha e impacto financeiro antes da oferta.
- [ ] Validar sensação de jogo no Safari físico e aprofundar animações de contato.


## Mundo da partida e redação
- [x] Progressão de posse e chances com movimento por função e cobertura defensiva.
- [x] Uniformes e legenda ligados ao clube, contraste e temas de competição.
- [x] Notícias contextualizadas, reações fictícias e 384 ilustrações locais.
- [x] Entrosamento persistente e força ajustada na virada de temporada.
- [ ] Validar contato físico e fluidez percebida em iPhone XR real.
- [ ] Ampliar uniformes alternativos e regulamentos oficiais.
