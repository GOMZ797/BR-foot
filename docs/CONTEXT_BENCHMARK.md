# Medição de contexto — 23/12/2026

Retomada de uma tarefa de partidas ao vivo, sem o histórico do chat. Comparação do texto lido antes de abrir a função.

| Procedimento | Caracteres | Tokens medidos na saída do terminal |
|---|---:|---:|
| Anterior: AGENTS.md, HANDOFF.md, PROJECT_CONTEXT.md, ROADMAP.md, PROMPT_MESTRE.md | 34.941 | 9.021 |
| Novo: AGENTS.md, HANDOFF.md, seção partidas do índice | 7.139 | 1.838 |
| Redução observada | 79,6% | 79,6% |

Base anterior: commit e3e8a1a85dafc4d6361fcffc70851e76d9e69dbc. A comparação concatena os arquivos com uma quebra de linha. O terminal retornou a contagem original de tokens ao exibir cada texto com saída limitada; é uma medida reproduzível desse volume de entrada, não a cobrança real de um modelo específico. Exclui consultas de código, respostas, instruções internas, ferramentas e custo de testes. Não mede a redução de uma sessão inteira nem pressupõe que o Graphify da web economize tokens sozinho.

Como repetir em checkout: obtenha os cinco arquivos da versão anterior via git show, concatene em um arquivo temporário; concatene AGENTS.md, docs/HANDOFF.md e a saída de node scripts/context-index.cjs partidas para o fluxo novo. Compare contagens sob o mesmo tokenizador. O índice deve passar em node scripts/context-index.cjs --check. Consulte somente o assunto relevante e obtenha as linhas reais necessárias antes da edição. Para tarefas amplas, consulte também o prompt mestre e as regras específicas.
