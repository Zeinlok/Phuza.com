/* =====================================================================
   PHUZA - CONFIGURACAO (e o unico ficheiro que precisas de editar no site)
   Pode ficar publico no GitHub: nao tem nenhum segredo.
   ===================================================================== */
window.PHUZA = {
  // Endereco do teu Worker da Cloudflare (sem "/" no fim)
  API: "https://phuza-pagamentos.zeinadine-abd.workers.dev",

  // WhatsApp de suporte, so numeros com indicativo (ex.: 258841234567). Deixa "" para esconder.
  SUPORTE_WHATSAPP: "868532678",

  // Os 3 links de pagamento criados no PaySuite (um por plano)
  PLANOS: [
    { id: "1h",  nome: "1 hora",   preco: 10, link: "https://phuza-pagamentos.zeinadine-abd.workers.dev/r/1h/vamos" },
    { id: "12h", nome: "12 horas", preco: 50, link: "https://phuza-pagamentos.zeinadine-abd.workers.dev/r/12h/vamos2", tag: "Mais popular" },
    { id: "24h", nome: "24 horas", preco: 90, link: "https://phuza-pagamentos.zeinadine-abd.workers.dev/r/24h/vamos24", tag: "Melhor preço" }
  ]
};
