# Cyber Archipelago AR — versão 3.0

Jogo cooperativo para equipas: Porto de Partida + 11 ilhas temáticas + Fortaleza Central. A aplicação web utiliza Node.js, A-Frame, AR.js, WebXR e Supabase. O professor cria uma sala e imprime 11 cartões com QR e código numérico exclusivos da sessão. A equipa conclui o briefing, desbloqueia cada ilha ao ler o seu código e responde às três perguntas. A Fortaleza abre apenas após todas as 11 conquistas; exige 10 respostas corretas, com novas tentativas permitidas. O badge final vale 500 pontos; cada tema vale 100.

## Atualizar a versão publicada (Netlify)
1. Descompacta o ZIP e substitui os ficheiros da pasta do projeto no teu repositório, mantendo a mesma pasta-base configurada no Netlify.
2. No Supabase que já utilizas, abre **SQL Editor**, cola o conteúdo de `supabase-questions.sql` e executa-o uma vez. Este script cria e preenche a tabela privada `cyber_questions` com 152 perguntas. Não apaga sessões, dados nem perguntas que já existam.
3. Mantém as três variáveis de ambiente que já configuraste: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `TEACHER_CODE`. Não são precisas novas chaves.
4. Faz um novo deploy, cria uma nova sessão e testa. As sessões anteriores mantêm as perguntas originais. Se a tabela nova ainda não estiver disponível, a aplicação usa o banco incluído no servidor; assim, podes testar antes da migração.

## Novidades 3.0
- **Sebilson:** 12 perguntas por tema, 20 para a final, 152 no total, com nível e explicação; seleção por sessão (igual para todas as equipas) de três perguntas por tema e dez finais, com conteúdos pedagógicos e breve apresentação de cada tema. O banco SQL é privado, lido no servidor ao criar a sessão; uma cópia fixa da seleção fica dentro da sessão para que alterações posteriores não mudem as perguntas em curso. O treino inicial não integra o banco pontuado.
- **José Reis (Zé):** Porto de Partida com modelo 3D de farol, cais, armazém e boias, orientação em três etapas, código de simulação, pergunta de treino sem pontos e conclusão partilhada pela equipa.
- **Agostinho:** Fortaleza Central original em A-Frame, com muralhas, quatro torres, núcleo animado, portão e onze sinalizadores de badges; pré-visualização 3D rotativa e acesso às dez perguntas apenas após as onze ilhas.

Os restantes pontos da divisão de trabalho foram preservados: pontuação, bónus de chegada, interface geral, distribuição por jogador e presença por ilha ficam para os responsáveis indicados. Nesta versão mantém-se a pontuação anterior (100 por ilha temática, 500 pelo badge final).

## Publicação no Vercel
1. Cria ou escolhe um projeto Supabase. Abre SQL Editor e executa `supabase.sql` e depois `supabase-questions.sql`.
2. No Vercel, importa este repositório, seleciona a pasta do projeto como Root Directory (se o projeto estiver numa subpasta) e Framework Preset **Other**. A pasta de saída é `public`; o ficheiro `vercel.json` configura as funções.
3. Adiciona as variáveis de ambiente no servidor: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` (chave privada de serviço, nunca no browser), `TEACHER_CODE` (define o código acordado com os organizadores).
4. Faz Deploy. A URL HTTPS permite utilizar a câmara em dispositivos compatíveis. Não é necessário instalar a aplicação. Confirma `/api/health` antes de iniciar uma sessão.

## Alternativa Netlify
Importa o mesmo repositório, escolhendo a pasta do projeto como Base Directory, com `netlify.toml`, e configura as mesmas três variáveis. A função `game.mjs` responde às rotas da API.

## Teste local
Node.js 20 ou superior. Executa `npm test`. Para arrancar a aplicação local com persistência em disco:
```bash
TEACHER_CODE="o-teu-codigo" npm start
```
PowerShell: `$env:TEACHER_CODE="o-teu-codigo"; npm start`. Abre http://localhost:3000. No telemóvel a câmara exige HTTPS; localhost é exceção.

## Operação
1. Clica exclusivamente no logótipo para abrir a área de professor; introduz o código de acesso.
2. Cria a sessão e partilha o código da sala. Imprime os 11 cartões de ilha e coloca-os nos pontos físicos.
3. Os alunos entram com o código da sala, nome da equipa e nome individual. Inicia o jogo.
4. Cada equipa começa no Porto de Partida, conclui o briefing e o treino sem pontuação. O QR contém os seis algarismos; é lido no scanner interno. A alternativa é introduzir os algarismos.
5. O progresso é partilhado pelos membros da equipa; o dashboard atualiza aproximadamente a cada dois segundos. O mapa e o modo 3D são alternativas ao modo AR, que depende do dispositivo e das permissões.
6. A ilha central abre após 11 badges temáticos; a equipa pode observar a Fortaleza em 3D e são precisas 10 respostas corretas para o badge final.

## Limites e segurança
O PIN do professor é validado no backend e não aparece no código público. Usa um código forte se o site for exposto abertamente; limita o acesso também por proteção de deployment/WAF quando possível. Os tokens de sessão ficam no navegador. Os códigos QR são reutilizáveis dentro da sessão; destinam-se a estações pedagógicas, não a autenticação de identidade. A persistência usa uma linha JSON versionada (atualização otimista) para um MVP de pequena turma, não para grandes eventos. Não partilhes a chave Supabase nem a introduzas no GitHub. Sem configuração externa a API online devolve erro explícito, não simula sincronização.

## Autores e desenvolvedores
Agostinho Carvalho, João Santos, Paulo Pinguicha, Guilherme Sales, Joel Dionísio, Francisco Nicolau, Ruben Ferreira, José Reis e Sebilson Cristóvão.
Estudantes da Escola Superior de Tecnologia de Castelo Branco da Universidade Politécnica de Castelo Branco, 3.º ano da Licenciatura em Informática e Multimédia.
