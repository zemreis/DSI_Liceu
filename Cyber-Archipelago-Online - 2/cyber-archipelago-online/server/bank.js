import {randomInt} from 'node:crypto';

export const levels = ['Fácil', 'Médio', 'Difícil'];

// Por tema: três blocos por ordem de dificuldade. Enunciado | resposta | dois distratores.
// Os índices identificam perguntas em partidas guardadas: acrescentar no fim de cada bloco.
const topics = {
  1: [
`O que é tailgating?|Entrar sem autorização seguindo alguém autorizado|Perder o cartão de acesso|Seguir uma conta nas redes sociais
Porque fechas a porta depois de entrar?|Para impedir entradas sem validação|Para registar a tua saída|Para renovar a autorização
Um desconhecido tenta entrar atrás de ti. Que fazes?|Encaminho-o para a receção|Seguro a porta|Peço apenas o nome
Podes emprestar o cartão da escola?|Não, o acesso é individual|Sim, a colegas da turma|Sim, fora das aulas
Para que serve um cartão individual?|Associar o acesso ao titular|Dar acesso a todas as salas|Substituir a autorização dos visitantes
Uma pessoa esqueceu o cartão. Como deve entrar?|Validando o acesso na receção|Com o cartão de outro aluno|Seguindo um grupo
Que fazes com um cartão perdido que encontraste?|Entrego-o aos responsáveis|Experimento-o nas portas|Deixo-o junto ao leitor`,
`Que risco há em deixar estranhos na sala de informática?|Acesso indevido a equipamentos e dados|Renovação das licenças|Bloqueio automático dos computadores
Porquê evitar deixar uma porta de segurança aberta?|Permite contornar o leitor|O leitor apaga os registos|Os cartões perdem a validade
Um uniforme de manutenção prova autorização?|Não, é preciso validar a visita|Sim, se tiver logótipo|Sim, em horário laboral
Como confirmas a autorização de um visitante?|Consulto a receção pelo contacto oficial|Aceito um cartão de visita|Pergunto se conhece o diretor
O que é engenharia social?|Manipular pessoas para obter acesso ou dados|Organizar horários de equipas|Construir redes informáticas
Porque pode a cortesia facilitar uma intrusão?|A pressão para ajudar pode levar a ignorar regras|A simpatia altera permissões|Um favor transfere a autorização
Perdeste o cartão. Que fazes primeiro?|Comunico a perda para o bloquear|Espero que alguém o entregue|Peço um duplicado sem avisar`,
`Um intruso chega aos servidores. Que risco existe mesmo sem conhecer as palavras-passe?|Pode desligar equipamentos e interromper serviços|Nenhum se houver antivírus|Só pode consultar dados públicos
Uma pessoa com caixas pede que abras uma porta restrita. Como ajudas?|Chamo alguém que possa validar a entrada|Abro e registo o nome depois|Empresto o cartão por instantes
Porque comunicar tentativas de entrada mesmo sem danos visíveis?|Os responsáveis podem relacionar incidentes e agir|Só assim os cartões ficam ativos|A comunicação substitui o controlo de acessos
Identificação e autorização distinguem-se como?|Uma confirma quem és e outra o que podes fazer|Ambas garantem entrada livre|A autorização apenas confirma o nome
Que risco há numa foto do cartão mesmo sem o PIN?|Os dados visíveis podem facilitar a falsificação|A foto desativa o cartão|Sem PIN não há risco
Que medidas em conjunto reduzem o tailgating?|Validação individual e acompanhamento de visitantes|Cartões por turma e portas abertas|Câmaras sem controlo de entradas`],
  2: [
`O que é phishing?|Uma fraude em que alguém se faz passar por uma entidade de confiança|Um filtro de correio|Uma atualização de segurança
Que pretende normalmente quem pratica phishing?|Obter dados ou pagamentos por engano|Verificar a velocidade da rede|Corrigir dados públicos
Que sinal sugere fraude num e-mail?|Um domínio parecido mas diferente do oficial|Uma assinatura longa|Uma saudação formal
Um e-mail do banco pede a palavra-passe completa. Que fazes?|Recuso e aviso o banco|Envio em duas mensagens|Respondo se tiver logótipo
Ganhaste um prémio inesperado. Que fazes?|Verifico a promoção por um canal independente|Pago a taxa de entrega|Envio a identificação
Porquê verificar o endereço do remetente?|O nome apresentado pode ser imitado|O endereço garante que o anexo é seguro|O nome é sempre verificado
Uma mensagem sem erros é segura?|Não, uma fraude pode estar bem escrita|Sim, se for formal|Sim, se estiver em português`,
`O que é smishing?|Phishing por SMS|Fraude por chamada de voz|Clonagem de cartões
O que é vishing?|Phishing por voz|Fraude apenas por SMS|Roubo de ficheiros por USB
Porquê criar urgência numa mensagem fraudulenta?|Para reduzir o tempo de reflexão|Para acelerar a entrega do e-mail|Para validar a identidade
A tua conta será bloqueada em dez minutos, diz um e-mail. Que fazes?|Abro diretamente a aplicação oficial|Uso o botão do e-mail|Respondo com o código recebido
Um amigo envia um pedido estranho. Como confirmas?|Contacto-o por outro canal conhecido|Respondo à mesma mensagem|Confio na foto
Um SMS pede dados para entregar uma encomenda. Que fazes?|Consulto diretamente a transportadora|Preencho se houver cadeado|Envio só os dados do cartão
Um logótipo oficial prova autenticidade?|Não, é fácil copiá-lo|Sim, se estiver nítido|Sim, se tiver as cores certas`,
`Como validas uma cobrança enviada em nome das Finanças?|Entro diretamente no Portal das Finanças|Ligo para o número da mensagem|Comparo apenas o logótipo
O que distingue o spear phishing?|A personalização dirigida a um alvo|O envio exclusivo por SMS|A ausência de dados pessoais
Introduziste uma palavra-passe num site falso. Que fazes?|Mudo-a no serviço oficial e onde a reutilizei e termino sessões|Apago apenas o histórico|Bloqueio só o remetente
Como ajuda um segundo fator perante phishing?|Uma palavra-passe roubada pode não bastar para entrar|Impede qualquer página falsa|Torna seguro partilhar códigos
Porquê denunciar um e-mail fraudulento?|Ajuda a detetar e bloquear campanhas semelhantes|Recupera automaticamente o dinheiro|Muda todas as palavras-passe
Uma voz familiar pede dinheiro com urgência. Como excluis uma imitação por IA?|Ligo para o contacto habitual e confirmo o pedido|Confio no tom de voz|Peço outro áudio no mesmo chat`],
  3: [
`O que é uma rede informática?|Dispositivos ligados que comunicam entre si|Uma pasta de documentos|Um programa de edição
O que é uma intrusão numa rede?|Um acesso sem autorização|Uma atualização do router|Uma quebra de energia
Para que serve a palavra-passe do Wi-Fi?|Limitar quem se pode ligar|Aumentar o alcance|Ocultar o nome da rede
Porquê evitar palavras-passe simples?|São mais fáceis de adivinhar|Reduzem a velocidade|Impedem atualizações
Que risco existe no Wi-Fi público?|Ligar a uma rede falsa|Perder sempre todos os dados|Desativar o PIN do telemóvel
Para que serve uma firewall?|Filtrar tráfego segundo regras|Guardar palavras-passe|Aumentar o sinal
Podes divulgar o acesso ao Wi-Fi escolar a desconhecidos?|Não, só pessoas autorizadas devem usá-lo|Sim, no recreio|Sim, se for por mensagem privada`,
`Porquê atualizar o router?|Para corrigir falhas de segurança|Para apagar o histórico dos computadores|Para substituir a palavra-passe do e-mail
Vês um dispositivo desconhecido na rede doméstica. Que fazes?|Confirmo os equipamentos da casa e aviso o administrador|Acedo aos ficheiros do dispositivo|Publico os dados da rede
O que distingue uma rede privada de uma pública quanto ao acesso?|A privada restringe o acesso a um grupo autorizado|A privada nunca tem Internet|A pública nunca usa encriptação
Que protege a encriptação Wi-Fi?|Os dados em trânsito na ligação sem fios|Os documentos impressos|A identidade de todos os sites
O que são WPA2 e WPA3?|Protocolos de segurança Wi-Fi|Modelos de antenas|Versões de navegador
Porquê mudar a senha de administração predefinida do router?|Pode ser conhecida por terceiros|É sempre igual ao nome da rede|Aumenta a cobertura
O nome do café no Wi-Fi garante que é a rede do café?|Não, o nome pode ser copiado|Sim, se o sinal for forte|Sim, se for gratuita`,
`Qual é a vantagem de isolar a rede de convidados?|Permite Internet sem expor dispositivos internos|Impede todas as fraudes|Aumenta a velocidade contratada
Porquê preferir dados móveis numa operação bancária fora de casa?|Reduz a exposição a pontos de acesso falsos|A rede móvel substitui a autenticação|O Wi-Fi desativa sempre o HTTPS
Que risco cria uma câmara inteligente desatualizada?|Falhas conhecidas podem expor a rede e imagens|Só afeta a resolução|Nenhum se o computador tiver antivírus
Que proteção oferece uma VPN?|Protege o tráfego até ao servidor VPN sem validar os sites|Garante anonimato absoluto|Bloqueia todas as páginas falsas
Que indício de intrusão merece investigação?|Alterações inesperadas nas configurações do router|Uma página isolada demora a abrir|A bateria do portátil está fraca
Que estratégia protege melhor a rede escolar?|Separar redes, atualizar equipamentos e limitar acessos|Partilhar uma senha entre todos|Ocultar o nome da rede como única medida`],
  4: [
`O que é roubo de informação?|Obter dados sem autorização|Arquivar documentos próprios|Atualizar ficheiros
O que são dados pessoais?|Informações que identificam alguém direta ou indiretamente|Apenas palavras-passe|Apenas dados bancários
O que deves manter privado?|Códigos de recuperação da conta|Horário público do museu|Previsão meteorológica
Porquê proteger os documentos no computador?|Para evitar consultas e alterações indevidas|Para ocuparem menos espaço|Para dispensar atualizações
Que palavra-passe é mais forte?|Uma sequência longa, única e imprevisível|O nome seguido do ano|A data de nascimento invertida
Porquê usar senhas diferentes?|Uma fuga num serviço não expõe a mesma senha nos outros|Para acelerar o início de sessão|Para evitar receber publicidade
Porquê bloquear o PC ao sair?|Para impedir o uso da sessão aberta|Para apagar ficheiros recentes|Para terminar as atualizações`,
`Para que serve um gestor de palavras-passe?|Gerar e guardar senhas de forma protegida|Publicar senhas da equipa|Substituir o antivírus
O que acrescenta a autenticação de dois fatores?|Uma prova de identidade de outro tipo|Uma segunda cópia da senha|Um segundo nome de utilizador
O que é um backup?|Uma cópia que permite recuperar dados|Um atalho para o original|Uma pasta vazia
Para que serve encriptar documentos?|Tornar o conteúdo ilegível sem a chave adequada|Impedir que sejam apagados|Garantir que não contêm vírus
Que risco há em guardar senhas em texto simples?|Quem ler o ficheiro vê as senhas|O ficheiro expira|As senhas ficam automaticamente públicas
O que significa RGPD?|Regulamento Geral sobre a Proteção de Dados|Registo Geral de Perfis Digitais|Rede Global de Privacidade Digital
Que cuidado deves ter num computador partilhado?|Terminar sessões e remover ficheiros descarregados|Fechar apenas o monitor|Guardar a senha no navegador`,
`Antes de enviar um documento pessoal por mensagem, que verificas?|Necessidade, destinatário e segurança do canal|Apenas se o contacto está online|Apenas o tamanho do ficheiro
Enviaste dados confidenciais à pessoa errada. Que fazes?|Revogo o acesso se possível e aviso o responsável imediatamente|Apago só a minha cópia|Espero que a pessoa responda
Porque rever as permissões de uma aplicação?|Para permitir apenas os acessos necessários à função|Para conceder tudo de uma vez|Para evitar atualizações
Que risco tem uma ligação pública para um documento na nuvem?|Pode ser reencaminhada e usada por terceiros|Só funciona para o primeiro destinatário|Expira sempre após uma leitura
Uma fuga expôs as tuas credenciais. Que fazes?|Altero as senhas afetadas, ativo MFA e verifico atividade|Mudo só a foto de perfil|Apago o aviso
Como preparas um telemóvel para uma eventual perda?|Bloqueio forte, encriptação, cópias e localização remota|PIN anotado na capa|Apenas uma cópia no próprio aparelho`],
  5: [
`O que significa clonar um cartão?|Copiar dados do cartão para uso fraudulento|Renovar um cartão caducado|Pedir um cartão virtual
Para que serve o PIN?|Confirmar a autorização de operações|Identificar o banco|Mostrar o saldo
Porquê tapar o teclado ao marcar o PIN?|Para impedir que o observem ou filmem|Para melhorar a leitura do cartão|Para evitar taxas
O que é o CVV ou CVC?|Um código de segurança usado em pagamentos|O PIN do Multibanco|O número da conta
É seguro enviar uma foto do cartão?|Não, pode expor dados de pagamento|Sim, se a mensagem desaparecer|Sim, se não mostrar o PIN
Porquê guardar o PIN separado do cartão?|Para evitar que alguém encontre ambos juntos|Para evitar danificar o chip|Para renovar o PIN
Perdeste o cartão. Que fazes?|Bloqueio-o e contacto o banco|Espero pelo extrato|Mudo só a senha do e-mail`,
`Antes de usar um Multibanco, que verificas?|Se há peças soltas ou estranhas no leitor e teclado|Se o ecrã é grande|Se imprime recibos
Há uma peça suspeita no leitor. Que fazes?|Evito a máquina e aviso o banco|Testo com o cartão|Retiro a peça sozinho
O que é skimming?|Cópia ilícita de dados do cartão durante a leitura|Pagamento por aproximação|Validação de uma transferência
Para que servem os alertas de movimentos?|Detetar rapidamente operações estranhas|Impedir qualquer pagamento|Substituir o PIN
O que é um cartão virtual?|Dados de cartão gerados para pagamentos digitais|Uma fotografia do cartão|Um recibo eletrónico
Que vantagem oferece o MB NET?|Gerar cartões virtuais com limite de utilização|Garantir a entrega da compra|Certificar a loja
Deves ditar um código bancário recebido por SMS?|Não, pode autorizar operações|Sim, a quem souber o meu nome|Sim, se a chamada parecer oficial`,
`Uma loja oferece preços muito baixos. Que verificas antes de pagar?|Identidade do vendedor, reputação externa e proteção do pagamento|Apenas o desconto|Só o cadeado
Um comprador pede que associes o número dele ao teu MB WAY para receber dinheiro. Que fazes?|Recuso, isso pode dar-lhe acesso à minha conta|Associo e retiro depois|Sigo os passos se enviar um recibo
Detetaste um pagamento desconhecido. Como reages?|Bloqueio o cartão e comunico a operação ao banco pelo canal oficial|Espero outro débito|Contacto um número enviado por SMS inesperado
Que benefício têm os limites de utilização?|Restringem os montantes de possíveis perdas|Impedem a cópia dos dados|Substituem a verificação de movimentos
Antes de confirmar um pagamento por QR, que conferes?|Origem do código, destinatário e valor na aplicação|Só a forma do código|Apenas se a leitura foi rápida
Um suposto funcionário do banco pede os dados completos do cartão. Que fazes?|Desligo e contacto o banco pelo número oficial|Confio se souber o meu IBAN|Dito os dados exceto o nome`],
  6: [
`O que é a Surface Web?|Páginas públicas indexadas por motores de pesquisa comuns|Todas as mensagens privadas|Apenas redes sociais
O que é a Deep Web?|Conteúdos web fora dos índices dos motores de pesquisa comuns|Só páginas ilegais|Todos os sites públicos pesquisáveis
O que é a Dark Web?|Uma parte da web acessível por redes ou ferramentas específicas|Todo o conteúdo privado|A Internet durante a noite
Toda a Deep Web é ilegal?|Não, inclui muitos serviços legítimos|Sim, por não ser indexada|Sim, exceto sites de notícias
Porque pertence a caixa de e-mail privada à Deep Web?|As mensagens exigem acesso e não estão no índice público|O e-mail nunca usa a Internet|As mensagens são sempre anónimas
Que parte de uma plataforma escolar pertence à Deep Web?|As notas privadas após autenticação|A página inicial indexada|O anúncio público indexado
Qual é um uso legítimo da Deep Web?|Consultar o processo clínico num portal privado|Ler uma notícia indexada|Pesquisar imagens públicas indexadas`,
`Como se relacionam Dark Web e Deep Web?|A Dark Web é uma parte da Deep Web|São exatamente iguais|A Deep Web faz parte da Surface Web
Porque pode um conteúdo não aparecer nas pesquisas?|Pode exigir autenticação|É sempre ilegal|É necessariamente recente
O que é indexar uma página?|Registá-la num índice que permite encontrá-la em pesquisas|Encriptar o conteúdo|Eliminar o endereço
Que risco existe ao explorar serviços desconhecidos na Dark Web?|Fraudes e ficheiros maliciosos|Perda automática do acesso à Internet|Obrigação de divulgar o nome
O anonimato online é absoluto?|Não, ações e dados podem revelar a identidade|Sim, em modo privado|Sim, com uma alcunha
Porquê evitar ficheiros de origem desconhecida?|Podem instalar software malicioso|São sempre demasiado grandes|Não funcionam fora do site
Comprar produtos ilegais online pode ter consequências?|Sim, pode haver responsabilidade criminal|Não, se a compra for privada|Não, se o vendedor for estrangeiro`,
`Porque têm valor os dados pessoais roubados?|Podem facilitar usurpação de identidade e fraudes dirigidas|Permitem aumentar o sinal Wi-Fi|Só têm valor se incluírem fotografias
O teu e-mail surge numa fuga de dados. Qual é a resposta adequada?|Confirmo os dados expostos, protejo as contas afetadas e vigio fraudes|Publico a lista para avisar todos|Ignoro se ainda consigo entrar
Porque é importante a privacidade para jornalistas?|Pode proteger fontes de represálias|Garante a verdade das notícias|Dispensa verificação dos factos
Usar uma tecnologia de anonimato prova um crime?|Não, também protege comunicações legítimas|Sim, em qualquer contexto|Sim, se ocultar a localização
Como distingues privacidade legítima de atividade ilegal?|Avalio os atos, a autorização e a lei aplicável|Verifico apenas se existe anonimato|Considero ilegal qualquer área privada
Qual é a ordem correta: Surface Web, Deep Web, Dark Web?|Notícia indexada, notas privadas, serviço oculto numa rede específica|Notas privadas, notícia indexada, página pública|Serviço oculto, notícia indexada, notas privadas`],
  7: [
`O que é um URL?|O endereço de um recurso na Internet|Um código de acesso|Um formato de imagem
O que é um domínio?|Um nome que identifica um endereço na Internet|Um tipo de vírus|Uma senha de rede
Que sinal torna uma ligação suspeita?|O domínio imita uma marca com uma letra trocada|O endereço começa por https|A página tem imagens
Porquê verificar antes de clicar?|O texto visível pode esconder outro destino|Para aumentar a velocidade|Para reduzir o tamanho do endereço
O que indica HTTPS?|A ligação ao site está protegida por encriptação|A empresa é honesta|Os ficheiros são seguros
O cadeado garante que o site é legítimo?|Não, um site fraudulento também pode usar HTTPS|Sim, para compras|Sim, se pedir uma senha
Uma ligação enviada por um amigo é sempre segura?|Não, a conta pode estar comprometida|Sim, se estiver nos contactos|Sim, num grupo privado`,
`Que risco têm os links encurtados?|Escondem o destino final à primeira vista|Desativam o antivírus|Apagam o histórico
No computador, como pré-visualizas o destino de um link?|Passo o ponteiro por cima sem clicar e leio o endereço|Clico duas vezes|Atualizo a página
Porquê conferir a grafia do domínio?|Uma pequena alteração pode levar a outro site|Domínios curtos são sempre seguros|Erros impedem sempre a abertura
O que é uma página falsa de autenticação?|Uma imitação para recolher credenciais|Um aviso de sessão terminada|Uma página oficial em manutenção
Que cuidado tens com um QR público?|Verifico se foi substituído e confirmo o destino|Confio em qualquer autocolante|Abro logo se estiver num cartaz
O que é quishing?|Phishing através de códigos QR|Um pagamento por aproximação|Uma aplicação de mensagens
Um anúncio diz que o PC está infetado. Que fazes?|Fecho-o e verifico com a ferramenta de segurança instalada|Instalo o programa sugerido|Ligo para o número do anúncio`,
`Uma ligação iniciou uma transferência inesperada. Que fazes?|Cancelo e não executo o ficheiro|Abro para ver a origem|Retiro a extensão
Porquê abrir a aplicação oficial do banco diretamente?|Evita seguir um redirecionamento fraudulento numa mensagem|Dispensa verificar pagamentos|Elimina a necessidade de autenticação
Um comentário promete apoio ao cliente por link. Que risco existe?|Um impostor pode encaminhar para uma página de recolha de dados|Comentários são sempre moderados antes da publicação|Só há risco se tiver poucas reações
O navegador alerta para um certificado inválido ao entrar no banco. Que fazes?|Interrompo o acesso e confirmo pelo canal oficial|Ignoro se reconhecer o aspeto|Uso uma janela privada para continuar
Clicaste num link suspeito. Como avalias o que fazer?|Fecho a página, verifico transferências e protejo credenciais se as introduzi|Limpo só o histórico|Volto a abrir para confirmar
Antes de preencher dados num link recebido, que confirmas?|Domínio, pedido por canal independente e necessidade dos dados|Cores e logótipo|Número de campos do formulário`],
  8: [
`O que é malware?|Software criado para causar danos ou abusar de sistemas|Uma cópia de segurança|Um erro de digitação
O que é um vírus informático?|Código que infeta ficheiros e se replica|Um componente avariado|Uma atualização automática
O que é um cavalo de Troia?|Software malicioso disfarçado de programa legítimo|Um filtro de spam|Uma proteção de rede
O que é ransomware?|Malware que bloqueia dados ou sistemas e exige resgate|Uma ferramenta de cópia|Um gestor de pagamentos
O que é spyware?|Software que recolhe informações às escondidas|Um navegador privado|Uma aplicação de notas
Para que serve um antivírus?|Detetar e bloquear software malicioso|Criar senhas|Reparar o teclado
Porque atualizar o antivírus?|Para melhorar a deteção de novas ameaças|Para substituir os backups|Para impedir todos os erros humanos`,
`Que risco têm os anexos inesperados?|Podem conter código malicioso|São sempre publicidade|Só ocupam espaço
O que indica .exe no Windows?|Um programa executável|Uma imagem comprimida|Um documento de texto
Um PDF pode ser perigoso?|Sim, pode conter ligações maliciosas|Não, porque é um documento|Só se tiver muitas páginas
Como tratas um ZIP inesperado?|Confirmo a origem e verifico o conteúdo antes de abrir|Executo tudo depois de extrair|Confio se tiver senha
Porquê evitar programas de origem duvidosa?|Podem ter sido alterados para incluir malware|Nunca têm interface gráfica|São sempre pagos
Que risco adicional tem o software pirateado?|Pode incluir alterações maliciosas e ficar sem atualizações|Tem proteção adicional|Funciona apenas sem Internet
Encontraste uma pen USB no recreio. Que fazes?|Entrego-a à escola sem a ligar|Procuro o dono nos ficheiros|Ligo-a ao computador da biblioteca`,
`Porquê evitar macros num documento inesperado?|Podem executar instruções maliciosas|Só alteram a cor do texto|Desligam sempre o computador
No Windows, o que indica fotografia.jpg.exe?|É um executável disfarçado de imagem|É uma fotografia JPEG normal|É uma imagem protegida
Que conjunto de sinais justifica investigar malware?|Programas desconhecidos e proteção desativada sem explicação|Uma bateria descarregada|Uma tecla partida
Que backup ajuda mais perante ransomware?|Uma cópia isolada e testada antes da infeção|Um atalho para os ficheiros|Uma pasta sempre sincronizada sem versões
O antivírus isolou um ficheiro. Como procedes?|Mantenho-o em quarentena e peço avaliação se necessário|Restauro-o porque reconheço o nome|Desativo a proteção para o testar
Após abrires um anexo, os ficheiros começam a mudar de nome sozinhos. Que fazes?|Desligo o equipamento da rede e aviso o suporte|Ligo o disco de backups|Envio o anexo aos colegas`],
  9: [
`O que é o acesso remoto?|Acesso a um dispositivo a partir de outro pela rede|Uma ligação ao carregador|Uma cópia impressa
Qual é um uso legítimo do controlo remoto?|Assistência técnica autorizada|Consulta sem permissão|Recolha secreta de senhas
Que risco corres ao dar controlo a um estranho?|Pode consultar e alterar ficheiros|Só pode ver a hora|Só pode mexer no volume
O que é uma burla de falso suporte?|Fingir ser técnico para obter acesso ou dinheiro|Uma atualização programada|Um pedido de ajuda do utilizador
Um técnico telefona sem aviso a dizer que tens vírus. Que fazes?|Desligo e confirmo com o suporte oficial|Aceito a ligação|Instalo a aplicação indicada
Partilhas códigos de acesso remoto com desconhecidos?|Não, podem permitir acesso ao PC|Sim, se forem temporários|Sim, se souberem o meu nome
É seguro abrir o banco numa sessão remota de assistência?|Não, termino a sessão antes de entrar|Sim, se usar HTTPS|Sim, se esconder o saldo`,
`Porquê confirmar a identidade do técnico?|Para evitar conceder acesso a um impostor|Para acelerar a rede|Para ativar a garantia
O que pode ficar visível numa sessão remota?|Documentos e notificações no ecrã|Só o fundo do ambiente de trabalho|Apenas os nomes dos programas
Como se distingue partilhar só o ecrã de dar controlo?|O controlo permite também interagir com o sistema|A partilha só permite escrever|Não existe diferença
O cursor move-se sozinho e abre ficheiros. Que fazes?|Interrompo a ligação e peço ajuda de confiança|Abro o banco para verificar o saldo|Introduzo a senha de administrador
Porquê obter ferramentas remotas de fontes oficiais?|Para reduzir o risco de versões adulteradas|Para impedir qualquer abuso futuro|Para dar acesso a todos os técnicos
Que preparas antes de uma assistência remota?|Confirmo o pedido e fecho dados sensíveis|Abro todas as contas|Desativo a proteção
Um técnico exige pagamento imediato em cartões-presente. Que fazes?|Interrompo o contacto e denuncio a tentativa|Pago metade|Envio os códigos por fotografia`,
`Que significa permitir acesso não supervisionado?|Pode haver novas ligações sem aprovação local a cada vez|É sempre preciso aceitar presencialmente|A sessão é só de leitura
Porquê desativar acessos remotos sem uso?|Reduz as vias de entrada que ficam disponíveis|Apaga os ficheiros temporários|Impede mensagens fraudulentas
Como detetas aplicações remotas não autorizadas?|Revejo programas instalados e arranque com o suporte|Consulto apenas o histórico do navegador|Verifico só os atalhos visíveis
Após uma sessão autorizada, que verificas?|Se a ligação terminou e as permissões temporárias foram revogadas|Se o monitor ficou desligado|Se o técnico guardou o código
Um estranho controlou o PC. Como proteges as contas?|Isolo o PC, peço avaliação e altero credenciais noutro dispositivo seguro|Uso o mesmo PC de imediato para mudar senhas|Apago só o registo da chamada
Que regra recomendarias a um familiar?|Iniciar o contacto pelo canal oficial e supervisionar a ajuda|Confiar em chamadas com número local|Permitir acesso permanente por conveniência`],
  10: [
`O que é roubo de identidade?|Usar dados alheios para se fazer passar por alguém|Mudar a própria alcunha|Recuperar uma conta própria
O que é a identidade digital?|Conjunto de dados que nos representam online|Só o modelo de telemóvel|Uma ligação à Internet
Que dados podem ajudar alguém a imitar-te?|Nome, fotografia e dados biográficos|Previsão do tempo|Resultados desportivos públicos
Porquê evitar publicar o Cartão de Cidadão?|Expõe identificadores que podem ser usados em fraudes|O cartão perde a validade|A foto bloqueia o PIN
Que risco traz divulgar morada, telefone e data de nascimento?|Facilita falsos pedidos em teu nome|Aumenta a segurança da conta|Impede a criação de perfis falsos
O que é um perfil falso que usurpa identidade?|Uma conta que imita outra pessoa sem consentimento|Uma conta privada|Uma conta sem fotografia
Para que servem as definições de privacidade?|Limitar quem vê os dados e publicações|Eliminar todas as cópias online|Confirmar todos os seguidores`,
`Que sinal sugere uma conta impostora?|Um perfil duplicado pede dinheiro de forma inesperada|Uma foto recente|Uma publicação antiga
Criaram uma conta com o teu nome e foto. Que fazes?|Guardo provas, denuncio e aviso os contactos|Publico o meu documento para provar quem sou|Envio a senha ao perfil
O que é a pegada digital?|Rasto de dados deixado pelas atividades online|Um sensor biométrico|Um código de recuperação
Que risco tem publicar a localização em direto?|Revela onde estás e pode indicar ausência de casa|Desliga o GPS|Apaga publicações antigas
Que perigo apresentam questionários sobre a tua infância?|Podem recolher respostas a perguntas de recuperação|Alteram a idade no documento|Bloqueiam o navegador
Porquê evitar dados pessoais nas senhas?|Podem ser descobertos nas redes sociais|São difíceis de memorizar|São sempre proibidos
O que é um deepfake?|Conteúdo sintético que pode imitar a aparência ou voz de alguém|Qualquer imagem desfocada|Uma conta sem publicações`,
`Como pode a IA facilitar uma burla de identidade?|Pode simular a voz de alguém num pedido urgente|Garante que as chamadas são autênticas|Impede a cópia de fotografias
Um familiar pede dinheiro de um número novo. Como confirmas?|Ligo para o número habitual ou confirmo presencialmente|Confio na foto|Peço uma mensagem de voz no mesmo chat
Porque proteger especialmente o e-mail?|Pode permitir repor senhas de outras contas|Nunca é alvo de fraude|Protege automaticamente o dispositivo
Perdeste o Cartão de Cidadão. Que fazes?|Peço o cancelamento pelos canais oficiais e comunico eventual furto|Espero pela validade terminar|Publico uma cópia para o procurar
Como identificas uso indevido das contas?|Revejo sessões, alertas e alterações que não reconheço|Conto apenas os seguidores|Mudo a cor do perfil
Suspeitas de fraude com a tua identidade. Que fazes?|Preservo provas, protejo contas e aviso serviços e autoridades|Apago todas as provas|Contacto apenas o suspeito`],
  11: [
`O que são fake news?|Conteúdos falsos apresentados como notícias|Qualquer texto de opinião|Todas as notícias antigas
O que é desinformação?|Conteúdo falso ou enganador difundido para enganar|Uma correção pública|Uma pergunta sem resposta
Porque se fabricam notícias falsas?|Para influenciar opiniões ou ganhar dinheiro com cliques|Para confirmar factos|Para corrigir fontes
Como verificas uma notícia?|Procuro a fonte original e confirmações independentes|Conto as reações|Leio apenas o título
Porquê identificar o autor?|Para avaliar credibilidade e possíveis interesses|Para garantir que tudo é verdade|Para contar os seguidores
Porquê verificar a data?|Uma notícia antiga pode ser apresentada como atual|Notícias recentes são sempre verdadeiras|Textos antigos são sempre falsos
Milhares de partilhas provam que uma notícia é verdadeira?|Não, popularidade não é prova|Sim, se forem rápidas|Sim, se amigos partilharem`,
`O que distingue um erro partilhado de uma mentira deliberada?|A intenção de enganar|O tamanho da mensagem|O número de leitores
Que caracteriza um título sensacionalista?|Exagera para provocar uma reação forte|Apresenta sempre dados verificados|Identifica todas as fontes
O que é clickbait?|Um título ou imagem concebido para atrair cliques|Uma ferramenta de verificação|Uma citação científica
Como distingues um facto de uma opinião?|Um facto é verificável e uma opinião exprime uma apreciação|Uma opinião tem sempre números|Um facto depende dos gostos
Porque consultar fontes independentes?|Várias páginas podem repetir o mesmo erro original|O primeiro resultado é sempre falso|Basta comparar títulos iguais
Como pode uma foto verdadeira enganar?|Com uma legenda que altera o local ou a data|Só se os píxeis forem alterados|Uma foto autêntica nunca engana
Para que serve a pesquisa inversa de imagens?|Encontrar utilizações anteriores e investigar o contexto|Provar automaticamente a autenticidade|Apagar cópias da Internet`,
`Como pode a IA alimentar notícias falsas?|Pode criar imagens realistas de acontecimentos inventados|Só consegue reproduzir factos reais|Assinala sempre os conteúdos falsos
O que é uma bolha informativa?|Exposição sobretudo a ideias que confirmam as nossas opiniões|Um arquivo de notícias antigas|Uma página sem anúncios
Como influenciam os algoritmos as opiniões?|Ao priorizar conteúdos que prendem a atenção, podem limitar perspetivas|Mostram sempre todas as fontes por igual|Apenas corrigem a ortografia
Que consequência pode ter uma notícia falsa sobre saúde?|Levar a abandonar tratamentos eficazes|Garantir escolhas informadas|Afetar apenas quem a escreveu
Partilhaste uma notícia falsa. Como corriges o erro?|Retiro-a e divulgo a correção com fontes junto do mesmo público|Apago em silêncio e volto a partilhar|Acrescento apenas um ponto de interrogação
Um vídeo viral mostra uma declaração polémica. Como a verificas?|Procuro a gravação integral, a data e relatos independentes|Confio na sincronização dos lábios|Comparo apenas cópias do mesmo excerto`]
};

export const bank = Object.fromEntries(Object.entries(topics).map(([id, blocks]) => [
  id, blocks.map((block, level) => block.split('\n').map((line, index) => {
    const [text, ...options] = line.split('|');
    return {id:`${id}-${level}-${index}`, difficulty:levels[level], text, options};
  }))
]));

export function draw() {
  return Object.fromEntries(Object.entries(bank).map(([id, pools]) => [
    id, pools.map(pool => [randomInt(pool.length), randomInt(3)])
  ]));
}

export function selected(team, island) {
  const picks = team.draw?.[island.id];
  // Partidas anteriores e a Fortaleza usam as perguntas fixas originais.
  if (!picks) return island.questions;
  return picks.map(([index, correct], level) => {
    const q = bank[island.id][level][index];
    const options = [...q.options];
    [options[0], options[correct]] = [options[correct], options[0]];
    return {...q, options, correct, explanation:options[correct]};
  });
}
