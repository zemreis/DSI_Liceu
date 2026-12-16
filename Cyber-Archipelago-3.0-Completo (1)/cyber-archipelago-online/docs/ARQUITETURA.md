# Arquitetura v3
Browser mobile (A-Frame, AR.js, WebXR; mapa alternativo) → HTTPS → função Vercel/Netlify → motor Node.js → Supabase PostgreSQL. Os clientes pedem o estado atualizado a cada dois segundos e atualizam a interface quando há alterações. Não há servidor persistente exigido pelo alojamento. A câmara e o reconhecimento de QR são locais no dispositivo.

## Dados
- Sessão: código, nome, estado, início/fim, token de professor, 11 códigos aleatórios de ilha exclusivos da sessão.
- Equipa: membros, ilhas desbloqueadas, progresso por ilha, tentativas, tempo final e badge final.
- Jogador: identificador, nome, token.
- Ilha: Porto (id 0), 11 temas (1–11), Fortaleza (12). Perguntas e respostas certas apenas no servidor.
- Dados do MVP: linha cyber_state com documento JSONB e número de versão. Escritas concorrentes com comparação de versão e repetição limitada; RLS sem acesso anónimo.
- Validação de respostas, códigos, pré-requisitos e autorização no servidor; pedidos repetidos não duplicam pontos.
- Professor: PIN em variável de ambiente e token de sala. QR e códigos devolvidos somente a anfitriões autenticados.

## Banco de perguntas
A tabela privada cyber_questions contém 152 perguntas com ilha, opções, resposta correta, explicação, dificuldade e estado ativo. A migração supabase-questions.sql é idempotente. O servidor usa o banco Supabase para iniciar novas salas, escolhe 3 perguntas por tema (procurando um nível de cada dificuldade) e 10 para a final, e guarda a seleção imutável na sessão. As respostas corretas não são devolvidas ao cliente. Se a tabela ainda não existir, o banco local server/question-bank.js e content.js assegura o mesmo conteúdo. Salas antigas sem questionSets continuam a usar as perguntas originais.
