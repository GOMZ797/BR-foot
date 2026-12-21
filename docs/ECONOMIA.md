# Economia de carreira · 20/12/2026

A Central avisa quando o mês fecha em déficit, a reserva está comprometida ou o saldo fica negativo na projeção. Em Clube → Finanças detalhadas, abra Simular uma contratação. Informe em milhares o custo inicial com luvas e o salário mensal. A simulação não compra nem grava. A projeção mantém receitas e elenco constantes. Vendas, mudanças de divisão, contratos futuros e eventos podem alterar o resultado.

## Parâmetros de jogo

- Novas carreiras começam com seis meses de receita nas divisões brasileiras. Saves existentes mantêm o caixa e passam a usar as novas projeções e custos.
- A Série B recebe mais R$ 15 milhões anuais fixos e um complemento de R$ 950 mil por ponto de força abaixo de 72, limitado a 12 pontos. O ajuste por posição vale (10,5 − classificação) vezes R$ 1,8 milhão na A ou R$ 450 mil na B. Usa a divisão da campanha anterior mesmo após acesso ou queda. Sem histórico o ajuste é zero.
- Estrutura custa na A de 15% a 44% (34% com força 81 e variação de 0,9 ponto percentual por ponto de força) e 6% na B sobre direitos fixos, bilheteria, sócios e patrocínio de referência. Somam-se operação por força do clube e 12% da folha. A IA verifica margem em compras e alterna a vez das divisões por ordem de orçamento dentro de cada série. Não há cota de negócios garantidos. Janeiro considera a virada do elenco e da divisão.
- O banco usa a mesma cotação na tela e no contrato. A projeção soma parcelas efetivas em 12 meses e reserva os meses 13 e 14. Atrasos bancários já estão no saldo devedor. O último vencimento liquida o saldo se houver caixa.
- Os valores são ficcionais. A proporção de salários na tela usa só a folha e não mede conformidade com regras da CBF.

## Experimento

Em cada versão, execute a partir da raiz com o mesmo arquivo tests/economy.js (copie o teste para a árvore de c17c908 para obter a referência).

```sh
for seed in 44331 1002 7028 9137; do node tests/economy.js "$seed" || exit 1; done
```

Quatro carreiras novas por versão, 15 temporadas, gerador e relógio fixados. A atualização de confiança da diretoria foi desativada para evitar demissões. O roteiro avança a agenda sem gestão ativa do usuário. Cada linha contém um vetor de fechamentos por divisão e ano. Médias de caixa em milhões de reais no ano 15. As contagens usam 1.200 observações anuais por divisão e versão.

| Indicador | Base | Ajuste |
|---|---:|---:|
| Caixa A | 1.544,5 | 454,8 |
| Caixa B | 326,3 | 177,8 |
| Próximo mês deficitário A | 0 | 79 |
| Próximo mês deficitário B | 970 | 332 |
| Sanção ativa A | 0 | 0 |
| Sanção ativa B | 0 | 0 |
| Participação dos quatro maiores caixas da A no ano 15 | 33,6% | 31,4% |
| Participação dos quatro maiores caixas da B no ano 15 | 51,4% | 33,0% |

Os resultados incluem o novo caixa inicial. A diferença não pode ser atribuída isoladamente aos custos. O caixa da A ainda cresce. A contagem de sanções pode incluir o mesmo clube em vários anos. O teste registra também meses processados (months), meses com sanção (bans) e compras da IA (deals). No ajuste final foram 830 compras na A e 850 na B. A revisão intermediária b38452d, com fila ordenada apenas por orçamento, registrou 1.613 e 67. Os custos mudaram junto com a fila. Nenhuma sanção ativa nas 28.640 observações mensais finais das duas divisões. A inadimplência forçada continua coberta por tests/finance.js. A referência anterior registrou 1.631 compras na A e 49 na B nas mesmas quatro sementes.

### Verificação independente da calibração (21/12/2026)

Revisão de jogo `c3d8988`. Quatro sementes adicionais, não utilizadas nos ajustes:

```sh
for seed in 918234 721245 844209 412364; do node tests/economy.js "$seed" || exit 1; done
```

| Indicador | Amostra adicional |
|---|---:|
| Caixa médio A no ano 15 (R$ mi) | 453,4 |
| Caixa médio B no ano 15 (R$ mi) | 190,5 |
| Fechamentos com próximo mês deficitário A (de 1.200) | 81 |
| Fechamentos com próximo mês deficitário B (de 1.200) | 316 |
| Compras da IA na A / B | 874 / 806 |
| Meses com sanção A / B | 0 / 12 |
| Participação dos quatro maiores caixas na A / B, ano 15 | 31,1% / 30,6% |

Nas duas amostras finais, foram 120 temporadas e 4.800 observações anuais de clubes A/B, com 57.280 observações mensais. Uma sanção estava ativa no fechamento anual da amostra adicional. A redução do déficit não equivale à eliminação do risco financeiro. Ainda faltam carreiras com decisões humanas deliberadamente agressivas e o teste físico no iPhone.

O [Quality Gate da revisão de jogo](https://github.com/GOMZ797/BR-foot/actions/runs/50710129868) concluiu os quatro jobs com sucesso, incluindo Chromium, WebKit com viewport e toque XR, recuperação e testes de stress. A revisão documental final passou pelos mesmos quatro jobs em [50790054347](https://github.com/GOMZ797/BR-foot/actions/runs/50790054347). O PR #29 foi integrado. Em 21/12/2026 Rodrigo autorizou e foi publicada a versão 2 do site privado, com HTML idêntico à main. Seis migrações sintéticas diretamente da versão hospedada anterior passaram. O controle de acesso exige login ChatGPT; o menu no site servido após autenticação e o Safari do XR físico permanecem sem verificação. Veja HANDOFF.md para o estado de implantação.
