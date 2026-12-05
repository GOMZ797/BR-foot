# BR Foot / Brasil Manager 26 — Contexto oficial

LEIA ESTE ARQUIVO PRIMEIRO em qualquer nova conversa ou sessão de desenvolvimento. Ele é a memória operacional do projeto.

## Visão
BR Foot é um jogo de carreira/gestão de futebol brasileiro, executado localmente no navegador. Objetivo: carreira esportivamente crível, com profundidade sistêmica e controles casuais.

**Princípio central: realismo nos bastidores; simplicidade na superfície.** O usuário toma decisões de treinador/gestor, não opera um painel de avião.

## Referência de experiência
EA SPORTS FC 26 é a principal referência para fluxo de navegação e hierarquia do modo Carreira; painéis de visão geral, elenco, táticas, calendário, competições, transferências, base e diretoria; notícias, objetivos, próximos jogos e ações rápidas.

Limite de propriedade intelectual: usar ideias, padrões de interação e conceitos gerais. Não copiar código, assets, escudos, telas, textos, identidade visual ou elementos protegidos do EA SPORTS FC. Criar implementação e identidade próprias.

## Estado técnico conhecido
- Repositório: https://github.com/GOMZ797/BR-foot
- Branch principal: main
- Release informada no README/package: v13.0.0
- Aplicação HTML/CSS/JavaScript, roda localmente no navegador.
- index.html é a versão executável; src/game.js é o espelho legível.
- tests/ contém testes automatizados e E2E.
- .github/workflows/quality.yml executa Quality Gate.
- A lógica principal está concentrada em src/game.js. Modularizar incrementalmente, sem reescrita arriscada.
- README documenta testes de regressão, partida ao vivo, carreira de dez anos, clubes, cenários, finanças, Copa do Brasil, regionais/base e migrações.

## Sistemas existentes declarados
- Brasileirão Série A e B, 20 clubes por divisão.
- Copa do Brasil e Libertadores.
- Cinco copas macro-regionais simplificadas.
- Mercado, finanças, treinadores, personalidade/projetos de clube e cenários.
- Base com uma promessa por temporada.
- Save/load e migrações.

## Limitações conhecidas, não necessariamente bugs
- Série C/D ainda não integradas.
- As cinco copas são macro-regionais, não estaduais completos.
- Libertadores usa qualificação simplificada e participantes sul-americanos fixos.
- Elencos/jogadores são em grande parte gerados proceduralmente.
- Base é um fluxo anual simples, não uma estrutura contínua de categorias e olheiros.
- Calendário e encadeamento das competições precisam formar uma temporada coerente.
- Interface deve ser avaliada como experiência de carreira, não apenas como conjunto de funções.

