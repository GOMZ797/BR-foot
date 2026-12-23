# BR Foot — grafo de conhecimento e orçamento de contexto

Mapa conceitual de consulta (não é um grafo de chamadas extraído do código). A fonte oficial de estado é [HANDOFF](HANDOFF.md); os símbolos e linhas atuais estão em [CONTEXT_INDEX](CONTEXT_INDEX.md), gerado sem LLM. Não leia este mapa em toda tarefa: use-o para navegação humana ou quando a tarefa cruzar módulos.

```mermaid
flowchart LR
  H["Handoff / versão / próxima ação"] --> P["Partidas"]
  H --> T["Tática e elenco"]
  H --> C["Carreira e saves"]
  H --> K["Calendário e competições"]
  H --> M["Mercado e economia"]
  H --> I["Imersão e interface"]
  H --> E["Evolução e saúde do elenco"]
  H --> Q["QA e publicação"]
  T -->|formação, decisões| P
  E -->|desgaste, coesão| P
  K -->|agenda, resultado| P
  P -->|placar, eventos| K
  P -->|eventos da partida| I
  K -->|tema, contexto| I
  K -->|sequência de jogos| E
  C -->|persistência| E
  M -->|contratações e caixa| C
  E -->|disponibilidade| T
  P -->|verificação| Q
  Q -->|evidência| H
  click H "HANDOFF.md"
  click P "CONTEXT_INDEX.md#partidas"
  click T "CONTEXT_INDEX.md#tatica"
  click C "CONTEXT_INDEX.md#carreira"
  click K "CONTEXT_INDEX.md#calendario"
  click M "CONTEXT_INDEX.md#mercado"
  click I "CONTEXT_INDEX.md#imersao"
  click E "CONTEXT_INDEX.md#evolucao"
  click Q "HANDOFF.md#fontes-e-validação"
```

| Nó fixo | Consulta mínima | Relação a validar |
|---|---|---|
| Handoff | [estado](HANDOFF.md) | SHA, publicação, pendências |
| Partidas | [partidas](CONTEXT_INDEX.md#partidas) | Mesmo resultado/posse em rápido e ao vivo |
| Tática | [tatica](CONTEXT_INDEX.md#tatica) | Posição, instruções e adversário afetam ações |
| Carreira | [carreira](CONTEXT_INDEX.md#carreira) | Slots isolados, migração, gravação |
| Calendário | [calendario](CONTEXT_INDEX.md#calendario) | Resultado, classificação e agenda |
| Mercado | [mercado](CONTEXT_INDEX.md#mercado) | Contratação, caixa, custo sustentável |
| Imersão | [imersao](CONTEXT_INDEX.md#imersao) | Uniformes, notícias contextuais, temas |
| Evolução | [evolucao](CONTEXT_INDEX.md#evolucao) | Entrosamento, lesões, temporadas |
| QA | [evidência](HANDOFF.md) | Gates executados, mobile, publicação |

## Rotina de baixo consumo

1. Abrir AGENTS.md, HANDOFF.md e verificar main/PRs. Ler só a seção relevante do índice; abrir segunda seção somente se a dependência realmente exigir.
2. Buscar símbolos e intervalos de linhas das fontes reais. Não carregar arquivos gerados, histórico inteiro ou JSON bruto do grafo. Para operações determinísticas, usar scripts e testes locais em vez de enviar logs completos ao modelo.
3. Ao fechar cada PR, substituir o handoff (sem diário acumulado), registrar SHA, testes, próxima ação, bloqueios e publicação separadamente. Se o código mudar, regenerar e verificar o índice. Revisar as relações deste mapa apenas quando contratos entre módulos mudarem.
4. Se espelhamento Notion/Graphify estiver operacional, manter os mesmos nove nós, editar no lugar e sincronizar manualmente ao final da entrega. Guardar somente sínteses e links, nunca código duplicado, dados de saves, credenciais ou informação comercial. Verificar os nós efetivamente visíveis e registrar estado da sincronização.
5. Orçamento operacional sugerido: 9 páginas fixas; teto interno de 25 páginas incluindo eventual desdobramento, sem criar uma página por commit. Para nova consulta específica, só o handoff e a rota necessária. Meta de redução de 70% ou mais no volume inicial comparável; medir com o mesmo método de [CONTEXT_BENCHMARK](CONTEXT_BENCHMARK.md), sem confundir volume de texto com cobrança de uma sessão.
6. Astra e outros modelos consultam o repositório diretamente; nenhum modelo precisa abrir o Graphify para começar. Comando de retomada: "Leia AGENTS.md e docs/HANDOFF.md na main; consulte somente a rota relevante do índice; continue a próxima ação e atualize o handoff no PR."

## Graphify web

Em 23/12/2026, a conta gratuita mostrou limite de 250 páginas, e a interface bloqueou a criação de um segundo grafo personalizado. A conexão anterior foi restringida à central BR Foot, mas a busca de páginas no Graphify ainda não retorna BR Foot e a cota permanece ocupada. O grafo existente não foi alterado. O mapa versionado acima funciona independentemente do serviço. Não considerar o espelhamento ativo até a sincronização ser verificada. Não pagar upgrade, apagar a conta ou registros externos para contornar a limitação. Quando houver capacidade, espelhar as nove rotas e conferir a contagem.
