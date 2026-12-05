# BR Foot | Arquitetura de experiência e interface

**Status:** direção de experiência confirmada pelo responsável do produto; organização de telas, paleta e fases de implementação são especificações propostas para execução incremental.

## Princípio central

**Realismo no motor. Simplicidade na mão do jogador.**

O BR Foot deve ter profundidade de carreira sem exigir que a pessoa opere um painel técnico. A simulação pode considerar dezenas de fatores, mas a interface apresenta primeiro poucas decisões claras, com nomes familiares, contexto e consequência. O detalhe existe em segundo nível, nunca despejado inteiro na tela inicial.

A experiência deve ser visualmente forte, organizada em blocos e confortável no celular e no desktop. A referência é a arquitetura de sistemas e a qualidade de navegação de um jogo de carreira moderno, especialmente as categorias exploradas no EA SPORTS FC 26, não a reprodução de telas, textos, ícones, arte ou identidade proprietária.

## Regras de UX obrigatórias

1. Uma tela tem um objetivo principal e uma ação principal evidente.
2. Separar a experiência em blocos com hierarquia: título, contexto, ação principal, conteúdo secundário e detalhes opcionais.
3. Não exibir todas as opções de uma área de uma vez. Usar páginas internas, abas contextuais e painéis de detalhe.
4. Manter, como regra, no máximo dois níveis de navegação: seção principal → página/aba interna. Detalhes específicos podem abrir em modal, drawer ou painel.
5. Expor primeiro escolhas nomeadas e presets. Sliders e configurações complexas ficam em "Ajustes avançados", recolhidos por padrão.
6. Automatizar tarefas previsíveis quando houver regra confiável. Sempre mostrar o que foi automatizado e permitir desfazer quando aplicável.
7. Não criar botões decorativos. Toda ação visível precisa executar uma função real, mostrar feedback ou estar desabilitada com uma explicação.
8. Nenhuma tela pode exigir rolagem longa para encontrar a ação principal.
9. Evitar tabelas densas no celular. Priorizar cartões, linhas resumidas e filtros simples; detalhes estatísticos ficam em páginas próprias.
10. Priorizar acessibilidade: contraste, fonte legível, alvos de toque confortáveis, foco visível e estados de carregamento/erro claros.
11. Preservar saves existentes e adicionar migrações testadas sempre que o formato de dados mudar.
12. Toda mecânica nova precisa ter impacto real na simulação, ser explicável e ter testes. Profundidade não pode ser apenas cosmética.

## Arquitetura de navegação proposta

### Seções principais

| Seção | Conteúdo de primeiro nível | Conteúdo interno |
|---|---|---|
| **Central** | Visão geral da carreira | Próximo jogo, agenda curta, notícias relevantes, alertas e tarefas |
| **Plantel** | Gestão esportiva | Elenco, escalação, tática, base e desenvolvimento |
| **Competições** | Temporada e torneios | Calendário, classificação, Brasileirão, Copa do Brasil, Libertadores e regionais |
| **Mercado** | Montagem do time | Buscar jogadores, observação, propostas, contratos e empréstimos |
| **Clube** | Administração | Finanças, diretoria, identidade/projeto, histórico e configurações da carreira |

A área de carreira/salvamento deve ficar acessível pelo perfil ou menu contextual, sem ocupar uma posição principal da navegação durante toda a temporada.

### Regras de profundidade

- **Nível 1:** cinco seções fixas, com rótulo e ícone próprios.
- **Nível 2:** páginas internas contextuais, exibidas como abas ou lista da seção selecionada.
- **Nível 3:** somente detalhes de um item, em modal, drawer ou tela de perfil. Não criar uma nova barra permanente para cada detalhe.
- No celular, usar barra inferior com até cinco seções. No desktop, usar navegação lateral ou superior persistente e aproveitar a largura para cartões em colunas.
- A navegação deve preservar o contexto: voltar de um jogador, proposta ou competição deve retornar à seção e ao filtro anteriores.

## Central da carreira

A Central não é um relatório de tudo o que existe. É a mesa de trabalho do treinador.

### Ordem visual sugerida