## Regras de produto estabelecidas
1. Não há aposentadoria automática.
2. Atributos técnicos não regridem automaticamente por idade.
3. Preservar carreiras e saves em migrações.
4. Não reescrever grandes blocos sem entender dependências e testes.
5. Não inventar decisões: classificar como Aprovado, Proposto, Em desenvolvimento ou Descartado.
6. Toda entrega de código informa arquivos, comportamento, testes, riscos e resultado.
7. main permanece estável. Trabalhar em branches feature/*, fix/* ou docs/* e integrar por PR.
8. Nunca incluir tokens, credenciais ou saves pessoais no repositório.

## Princípios de interface aprovados
- Ações frequentes visíveis; opções raras em detalhes.
- Cada tela responde: onde estou, o que importa agora e qual ação posso tomar?
- Preferir cartões, listas curtas, indicadores e botões contextuais a formulários extensos.
- Linguagem comum do futebol; evitar jargão desnecessário.
- Configurações avançadas opcionais, nunca obrigatórias para jogar.
- Permitir avançar carreira sem microgerenciar cada subsistema.
- Profundidade vem das consequências sistêmicas, não da quantidade de controles.

## Fluxo obrigatório para qualquer chat
1. Ler PROJECT_CONTEXT.md.
2. Ler docs/ROADMAP.md e docs/HANDOFF.md.
3. Consultar estado atual de main, branches, PRs e último Quality Gate. Não confiar em SHAs antigos.
4. Inspecionar código e testes relacionados antes de editar.
5. Trabalhar em branch própria; não alterar main diretamente.
6. Executar testes pertinentes e Quality Gate completo quando possível.
7. Atualizar HANDOFF, ROADMAP e este contexto se o estado mudar.
8. Abrir PR com resumo, testes, riscos e critérios de aceite.
9. Não declarar conclusão sem evidência e leitura de volta.

## Progresso
Não inventar percentual geral. Só informar percentual de uma fase com escopo e critérios de aceite definidos. Status possíveis: Aprovado, Proposto, Em desenvolvimento, Concluído, Bloqueado, Descartado.

## Decisões em aberto
- Formato dos estaduais e suas vagas.
- Série C/D, clubes, promoção/rebaixamento e acesso à Copa do Brasil.
- Formato e critérios reais da Libertadores.
- Escopo da base: categorias, olheiros, formação, empréstimos e promoção.
- Calendário e frequência de partidas.
- Quais controles avançados serão simplificados na interface.
- Nível de autenticidade dos elencos.
Esses pontos seguem como propostas até aprovação explícita.

## Atualização de experiência e estado (05/12/2026)

- Navegação da carreira em cinco áreas integrada no PR #7: Início, Elenco, Competições, Mercado e Clube.
- Central prioriza próximo compromisso, indicadores essenciais e pendências; gestão detalhada fica nas áreas próprias.
- O fluxo deve ser casual: presets nomeados primeiro, ajuste fino recolhido.
- Direção visual: fundo grafite, roxo profundo de impacto, verde-lima próprio para ações primárias e ciano para informação secundária. Os tokens exatos estão em `docs/UX_REFERENCE.md`.
- Não considerar automação funcional sem regra, feedback de resultado, tratamento de erro e teste.
- PR #7 foi integrado em `699839bbba74a19610914b66e715a42807968b8d`; seu Quality Gate foi aprovado nos três jobs.
- PR #9 reúne a correção dos desempates da Libertadores e a primeira simplificação dos controles táticos. Consulte o GitHub para estado atual, SHA e resultado do Quality Gate.


## Estado consolidado em 05/12/2026

- PR #7 integrado em main: navegação principal agrupada em Início, Elenco, Competições, Mercado e Clube.
- PR #9 integrado em main: desempate por pênaltis da Libertadores persistido e mostrado no chaveamento; táticas com presets Defensiva, Equilibrada e Ofensiva e ajuste fino recolhido.
- Quality Gate pré-merge e pós-merge de PR #9 aprovado nos três jobs.
- Main integrado no início da frente visual: `19de5a4b6e5535429a49ea7e1cdc661891378b78`.
- PR #5 fechado como superseded; as alterações úteis foram portadas para PR #9. Não reabrir nem duplicar.
- Em desenvolvimento: `feature/brfoot-visual-system` (PR #10 após abertura), primeira camada de identidade visual e layout responsivo.
- Direção de cor proposta: grafite `#0B0D12`, superfícies `#151923`/`#1D2230`, roxo profundo `#37003C`, verde-lima `#C7F36B`, ciano `#55D6E8`. Valores são tokens de design BR Foot, não reprodução de interface EA/Premier League.


## Atualização de QA e Elenco — 05/12/2026

- Main estável conferido: 8d58c668a7a6211d3a91bc9437ec0019905f183d.
- Em desenvolvimento: PR #12, branch feature/lineup-suggestion-and-fatigue-alerts, head atual 2a974409a0197a95382e71a4f99ff95ad2b70291.
- A tela Elenco oferece sugestão de XI, aplicação persistente, fallback de jogador lesionado e retorno à seleção automática. A partida respeita a escalação salva quando a formação corresponde.
- A escalação considera posição, overall, moral, forma, desgaste e lesões. O modelo atual ainda não possui suspensões acumuladas; não afirmar que essa variável é considerada.
- Stress executado diretamente sobre o código real: 2.000.000 decisões de escalação, 60 clubes, cinco formações e duas sementes, sem falhas.
- Stress estatístico executado diretamente sobre o motor real: 200.000 partidas completas, 40 clubes A/B, cinco formações e duas sementes, sem valores inválidos ou distribuição fora das faixas de sanidade.
- Resultados e métricas completos estão em docs/HANDOFF.md.
- O Quality Gate do commit anterior 39da6f3 passou nos três jobs antes da inclusão das novas baterias. O head atual 2a974409 ainda não possui uma execução nova do GitHub Actions. Não considerar o PR aprovado nem integrar até que o CI oficial valide o head atual.
- PR #13 foi fechado por ser uma duplicata temporária do PR #12. Não continuar nem reabrir o #13.
