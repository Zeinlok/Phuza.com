/* =====================================================================
   PHUZA - CONFIGURACAO (e o unico ficheiro que precisas de editar no site)
   Pode ficar publico no GitHub: nao tem nenhum segredo.
   ===================================================================== */
window.PHUZA = {
  // Endereco do teu Worker da Cloudflare (sem "/" no fim)
  API: "https://phuza-pagamentos.zeinadine-abd.workers.dev",

  // WhatsApp de suporte, so numeros com indicativo (ex.: 258841234567). Deixa "" para esconder.
  SUPORTE_WHATSAPP: "868532678",

  // Contactos e redes (deixa "" para esconder o que nao usas)
  SUPORTE_EMAIL: "",
  SUPORTE_HORARIO: "",            // ex.: "Todos os dias, 08h-22h"
  REDES: { facebook: "", instagram: "", tiktok: "", youtube: "" },   // links completos, ex.: "https://www.instagram.com/o_teu_perfil"

  // Os 3 links de pagamento criados no PaySuite (um por plano)
  PLANOS: [
    { id: "1h",  nome: "1 hora",   preco: 10, link: "https://paysuite.tech/l/xboedui1xl78" },
    { id: "12h", nome: "12 horas", preco: 50, link: "https://paysuite.tech/l/xgzvipaj1vzl", tag: "Mais popular" },
    { id: "24h", nome: "24 horas", preco: 90, link: "https://paysuite.tech/l/wosotjgrgfhz", tag: "Melhor preço" }
  ]
};

// Aviso se alguem abrir as paginas com duplo clique (file://) em vez do site publicado
if (location.protocol === "file:") {
  document.addEventListener("DOMContentLoaded", function () {
    var d = document.createElement("div");
    d.style.cssText = "position:fixed;top:0;left:0;right:0;z-index:99999;background:#cc0000;color:#fff;padding:10px 14px;font:600 14px sans-serif;text-align:center";
    d.textContent = "Estás a abrir o ficheiro do computador. O pagamento só funciona no site publicado (endereço https://...).";
    document.body.appendChild(d);
  });
}