1. **Próximo compromisso:** adversário, casa/fora, competição, importância e botão "Preparar partida".
2. **Ações recomendadas:** no máximo três alertas com ação direta, por exemplo escalar, responder proposta ou resolver pendência da diretoria.
3. **Situação da temporada:** posição, forma recente e objetivo do clube.
4. **Agenda:** próximos compromissos em sequência, incluindo todas as competições quando o calendário unificado estiver pronto.
5. **Notícias e acontecimentos:** apenas fatos relevantes para o clube, elenco ou competição.
6. **Atalhos:** plantel, mercado, competições e gestão do clube.

As informações de comissão técnica, finanças detalhadas e histórico não devem ocupar o topo da Central. Devem abrir suas próprias páginas.

## Sistemas de referência do FC 26 e adaptação BR Foot

| Sistema/categoria de referência | Adaptação de produto no BR Foot | Situação atual |
|---|---|---|
| Hub de carreira | Central com agenda, próximo jogo e ações importantes | Existe, precisa reorganização visual |
| Manager Live / desafios | Desafios opcionais com contexto e objetivos brasileiros | Proposta |
| Configuração de carreira | Configuração simples no início; avançado opcional | Parcial, precisa evoluir |
| Gestão de elenco | Elenco, escalação, condição, moral, minutos, suspensões e sugestões | Existe; automação precisa ser auditada |
| Tática e identidade de jogo | Formação e três estilos claros; ajuste fino recolhido | Presets em andamento no PR #5 |
| Mercado e contratos | Busca, propostas, renovações, empréstimos e lógica de elenco da IA | Existe parcialmente, precisa auditoria |
| Base e observação | Relatórios de incerteza, potencial e desenvolvimento | Base anual existe; sistema contínuo é proposta |
| Mercado de treinadores | Contratações, demissões, compatibilidade e movimentação da IA | Proposta |
| Estatísticas e simulação de ligas | Dados de competição, jogador, temporada e clube | Parcial; ampliar sem sobrecarregar a tela |
| Eventos dinâmicos | Acontecimentos com escolhas, efeitos e histórico | Existem eventos; ampliar coerência e consequências |
| Autenticidade da simulação | Comportamento tático, contexto, forma, força e decisões de IA | Parcial; requer calibração estatística |
| Notícias | Feed de notícias contextual, não ruído genérico | Notícias existem; melhorar relevância |
| Agenda e calendário | Um fluxo cronológico para todas as competições | Lacuna estrutural prioritária |

Essa tabela é uma avaliação de produto, não uma declaração de paridade técnica com o FC 26. Cada adaptação precisa ser validada no código e nos testes antes de ser marcada como pronta.

## Sistema visual proposto

### Direção

- **Base:** grafite profundo e superfícies escuras azuladas, com contraste alto e sem preto chapado em todas as áreas.
- **Cor de impacto:** roxo profundo inspirado no universo cromático da Premier League, aplicado com parcimônia e sem usar logotipo, nome de competição, mascote ou identidade oficial.
- **Acento BR Foot:** verde-lima próprio para ações positivas e estados ativos; ciano ou azul-claro apenas para informação secundária.
- **Tipografia:** títulos curtos, fortes e legíveis; texto auxiliar menor, mas nunca microscópico.
- **Cartões:** blocos com respiro, cantos consistentes, bordas discretas e separação clara entre ação e informação.
- **Destaque:** usar uma cor forte por tela para a ação principal; não colorir todos os cartões.
- **Dados:** números importantes grandes; métricas secundárias em linhas compactas; gráficos apenas quando ajudarem a decidir.

### Tokens iniciais sugeridos

Os valores abaixo são uma proposta de design system para teste, não uma reprodução de identidade visual da Premier League.

| Token | Cor sugerida | Uso |
|---|---|---|
| Fundo | `#0B0D12` | Fundo geral |
| Superfície | `#151923` | Cartões e painéis |
| Superfície elevada | `#202635` | Modais, menus e itens selecionados |
| Roxo de impacto | `#37003C` | Faixas, títulos de destaque e estados de foco |
| Verde-lima BR Foot | `#C7F36B` | Ação principal e estado positivo |
| Ciano BR Foot | `#55D6E8` | Informação e dados secundários |
| Texto principal | `#F4F6FA` | Conteúdo principal |
| Texto secundário | `#A8B0C0` | Rótulos e metadados |
| Borda | `#2A3140` | Separação de blocos |

