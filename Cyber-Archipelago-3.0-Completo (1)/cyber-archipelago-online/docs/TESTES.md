# Testes
Executa npm test. Quinze testes automatizados verificam o catálogo de 43 perguntas, os pré-requisitos do Porto e da Fortaleza, a validação de respostas, a idempotência, o ranking, o acesso de professor e a persistência local e concorrência através da API online com Supabase simulado.
A publicação real, câmara, QR, WebXR e renderização A-Frame num dispositivo real precisam de teste manual após configuração. Os testes 3D validam a hierarquia de geometria e estados do portão/sinais em memória, não renderizam pixels.
## Teste de turma
1. Clica no logótipo, testa um código incorreto e o correto. Cria uma sessão.
2. Entra por dois dispositivos com o mesmo nome de equipa e nomes individuais diferentes.
3. Inicia o jogo, confirma o briefing inicial, testa um código incorreto e o correto do treino, responde incorretamente e depois corretamente, tenta abrir a ilha central e verifica que fica bloqueada.
4. Lê o QR da ilha ou introduz os seis algarismos; confirma que ambos os dispositivos recebem o desbloqueio.
5. Conquista as 11 ilhas. Confirma que a Fortaleza abre automaticamente, que os onze sinais estão verdes, o portão está aberto e a vista 3D permite rodar o modelo.
6. Responde corretamente às 10 perguntas finais. Confirma o badge final e os 1 600 pontos no dashboard.
7. Testa a câmara em HTTPS em Android e iOS, e as alternativas mapa e 3D.
