/* =====================================================================
   PHUZA - PT / EN
   O HTML continua em portugues. Este ficheiro traduz o que esta no ecra
   (incluindo o que os scripts criam depois) e troca as cartas pelas da
   pasta en/. Para mudar uma traducao, edita o dicionario D em baixo.
   ===================================================================== */
(function () {
  "use strict";
  var KEY = "phuza_lang", lang = "pt";
  try { lang = localStorage.getItem(KEY) === "en" ? "en" : "pt"; } catch (e) {}
  var q = /[?&]lang=(en|pt)\b/.exec(location.search);
  if (q) { lang = q[1]; save(); }
  function save() { try { localStorage.setItem(KEY, lang); } catch (e) {} }

  // Cartas que nunca entram no baralho (nem em PT nem em EN)
  var RETIRADAS = /a34bb9fc2a4a76db/;

  /* ---------------- dicionario ---------------- */
  var D = {
 "Phuza | Jogo de desafios moçambicano para jogar no telemóvel|Phuza ": " Mozambican dare game you play on your phone",
 "Phuza: mais de 250 cartas de desafios para animar qualquer convívio. Joga grátis 10 cartas e desbloqueia o jogo completo a partir de 10 MT por M-Pesa, e-Mola ou mKesh. Maiores de 18 anos.": "Phuza: over 250 dare cards to liven up any get-together. Play 10 cards free and unlock the full game from 10 MT with M-Pesa, e-Mola or mKesh. 18+ only.",
 "Abrir menu": "Open menu",
 "Jogar": "Play",
 "Jogo grátis": "Free game",
 "Jogo pago": "Full game",
 "Como jogar": "How to play",
 "Como Funciona": "How it works",
 "Preços": "Pricing",
 "Perguntas": "FAQ",
 "Contacto": "Contact",
 "ESCONDIDO": "HIDDEN",
 "Jogo de desafios moçambicano": "Mozambican dare game",
 "Tira uma carta. Cumpre o desafio... ou bebe. Mais de 250 desafios para animar qualquer convívio, direto no teu telemóvel.": "Draw a card. Do the dare... or drink. Over 250 dares to liven up any get-together, right on your phone.",
 "JOGAR GRÁTIS": "PLAY FREE",
 "SABER MAIS": "LEARN MORE",
 "Ver os 3 tipos de cartas": "See the 3 card types",
 "ATENÇÃO - MAIORES DE 18 ANOS": "WARNING - 18+ ONLY",
 "Este jogo contém desafios adequados apenas para adultos. É obrigatório ter mais de 18 anos para jogar. Bebe com moderação e nunca conduzas depois de beber.": "This game contains dares for adults only. You must be over 18 to play. Drink responsibly and never drink and drive.",
 "Quatro passos, zero preparação. Funciona em qualquer telemóvel com internet.": "Four steps, zero setup. Works on any phone with internet.",
 "1. Junta a malta": "1. Gather your crew",
 "Chama os amigos, abre o Phuza no telemóvel e passa-o de mão em mão.": "Call your friends, open Phuza on your phone and pass it around.",
 "2. Tira uma carta": "2. Draw a card",
 "Cada toque revela um desafio aleatório. Ninguém sabe o que vem a seguir.": "Every tap reveals a random dare. Nobody knows what comes next.",
 "3. Cumpre... ou bebe": "3. Do it... or drink",
 "Faz o desafio da carta ou paga o preço. A escolha é tua, a diversão é garantida.": "Do the dare on the card or pay the price. Your choice, guaranteed fun.",
 "4. Conquista o título": "4. Claim the title",
 "No jogo completo tens uma tabela de pontuação. Quem cumprir mais desafios é o mais corajoso da turma.": "The full game has a scoreboard. Whoever does the most dares is the bravest of the group.",
 "EXPERIMENTAR GRÁTIS": "TRY IT FREE",
 "Porque vais gostar": "Why you'll love it",
 "Tudo o que precisas para uma noite que ninguém vai esquecer.": "Everything you need for a night nobody will forget.",
 "250+ cartas": "250+ cards",
 "Uma coleção grande de desafios criativos para manter a diversão por horas.": "A big collection of creative dares to keep the fun going for hours.",
 "Feito para o telemóvel": "Made for your phone",
 "Joga em casa, na praia ou no churrasco. Sem instalar nada: abres e jogas.": "Play at home, at the beach or at a barbecue. Nothing to install: open and play.",
 "Sempre diferente": "Always different",
 "As cartas saem por sorteio, por isso cada jogo é único e imprevisível.": "Cards are drawn at random, so every game is unique and unpredictable.",
 "Escolhe o teu tempo de jogo": "Choose your play time",
 "Experimenta grátis. Se gostares, paga só pelo tempo que vais usar.": "Try it free. If you like it, pay only for the time you'll use.",
 "Grátis": "Free",
 "10 cartas para experimentar": "10 cards to try",
 "1 hora": "1 hour",
 "12 horas": "12 hours",
 "24 horas": "24 hours",
 "250+ cartas e pontuação": "250+ cards and scoreboard",
 "COMPRAR 1 HORA": "BUY 1 HOUR",
 "COMPRAR 12 HORAS": "BUY 12 HOURS",
 "COMPRAR 24 HORAS": "BUY 24 HOURS",
 "Mais popular": "Most popular",
 "Melhor preço": "Best value",
 "Poupas 58% face a 1 hora": "Save 58% vs 1 hour",
 "Poupas 62% face a 1 hora": "Save 62% vs 1 hour",
 "Pagamento seguro pelo telemóvel (M-Pesa, e-Mola ou mKesh) através do PaySuite. Voltas automaticamente ao jogo depois de pagar e o tempo começa a contar nesse momento. O acesso fica ligado ao aparelho onde entraste.": "Secure mobile payment (M-Pesa, e-Mola or mKesh) through PaySuite. You return to the game automatically after paying and your time starts then. Access is tied to the device you signed in on.",
 "Perguntas frequentes": "Frequently asked questions",
 "O jogo é grátis?": "Is the game free?",
 "Tens 10 cartas grátis para experimentar. Para jogar com as 250+ cartas e a tabela de pontuação, escolhes um plano de 1 hora (10 MT), 12 horas (50 MT) ou 24 horas (90 MT).": "You get 10 free cards to try. To play with all 250+ cards and the scoreboard, pick a 1 hour (10 MT), 12 hour (50 MT) or 24 hour (90 MT) plan.",
 "Como pago?": "How do I pay?",
 "Escolhes o plano, és levado à página de pagamento do PaySuite e pagas pelo telemóvel (M-Pesa, e-Mola ou mKesh). Quando o pagamento termina, voltas automaticamente ao Phuza com o jogo aberto.": "Pick a plan, you'll be taken to the PaySuite payment page and pay with your phone (M-Pesa, e-Mola or mKesh). When it's done, you return to Phuza automatically with the game open.",
 "Quando começa a contar o tempo?": "When does the time start?",
 "Só quando voltas ao Phuza depois de pagar. No ecrã do jogo vês sempre quanto tempo falta.": "Only when you return to Phuza after paying. The game screen always shows the time left.",
 "Paguei e não consegui entrar. E agora?": "I paid and couldn't get in. What now?",
 "Fala connosco no": "Contact our",
 "suporte": "support",
 "com o comprovativo do pagamento. Resolvemos o teu acesso.": "with your proof of payment. We'll sort out your access.",
 "Posso jogar noutro telemóvel?": "Can I play on another phone?",
 "O acesso fica ligado ao aparelho onde entraste depois de pagar. Se precisares de mudar de aparelho durante o tempo pago, contacta o suporte.": "Access is tied to the device you signed in on after paying. If you need to switch devices during your paid time, contact support.",
 "Preciso de internet?": "Do I need internet?",
 "Sim. As cartas são carregadas pela internet, por isso precisas de dados móveis ou Wi-Fi.": "Yes. Cards load over the internet, so you need mobile data or Wi-Fi.",
 "Para quem é o Phuza?": "Who is Phuza for?",
 "Só para maiores de 18 anos. Joga com responsabilidade: ninguém é obrigado a beber, e quem bebe não deve conduzir.": "Adults over 18 only. Play responsibly: nobody has to drink, and if you drink, don't drive.",
 "Tens dúvidas ou precisas de ajuda?": "Questions or need help?",
 "A nossa equipa responde-te com gosto.": "Our team is happy to answer.",
 "FALAR CONNOSCO": "TALK TO US",
 "O jogo de desafios moçambicano para maiores de 18 anos": "The Mozambican dare game for over 18s",
 "Ligações do rodapé": "Footer links",
 "Início": "Home",
 "Contacto e suporte": "Contact and support",
 "Privacidade": "Privacy",
 "PHUZA. Todos os direitos reservados. | Jogo responsável - Maiores de 18 anos. Bebe com moderação.": "PHUZA. All rights reserved. | Play responsibly - 18+. Drink in moderation.",
 "Phuza | Jogo grátis: 10 cartas de desafios": "Phuza | Free game: 10 dare cards",
 "Experimenta o Phuza grátis: 10 cartas de desafios para jogar no telemóvel. Maiores de 18 anos.": "Try Phuza free: 10 dare cards to play on your phone. 18+ only.",
 "Clique em \"TIRAR UMA CARTA\" para revelar um desafio aleatório": "Tap \"DRAW A CARD\" to reveal a random dare",
 "Complete o desafio proposto ou... BEBA! 🍻": "Do the dare or... DRINK! 🍻",
 "⚠️ Apenas para maiores de 18 anos": "⚠️ Over 18s only",
 "TIRAR UMA CARTA": "DRAW A CARD",
 "JOGAR": "PLAY",
 "Fim da Versão Gratuita!": "End of the free version!",
 "Chegaste ao limite de 10 cartas grátis. Para continuar a jogar e aceder a mais desafios, considera adquirir a versão premium!": "You've reached the 10 free card limit. To keep playing and get more dares, get the premium version!",
 "IR PARA O PREMIUM": "GO PREMIUM",
 "Todas as fotos já foram exibidas!": "All cards have been shown!",
 "Compra novo acesso para recomeçar.": "Buy new access to start again.",
 "Phuza | Jogo pago: 250+ cartas e pontuação": "Phuza | Full game: 250+ cards and scoreboard",
 "Jogo completo do Phuza: 250+ cartas de desafios e tabela de pontuação. Planos de 1h, 12h ou 24h a partir de 10 MT.": "The full Phuza game: 250+ dare cards and a scoreboard. 1h, 12h or 24h plans from 10 MT.",
 "Contador de Pontos": "Scoreboard",
 "Jogadores:": "Players:",
 "Gerar Tabela": "Create table",
 "Jogador": "Player",
 "Bebeu": "Drank",
 "Fez": "Did it",
 "Pontos": "Points",
 "Vencedor:": "Winner:",
 "Empate:": "Tie:",
 "JOGO PAGO": "FULL GAME",
 "Escolhe quanto tempo queres jogar com as 250 cartas. Pagas por M-Pesa ou e-Mola.": "Choose how long you want to play with the 250 cards. Pay with M-Pesa or e-Mola.",
 "Importante:": "Important:",
 "depois de pagar, espera ser levado de volta automaticamente ao Phuza. Não feches a página do pagamento. O tempo começa a contar quando voltas. Maiores de 18 anos.": "after paying, wait to be taken back to Phuza automatically. Don't close the payment page. Your time starts when you return. 18+ only.",
 "Experimentar o jogo grátis": "Try the free game",
 "Este acesso já está a ser usado noutro aparelho.": "This access is already being used on another device.",
 "O teu acesso terminou ou é inválido.": "Your access has ended or is invalid.",
 "O teu tempo acabou. Escolhe um novo plano para continuar.": "Your time is up. Pick a new plan to continue.",
 "Acesso não validado. O jogo só abre automaticamente depois de pagares e voltares do PaySuite.": "Access not validated. The game only opens automatically after you pay and return from PaySuite.",
 "Phuza - Verificação": "Phuza - Verification",
 "A verificar...": "Checking...",
 "Falar com o suporte": "Contact support",
 "O teu código de suporte:": "Your support code:",
 "Abrir o jogo": "Open the game",
 "Ver planos": "See plans",
 "Estás a abrir o ficheiro do teu computador": "You're opening the file from your computer",
 "Isto só funciona no site publicado, não com duplo clique no ficheiro. Abre o endereço do site (começa por https://) no navegador.": "This only works on the published site. Open the site address (starting with https://) in your browser.",
 "Retorno não validado": "Return not validated",
 "Esta página só abre o jogo automaticamente quando voltas do pagamento no PaySuite. Links colados, partilhados ou atualizados não funcionam.": "This page only opens the game automatically when you return from a PaySuite payment. Pasted, shared or refreshed links don't work.",
 "Nada para verificar": "Nothing to verify",
 "Escolhe um plano para começar.": "Pick a plan to get started.",
 "Plano inválido": "Invalid plan",
 "Volta atrás e escolhe um plano.": "Go back and pick a plan.",
 "Link errado no config.js": "Wrong link in config.js",
 "Site ainda não configurado": "Site not configured yet",
 "Falta preencher o endereço do servidor (API) no ficheiro config.js.": "The server (API) address is missing in config.js.",
 "Link de pagamento em falta": "Payment link missing",
 "O teu navegador bloqueia o armazenamento": "Your browser is blocking storage",
 "Sai do modo privado/anónimo (ou ativa o armazenamento do site) e tenta de novo.": "Leave private/incognito mode (or allow site storage) and try again.",
 "Depois de pagar,": "After paying,",
 "espera ser levado de volta automaticamente": "wait to be taken back automatically",
 "ao Phuza. Não feches a página do PaySuite antes disso.": "to Phuza. Don't close the PaySuite page before that.",
 "Não foi possível preparar o pagamento": "Couldn't prepare the payment",
 "Muitas tentativas seguidas. Espera um pouco e tenta de novo.": "Too many attempts in a row. Wait a bit and try again.",
 "O servidor não aceita este site": "The server doesn't accept this site",
 "Não consegui chegar ao servidor": "Couldn't reach the server",
 "A confirmar o teu pagamento...": "Confirming your payment...",
 "Pagamento confirmado! A abrir o jogo...": "Payment confirmed! Opening the game...",
 "Pedido não encontrado neste aparelho": "Order not found on this device",
 "Pagaste noutro navegador ou aparelho? Manda o código abaixo ao suporte e libertamos o teu acesso.": "Did you pay on another browser or device? Send the code below to support and we'll unlock your access.",
 "Retorno já usado ou expirado": "Return already used or expired",
 "Este retorno só funciona uma vez e durante poucos minutos. Se já entraste, abre o jogo. Se não, usa o suporte.": "This return only works once and for a few minutes. If you already got in, open the game. If not, contact support.",
 "Este pedido já foi usado": "This order has already been used",
 "Já recebeste o acesso deste pedido. Abre o jogo no mesmo aparelho.": "You already got access for this order. Open the game on the same device.",
 "O plano pago não corresponde ao escolhido": "The paid plan doesn't match your choice",
 "Pagaste um plano diferente do que escolheste no site. Fala com o suporte com o código abaixo.": "You paid for a different plan from the one you chose. Contact support with the code below.",
 "O pedido demorou demasiado": "The order took too long",
 "O pedido foi feito há muito tempo. Fala com o suporte com o código abaixo.": "This order was made too long ago. Contact support with the code below.",
 "Não foi possível confirmar": "Couldn't confirm",
 "Tenta de novo ou fala com o suporte.": "Try again or contact support.",
 "Sem ligação ao servidor": "No connection to the server",
 "Verifica a tua ligação e recarrega esta página. O teu pagamento não se perde.": "Check your connection and reload this page. Your payment won't be lost.",
 "Contacto e suporte | Phuza": "Contact and support | Phuza",
 "Precisas de ajuda com o Phuza? Fala com o suporte por WhatsApp. Paguei e não consegui entrar? Vê aqui o que fazer.": "Need help with Phuza? Contact support on WhatsApp. Paid but couldn't get in? See what to do.",
 "Estamos aqui para ajudar. Fala connosco pelo canal que for mais fácil para ti.": "We're here to help. Reach us however is easiest for you.",
 "É o canal mais rápido para dúvidas e para resolver problemas com pagamentos.": "The fastest way to ask questions and fix payment problems.",
 "Olá! Preciso de ajuda com o Phuza.": "Hi! I need help with Phuza.",
 "Ola! Preciso de ajuda com o Phuza.": "Hi! I need help with Phuza.",
 "FALAR NO WHATSAPP": "CHAT ON WHATSAPP",
 "Horário:": "Hours:",
 "Paguei e não consegui entrar": "I paid and couldn't get in",
 "Não te preocupes: se o pagamento foi feito, o teu acesso pode ser libertado. Segue estes passos:": "Don't worry: if the payment went through, we can unlock your access. Follow these steps:",
 "Não pagues outra vez.": "Don't pay again.",
 "Antes de mais nada, espera 1 a 2 minutos e volta a abrir a página do jogo pago no mesmo navegador.": "First, wait 1 to 2 minutes and reopen the full game page in the same browser.",
 "Guarda o comprovativo.": "Keep your proof of payment.",
 "Tira uma captura da mensagem de confirmação (M-Pesa, e-Mola, mKesh ou PaySuite).": "Screenshot the confirmation message (M-Pesa, e-Mola, mKesh or PaySuite).",
 "Copia o código de suporte": "Copy the support code",
 ", se a página mostrou um (um texto comprido que começa por": ", if the page showed one (a long string starting with",
 ").": ").",
 "Envia-nos tudo": "Send us everything",
 ": comprovativo, plano escolhido (1h, 12h ou 24h) e o código. Verificamos o pagamento e libertamos o teu acesso.": ": proof of payment, chosen plan (1h, 12h or 24h) and the code. We'll check the payment and unlock your access.",
 "Olá! Paguei no Phuza e não consegui entrar. Plano: ___ . Envio o comprovativo e o código de suporte.": "Hi! I paid on Phuza and couldn't get in. Plan: ___ . I'm sending the proof of payment and support code.",
 "PEDIR AJUDA COM UM PAGAMENTO": "GET HELP WITH A PAYMENT",
 "Problemas comuns": "Common problems",
 "O acesso fica ligado ao navegador onde escolheste o plano. Se pagaste dentro de outra app (por exemplo, a app do M-Pesa) e voltaste por outro navegador, o sistema não reconhece o teu pedido. Envia-nos o comprovativo e o código de suporte e resolvemos.": "Access is tied to the browser where you chose the plan. If you paid inside another app (such as the M-Pesa app) and came back in another browser, the system won't recognise your order. Send us the proof of payment and support code and we'll fix it.",
 "O tempo acabou e quero continuar": "My time ran out and I want to continue",
 "Escolhe um novo plano na": "Pick a new plan on the",
 "página de preços": "pricing page",
 ". O novo tempo começa a contar quando voltares ao jogo.": ". The new time starts when you return to the game.",
 "As cartas não carregam": "The cards won't load",
 "Confirma que tens internet (dados móveis ou Wi-Fi) e recarrega a página. Se continuar, tira uma captura do ecrã e envia-nos.": "Check your internet (mobile data or Wi-Fi) and reload the page. If it continues, send us a screenshot.",
 "Quero jogar noutro telemóvel": "I want to play on another phone",
 "O acesso pago fica ligado ao primeiro aparelho onde entraste. Se precisares de mudar durante o tempo pago, contacta-nos com o teu comprovativo.": "Paid access is tied to the first device you signed in on. If you need to switch during your paid time, contact us with your proof of payment.",
 "Tenho um problema com um pagamento": "I have a payment problem",
 "Fala connosco com o comprovativo e analisamos o teu caso com atenção.": "Contact us with your proof of payment and we'll look into it carefully.",
 "Sugestões e parcerias": "Suggestions and partnerships",
 "Tens ideias para o Phuza, queres sugerir desafios ou propor uma parceria para um evento? Usa os mesmos contactos.": "Got ideas for Phuza, dare suggestions or an event partnership? Use the same contacts.",
 "Falar com o suporte no WhatsApp": "Contact support on WhatsApp",
 "💬 Suporte": "💬 Support",
 "Usamos cookies de análise (Google Analytics) para perceber como o site é usado e melhorar o jogo.": "We use analytics cookies (Google Analytics) to understand how the site is used and improve the game.",
 "Saber mais": "Learn more",
 "Recusar": "Decline",
 "Aceitar": "Accept",
 "Preferencias de cookies": "Cookie preferences",
 "Tens 18 anos ou mais?": "Are you 18 or older?",
 "O PHUZA tem desafios para adultos e fala de bebidas alcoólicas. Só podes entrar se já tiveres 18 anos completos.": "PHUZA has adult dares and mentions alcoholic drinks. You can only enter if you are at least 18.",
 "Sim, tenho 18 anos ou mais": "Yes, I'm 18 or older",
 "Não, tenho menos de 18": "No, I'm under 18",
 "Bebe com responsabilidade. Não é preciso beber para jogar. Se beberes, não conduzas.": "Drink responsibly. You don't need to drink to play. If you drink, don't drive.",
 "PHUZA | Só para maiores de 18 anos": "PHUZA | Over 18s only",
 "Este jogo é só para maiores de 18 anos.": "This game is for over 18s only.",
 "Obrigado por seres sincero. Volta quando tiveres 18 anos.": "Thanks for being honest. Come back when you're 18.",
 "Jogo de Desafios": "Dare Game",
 "Coloque os dedos na tela!": "Put your fingers on the screen!",
 "Preparem-se! Mais jogadores podem entrar!": "Get ready! More players can join!",
 "BEBA UM SHOT DE WHISKY, GIN OU UM GOLE DE CERVEJA!": "TAKE A SHOT OF WHISKY OR GIN, OR A SIP OF BEER!",
 "TIRE UMA PEÇA DE ROUPA!": "TAKE OFF ONE PIECE OF CLOTHING!",
 "BEIJE ALGUÉM DA RODA!": "KISS SOMEONE IN THE CIRCLE!",
 "ESCOLHA ALGUÉM E FAÇA UMA POSIÇÃO!": "PICK SOMEONE AND STRIKE A POSITION!",
 "DESAFIO EM DUPLA!": "PAIR CHALLENGE!",
 "JOGADORES INSUFICIENTES! Precisa de pelo menos 2 jogadores.": "NOT ENOUGH PLAYERS! You need at least 2.",
 "O JOGADOR BRANCO OBEDECE O JOGADOR VERDE!": "THE WHITE PLAYER OBEYS THE GREEN PLAYER!",
 "Política de privacidade | Phuza": "Privacy policy | Phuza",
 "Como o Phuza trata os teus dados: o que guardamos, durante quanto tempo, com quem partilhamos e como exerces os teus direitos.": "How Phuza handles your data: what we keep, for how long, who we share it with and how to use your rights.",
 "Política de privacidade": "Privacy policy",
 "Última atualização: 7 de dezembro de 2026": "Last updated: 7 December 2026",
 "O Phuza é um jogo de cartas de desafios, operado por Zeinlok (\"nós\"). Esta política explica, em linguagem simples, que dados tratamos, para quê, durante quanto tempo e como podes exercer os teus direitos. Só tens de usar o Phuza se tiveres": "Phuza is a dare card game run by Zeinlok (\"we\"). This policy explains in plain language what data we process, why, for how long and how you can use your rights. You may only use Phuza if you are",
 "18 anos ou mais": "18 or older",
 "1. Resumo": "1. Summary",
 "Não pedimos nome, e-mail nem palavra-passe para jogar.": "We don't ask for a name, email or password to play.",
 "Não recebemos o teu PIN, os dados do teu cartão nem o teu saldo. O pagamento é feito no PaySuite.": "We never receive your PIN, card details or balance. Payment happens on PaySuite.",
 "O acesso ao jogo pago é associado a um": "Access to the full game is linked to a",
 "código aleatório": "random code",
 "(PZ-XXXXXX) e ao teu aparelho, e não ao teu nome.": "(PZ-XXXXXX) and your device, not your name.",
 "Só usamos cookies de análise se aceitares. Podes mudar de ideias a qualquer momento no botão \"Cookies\", no rodapé.": "We only use analytics cookies if you accept. You can change your mind at any time with the \"Cookies\" button in the footer.",
 "Não vendemos dados a ninguém.": "We don't sell data to anyone.",
 "2. Que dados tratamos e porquê": "2. What data we process and why",
 "Dados": "Data",
 "Para quê": "Why",
 "Durante quanto tempo": "For how long",
 "Dados guardados no teu navegador": "Data stored in your browser",
 "(armazenamento local): identificador aleatório do aparelho, pedido de compra em curso, chave de acesso ao jogo pago e a tua escolha sobre cookies": "(local storage): random device identifier, pending order, full game access key and your cookie choice",
 "Fazer o acesso pago funcionar e manter o jogo aberto ao recarregar a página": "To make paid access work and keep the game open when you reload",
 "Até os apagares ou o acesso expirar. Ficam no teu aparelho.": "Until you delete them or access expires. They stay on your device.",
 "Pedido de compra": "Purchase order",
 "(no nosso servidor): código do pedido, plano escolhido, identificador aleatório do aparelho, estado, datas e hora de fim, código de utilizador PZ-": "(on our server): order code, chosen plan, random device identifier, status, dates and end time, PZ- user code",
 "Ligar o pagamento ao acesso certo e entregar o tempo comprado": "To match the payment to the right access and deliver the time bought",
 "2 dias se não for concluído; 30 dias se for concluído": "2 days if not completed; 30 days if completed",
 "Bilhete de retorno do pagamento": "Payment return ticket",
 ": plano, hora, informação técnica que o PaySuite junta ao endereço de retorno e o nome do site de onde vieste (até 300 caracteres)": ": plan, time, technical information PaySuite adds to the return address and the name of the site you came from (up to 300 characters)",
 "Confirmar que voltaste de um pagamento": "To confirm you returned from a payment",
 "15 minutos": "15 minutes",
 "Registo de acessos": "Access log",
 ": plano, código PZ-, referência curta do pedido, informação técnica do retorno e site de origem": ": plan, PZ- code, short order reference, technical return information and origin site",
 "Controlar fraudes e comparar acessos com pagamentos recebidos; apoiar o suporte": "To prevent fraud, check access against payments received and help support",
 "90 dias": "90 days",
 "Ligação acesso-aparelho": "Access-device link",
 ": identificador aleatório do aparelho": ": random device identifier",
 "Impedir que o mesmo acesso seja usado em vários aparelhos": "To stop the same access being used on several devices",
 "Até 26 horas": "Up to 26 hours",
 "Contadores de proteção contra abuso": "Abuse protection counters",
 ": contam pedidos por hora e incluem o teu endereço IP": ": count requests per hour and include your IP address",
 "Segurança e prevenção de abuso": "Security and abuse prevention",
 "Até 2 horas": "Up to 2 hours",
 "Dados de utilização do site": "Site usage data",
 "(Google Analytics 4),": "(Google Analytics 4),",
 "só com o teu consentimento": "only with your consent",
 ": páginas vistas, cliques em botões (por exemplo, o plano escolhido), tipo de aparelho e navegador, localização aproximada e identificadores de cookies de análise": ": pages viewed, button clicks (such as the chosen plan), device and browser type, approximate location and analytics cookie identifiers",
 "Perceber como o site é usado e melhorá-lo": "To understand how the site is used and improve it",
 "Conforme o período de retenção configurado no Google Analytics (no máximo 14 meses)": "According to the Google Analytics retention setting (14 months at most)",
 "Conversas de suporte": "Support conversations",
 "(WhatsApp): o teu número, nome do perfil e o que nos enviares, como comprovativos": "(WhatsApp): your number, profile name and anything you send, such as proof of payment",
 "Ajudar-te e resolver problemas com pagamentos": "To help you and fix payment problems",
 "Pelo tempo necessário para resolver o teu caso e cumprir obrigações legais": "As long as needed to resolve your case and meet legal obligations",
 "Sem o teu consentimento, não guardamos cookies de análise no teu aparelho. O Google pode receber apenas sinais técnicos mínimos, sem cookies.": "Without your consent we store no analytics cookies on your device. Google may only receive minimal technical signals, without cookies.",
 "3. Pagamentos": "3. Payments",
 "Os pagamentos são processados pelo": "Payments are processed by",
 "e pelo operador da tua carteira móvel (por exemplo, M-Pesa, e-Mola ou mKesh). Nunca vemos o teu PIN nem os dados do teu cartão. O PaySuite pode disponibilizar-nos informação da transação (como valor, data, referência e meio de pagamento), que usamos para conferir pagamentos e prestar suporte. Aplicam-se também as políticas do PaySuite e do teu operador.": "and your mobile wallet operator (such as M-Pesa, e-Mola or mKesh). We never see your PIN or card details. PaySuite may give us transaction information (amount, date, reference and method), which we use to check payments and provide support. PaySuite's and your operator's policies also apply.",
 "4. Com quem partilhamos dados": "4. Who we share data with",
 "Não vendemos nem alugamos os teus dados. Usamos prestadores de serviços que recebem informação técnica (como o endereço IP) quando o teu navegador carrega o site ou comunica com o servidor:": "We don't sell or rent your data. We use service providers that receive technical information (such as your IP address) when your browser loads the site or talks to the server:",
 ": alojamento do site.": ": site hosting.",
 ": servidor de acesso e pagamentos (Workers e KV) e rede de distribuição (cdnjs) das bibliotecas Bootstrap e Font Awesome.": ": access and payment server (Workers and KV) and delivery network (cdnjs) for the Bootstrap and Font Awesome libraries.",
 ": Google Analytics (com o teu consentimento) e Google Fonts.": ": Google Analytics (with your consent) and Google Fonts.",
 ": alojamento das imagens das cartas.": ": hosting of card images.",
 "e operadores de carteira móvel: pagamentos.": "and mobile wallet operators: payments.",
 ": se falares connosco por esse canal.": ": if you contact us there.",
 "Também podemos divulgar dados se a lei ou uma autoridade competente o exigir.": "We may also disclose data if the law or a competent authority requires it.",
 "5. Transferências para fora de Moçambique": "5. Transfers outside Mozambique",
 "Estes prestadores operam fora de Moçambique, por isso os teus dados podem ser tratados noutros países. Escolhemos fornecedores conhecidos e que descrevem medidas de segurança nas suas próprias políticas.": "These providers operate outside Mozambique, so your data may be processed in other countries. We choose well-known providers that describe their security measures in their own policies.",
 "6. Os teus direitos": "6. Your rights",
 "Podes pedir-nos acesso aos dados que temos sobre ti, correção, apagamento ou limitação do tratamento, e podes opor-te a certos tratamentos. Podes também retirar o consentimento para cookies de análise a qualquer momento, no botão \"Cookies\" do rodapé.": "You can ask us for access to your data, correction, deletion or restriction, and you can object to certain processing. You can also withdraw analytics cookie consent at any time with the \"Cookies\" button in the footer.",
 "Como não associamos o acesso ao teu nome, para encontrarmos os teus registos precisamos do teu": "Since we don't link access to your name, to find your records we need your",
 "código PZ-": "PZ- code",
 "(visível no contador do jogo pago) ou do": "(shown on the full game timer) or the",
 "código de suporte": "support code",
 "que a página mostrou. Faz o pedido através da página de": "the page showed. Send your request through the",
 "contacto": "contact",
 "7. Menores": "7. Minors",
 "O Phuza é destinado a maiores de 18 anos. Não recolhemos intencionalmente dados de menores. Se tiveres conhecimento de que um menor usou o serviço, contacta-nos para apagarmos os registos.": "Phuza is for people over 18. We don't knowingly collect minors' data. If you know a minor has used the service, contact us so we can delete the records.",
 "8. Segurança": "8. Security",
 "Usamos ligações seguras (HTTPS), chaves de acesso assinadas, validade limitada e guardamos os segredos de pagamento apenas no servidor. Nenhum sistema é totalmente seguro, mas trabalhamos para reduzir riscos e corrigir falhas.": "We use secure connections (HTTPS), signed access keys and limited validity, and keep payment secrets only on the server. No system is completely secure, but we work to reduce risks and fix flaws.",
 "9. Enquadramento legal": "9. Legal framework",
 "Moçambique está a preparar uma lei geral de proteção de dados pessoais. Até ela entrar em vigor, tratamos os dados de acordo com a legislação moçambicana aplicável, incluindo as regras gerais da Lei das Transações Eletrónicas, e segundo boas práticas internacionais. Atualizaremos esta política quando a nova lei se aplicar.": "Mozambique is preparing a general personal data protection law. Until it takes effect, we process data under applicable Mozambican law, including the general rules of the Electronic Transactions Law, and international good practice. We'll update this policy when the new law applies.",
 "10. Alterações": "10. Changes",
 "Podemos atualizar esta política. A data da última atualização está sempre no topo. Se as mudanças forem importantes, avisamos neste site.": "We may update this policy. The last update date is always at the top. If changes are significant, we'll say so on this site.",
 "11. Contacto": "11. Contact",
 "Para qualquer questão sobre privacidade, fala connosco em": "For any privacy question, contact us at",
 "GERIR PREFERÊNCIAS DE COOKIES": "MANAGE COOKIE PREFERENCES"
};

  // Textos que mudam (numeros, nomes)
  var R = [
    [/^Jogador (\d+)$/, "Player $1"],
    [/^(Jogador \d+(?:, Jogador \d+)+)$/, function (m) { return m[1].replace(/Jogador/g, "Player"); }],
    [/^\((-?\d+) pontos\)$/, "($1 points)"],
    [/^\((-?\d+) pontos cada\)$/, "($1 points each)"],
    [/^(\d+) jogador$/, "$1 player"],
    [/^(\d+) jogadores$/, "$1 players"],
    [/^Pagar (\d+) MT$/, "Pay $1 MT"],
    [/^Carta (\d+)$/, "Card $1"],
    [/^Foto (\d+)$/, "Card $1"],
    [/^Desafio (AMARELO|VERMELHO|ROSA|PRETO|AZUL)$/, function (m) {
      return { AMARELO: "YELLOW", VERMELHO: "RED", ROSA: "PINK", PRETO: "BLACK", AZUL: "BLUE" }[m[1]] + " challenge"; }],
    [/^A preparar o teu pedido de (.+)\.\.\.$/, function (m) { return "Preparing your " + en(m[1]) + " order..."; }],
    [/^A abrir o pagamento de (.+)\.\.\.$/, "Opening the $1 payment..."],
    [/^Falta colar o link do PaySuite do plano de (.+) no ficheiro config\.js\.$/, "The PaySuite link for the $1 plan is missing in config.js."],
    [/^O link do plano de (.+) é o de RETORNO\..*$/, "The $1 plan link in config.js is the RETURN link. It must be the PaySuite payment link."],
    [/^O servidor respondeu com o erro (\d+)\. Se continuar, fala com o suporte\.$/, "The server replied with error $1. If it keeps happening, contact support."],
    [/^O servidor existe, mas só aceita pedidos de outro endereço\..*começar exatamente por: (\S+).*$/, "The server only accepts requests from another address. In Cloudflare, ALLOWED_ORIGIN must start with: $1"],
    [/^Confirma o endereço da API no config\.js \((.+?)\)\..*$/, "Check the API address in config.js ($1), your connection or your ad blocker."]
  ];

  function norm(s) { return s.replace(/\s+/g, " ").trim(); }
  function en(s) {
    var k = norm(s); if (!k) return s;
    var out = Object.prototype.hasOwnProperty.call(D, k) ? D[k] : null;
    for (var i = 0; out === null && i < R.length; i++) {
      var m = R[i][0].exec(k);
      if (m) out = typeof R[i][1] === "function" ? R[i][1](m) : k.replace(R[i][0], R[i][1]);
    }
    if (out === null) return s;
    return (/^\s/.test(s) ? " " : "") + out + (/\s$/.test(s) ? " " : "");
  }

  /* ---------------- textos e atributos ---------------- */
  var ATTRS = ["placeholder", "aria-label", "alt", "title", "data-wa"];

  function textNode(n) {
    if (!n.parentNode || /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName)) return;
    if (n.__en === undefined || n.nodeValue !== n.__en) n.__pt = n.nodeValue; // texto novo
    var v = lang === "en" ? en(n.__pt) : n.__pt;
    n.__en = v;
    if (n.nodeValue !== v) n.nodeValue = v;
  }

  function attr(el, a) {
    if (!el.hasAttribute(a)) return;
    var store = el.__i18n || (el.__i18n = {}), s = store[a], cur = el.getAttribute(a);
    if (!s || cur !== s.shown) s = store[a] = { pt: cur };
    s.shown = lang === "en" ? en(s.pt) : s.pt;
    if (cur !== s.shown) {
      el.setAttribute(a, s.shown);
      if (a === "data-wa" && window.phuzaWhatsAppLink) {
        var l = window.phuzaWhatsAppLink(s.shown); if (l) el.href = l;
      }
    }
  }

  /* ---------------- cartas ---------------- */
  var CARTA = /(^|\/)(?:en\/)?(cartas(?:-novas|-gratis)?\/[\w-]+\.webp)/;
  function cardSrc(src, l) { return src.replace(CARTA, "$1" + (l === "en" ? "en/" : "") + "$2"); }

  function image(img) {
    var src = img.getAttribute("src");
    if (!src || !CARTA.test(src)) return;
    var want = cardSrc(src, lang);
    if (want === src) return;
    // se faltar a versao inglesa, fica a portuguesa
    img.onerror = function () { img.onerror = null; var pt = cardSrc(want, "pt"); img.__falhou = pt; img.setAttribute("src", pt); };
    if (img.__falhou === src && lang === "en") return;
    img.setAttribute("src", want);
  }

  function element(el) {
    if (el.nodeName === "IMG") image(el);
    for (var i = 0; i < ATTRS.length; i++) attr(el, ATTRS[i]);
  }

  function walk(root) {
    if (root.nodeType === 3) return textNode(root);
    if (root.nodeType !== 1) return;
    element(root);
    var w = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) { if (n.nodeType === 3) textNode(n); else element(n); }
  }

  function apply() {
    document.documentElement.lang = lang === "en" ? "en" : "pt";
    walk(document.documentElement);
  }

  /* ---------------- botao ---------------- */
  var CSS =
    ".phz-lang{display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(255,255,255,.22);background:rgba(20,20,20,.92);" +
    "border-radius:999px;padding:4px;cursor:pointer;font:700 .8rem 'Orbitron',sans-serif;color:#8d98a5;position:relative;-webkit-tap-highlight-color:transparent}" +
    ".phz-lang i{position:absolute;top:4px;bottom:4px;left:4px;width:calc(50% - 4px);border-radius:999px;background:linear-gradient(90deg,#0066cc,#009933);" +
    "transition:transform .45s cubic-bezier(.34,1.56,.64,1)}" +
    ".phz-lang span{position:relative;z-index:1;min-width:40px;padding:7px 0;text-align:center;transition:color .3s}" +
    "html[lang=pt] .phz-lang .pt,html[lang=en] .phz-lang .en{color:#fff}" +
    "html[lang=en] .phz-lang i{transform:translateX(100%)}" +
    ".phz-lang:focus-visible{outline:2px solid #4da3ff;outline-offset:2px}" +
    ".phz-lang-nav{margin-left:auto;margin-right:10px}@media(min-width:992px){.phz-lang-nav{order:3;margin:0 0 0 12px}}" +
    ".phz-lang-card{display:flex;width:max-content;margin:16px auto 0}" +
    ".phz-lang-fix{position:fixed;top:12px;right:12px;z-index:4500}" +
    "#age-gate button.phz-lang{display:flex;width:max-content;margin:0 auto 18px;padding:4px}";

  function button(cls) {
    var b = document.createElement("button");
    b.type = "button"; b.className = "phz-lang " + cls; b.translate = false;
    b.setAttribute("aria-label", "Português / English");
    b.innerHTML = '<i></i><span class="pt">PT</span><span class="en">EN</span>';
    b.addEventListener("click", function (e) { e.stopPropagation(); toggle(b); });
    // a pagina do sorteio captura os toques no body
    ["touchstart", "touchend"].forEach(function (t) { b.addEventListener(t, function (e) { e.stopPropagation(); }, { passive: true }); });
    return b;
  }

  function mount() {
    var card = document.querySelector(".game-section .card-container");
    var nav = document.querySelector(".navbar-custom .container");
    if (card) card.parentNode.insertBefore(button("phz-lang-card"), card.nextSibling);
    else if (nav) nav.insertBefore(button("phz-lang-nav"), nav.querySelector(".navbar-toggler"));
    else document.body.appendChild(button("phz-lang-fix"));
    var wall = document.querySelector("#phzPaywall .phz-box");
    if (wall) wall.insertBefore(button("phz-lang-card mb-3"), wall.firstChild);
    gate();
  }
  function gate() {
    var g = document.querySelector("#age-gate .box");
    if (g && !g.querySelector(".phz-lang")) g.insertBefore(button("phz-lang-card"), g.firstChild);
  }

  /* ---------------- animacao ---------------- */
  function visible(el) {
    var r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0 && r.bottom > 0 && r.top < innerHeight;
  }
  var busy = false;
  function toggle() {
    if (busy) return;
    var next = lang === "en" ? "pt" : "en";
    var still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var cards = [].filter.call(document.images, function (i) { return CARTA.test(i.getAttribute("src") || "") && visible(i); });
    function commit() { lang = next; save(); apply(); if (window.phuzaTrack) window.phuzaTrack("language_change", { language: next }); }
    if (still || !document.body.animate) return commit();
    busy = true;
    // carrega a outra lingua antes de virar, para a carta nao piscar
    var loads = cards.map(function (i) {
      return new Promise(function (ok) { var p = new Image(); p.onload = p.onerror = ok; p.src = cardSrc(i.getAttribute("src"), next); });
    });
    var limit = new Promise(function (ok) { setTimeout(ok, 1200); });
    Promise.race([Promise.all(loads), limit]).then(function () {
      var text = [].filter.call(document.querySelectorAll("h1,h2,h3,h4,.hero-subtitle,.hero-kicker,.draw-card-btn,.game-instructions p"), visible);
      text.forEach(function (el, i) {
        el.animate([{ rotate: "x 0deg", opacity: 1 }, { rotate: "x 90deg", opacity: 0, offset: 0.45 }, { rotate: "x 0deg", opacity: 1 }],
          { duration: 600, delay: Math.min(i, 6) * 40, easing: "ease-in-out" });
      });
      // as cartas dao a volta: meia volta, troca a face, completa
      cards.forEach(function (img, i) {
        img.animate([
          { rotate: "y 0deg", scale: "1", filter: "brightness(1)" },
          { rotate: "y 90deg", scale: "1.12", filter: "brightness(1.6)", offset: 0.499 },
          { rotate: "y -90deg", scale: "1.12", filter: "brightness(1.6)", offset: 0.501 },
          { rotate: "y 0deg", scale: "1", filter: "brightness(1)" }
        ], { duration: 800, delay: i * 120, easing: "ease-in-out" });
        setTimeout(function () { var l = lang; lang = next; image(img); lang = l; }, 400 + i * 120);
      });
      setTimeout(commit, cards.length ? 400 + (cards.length - 1) * 120 : 270);
      setTimeout(function () { busy = false; }, 800 + cards.length * 120);
    });
  }

  /* ---------------- arranque ---------------- */
  function start() {
    var s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s);
    // tira a carta retirada do baralho pago quando ele chega do servidor
    if (typeof window.sortearFoto === "function") {
      var draw = window.sortearFoto;
      window.sortearFoto = function () {
        if (Array.isArray(window.fotos)) for (var i = window.fotos.length - 1; i >= 0; i--)
          if (RETIRADAS.test(window.fotos[i].src)) window.fotos.splice(i, 1);
        return draw.apply(this, arguments);
      };
    }
    mount(); apply();
    new MutationObserver(function (list) {
      gate();
      list.forEach(function (m) {
        if (m.type === "childList") m.addedNodes.forEach(walk);
        else if (m.type === "characterData") textNode(m.target);
        else element(m.target);
      });
    }).observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS.concat("src") });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