A cor roxa `#37003C` é uma referência cromática pública associada à Premier League; os demais tokens são sugestões originais para o BR Foot. Não usar a marca ou símbolos da liga.

## Automação: definição de "funcionando"

Uma automação só pode ser considerada pronta quando:
- tem uma regra de decisão identificável;
- usa dados atuais e válidos;
- informa a ação executada;
- lida com ausência de dados e cenários de erro;
- não destrói escolhas manuais sem confirmação;
- possui teste funcional e teste de interface quando aplicável.

### Automações prioritárias propostas

1. **Escalação sugerida:** compõe o melhor time possível considerando posição, condição, lesão e suspensão; mostra alterações antes de aplicar.
2. **Alerta de desgaste:** aponta titulares em risco e sugere rotação com substitutos disponíveis.
3. **Mercado inteligente:** destaca lacunas por posição e filtra jogadores que cabem no orçamento e na folha.
4. **Pendências da Central:** transforma eventos que exigem ação em tarefas que abrem a tela correta.
5. **Avançar temporada:** processa apenas o próximo evento válido, nunca simula silenciosamente jogos de outras competições.
6. **Resumo de pós-jogo:** explica resultado, desempenho e próximos impactos em texto curto.

Essas automações são propostas até serem implementadas e testadas. Não exibir uma sugestão como se já tivesse sido aplicada.

## Auditoria de controles

Antes de liberar uma tela:
- testar cada botão, aba, filtro, seletor e ação de retorno;
- verificar que o estado salvo corresponde à ação mostrada;
- validar navegação de ida e volta sem perder contexto;
- testar loading, erro, lista vazia, elenco incompleto e save antigo;
- validar viewport de celular (390 px) e desktop (1440 px);
- buscar controles sem handler, handlers sem acesso pela interface e textos que prometem comportamento inexistente.

## Critérios de aceite de uma tela

Uma tela só está pronta quando:
- o usuário entende em poucos segundos onde está e o que pode fazer;
- existe uma ação principal visualmente óbvia;
- o conteúdo está organizado em blocos, não em uma lista compacta;
- opções avançadas estão ocultas por padrão;
- a navegação de retorno preserva contexto;
- todos os controles funcionam;
- celular e desktop foram validados;
- os testes relevantes passam e a continuidade foi atualizada.

## Plano de implementação

### Etapa UX-0 | Fundação
- [x] Definir simplicidade casual como regra de produto.
- [x] Registrar agrupamento de navegação, profundidade de menu e direção visual.
- [ ] Atualizar shell visual e navegação sem alterar a lógica esportiva.
- [ ] Validar todos os destinos e estados dos menus.

### Etapa UX-1 | Central e navegação
- [ ] Criar a navegação agrupada em cinco seções.
- [ ] Reorganizar a Central na hierarquia definida.
- [ ] Mover relatórios densos para páginas internas.
- [ ] Criar componentes visuais reutilizáveis para blocos, alertas e cartões de ação.

### Etapa UX-2 | Fluxos esportivos
- [ ] Conectar elenco, táticas, escalação e base numa jornada coerente.
- [ ] Conectar calendário, competições e estatísticas.
- [ ] Conectar busca, scouting, propostas e contratos no Mercado.

### Etapa UX-3 | Automação e realismo
- [ ] Entregar automações com regra, feedback e testes.
- [ ] Melhorar notícias e eventos com consequências.
- [ ] Validar o motor estatisticamente em temporadas simuladas.

### Etapa UX-4 | Acabamento
- [ ] Revisar consistência visual em todas as telas.
- [ ] Garantir responsividade, acessibilidade e desempenho.
- [ ] Remover controles redundantes e fluxos fragmentados.
- [ ] Fechar auditoria de funcionalidade em celular e desktop.
