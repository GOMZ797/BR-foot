# BR Foot — roadmap aprovado, v14 a v20

O jogo deve permitir avançar rapidamente na carreira e oferecer gestão detalhada a quem quiser. Consulte [a passagem de bastão](HANDOFF.md) para saber qual branch retomar. A versão estável declarada é v13.0.0.

## v14 — Gestão do elenco e calendário · em desenvolvimento

- [x] Reunir escalação, interface mobile e duelo tático na branch do PR #16.
- [x] Especificar o calendário no PR #17 e implementar no #18 as 72 datas com intervalo mínimo de três dias e seis rodadas extras de meio de semana.
- [x] Consolidar a sequência numa entrega para main. Implementar Força máxima, Equilibrada, Rotação e Desenvolvimento. Usar Equilibrada por padrão, respeitar o XI salvo e cobrir indisponibilidades.
- [x] Considerar entrosamento, importância, desgaste e posição. Exibir orientação da comissão, recuperação individual e lesões por sobrecarga.
- [ ] Validar partidas rápidas e ao vivo, temporadas A/B, folgas, rotação, saves legados, backup, retomada, layout mobile e desktop. Conferir Safari no iPhone XR físico e o Quality Gate da integração antes de fechar a versão.

## v15 — primeiro incremento em branch separada

- [x] Receber por empréstimo com divisão salarial, opção de compra e devolução automática.
- [ ] Validar a integração e avançar para propostas concorrentes, contratos e negociação.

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
