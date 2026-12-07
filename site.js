/* =====================================================================
   PHUZA - Funcoes partilhadas (suporte, redes sociais, rodape)
   Le tudo do config.js. Nao tem segredos.
   ===================================================================== */
(function () {
  var C = window.PHUZA || {};

  // Numero de WhatsApp normalizado: aceita "868532678" ou "258868532678"
  function waNumber() {
    var n = String(C.SUPORTE_WHATSAPP || "").replace(/\D/g, "");
    if (!n) return "";
    if (n.length === 9 && n.charAt(0) === "8") n = "258" + n;
    return n;
  }
  window.phuzaWhatsAppLink = function (msg) {
    var n = waNumber();
    return n ? "https://wa.me/" + n + (msg ? "?text=" + encodeURIComponent(msg) : "") : "";
  };

  function ready(fn) {
    if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn);
  }

  ready(function () {
    var wa = window.phuzaWhatsAppLink("Ola! Preciso de ajuda com o Phuza.");

    // Ligacoes de suporte no corpo da pagina: <a data-wa="mensagem opcional">
    document.querySelectorAll("[data-wa]").forEach(function (a) {
      var l = window.phuzaWhatsAppLink(a.getAttribute("data-wa") || "");
      if (l) { a.href = l; a.target = "_blank"; a.rel = "noopener"; } else { a.style.display = "none"; }
    });

    // E-mail: <a data-email>
    document.querySelectorAll("[data-email]").forEach(function (a) {
      if (C.SUPORTE_EMAIL) { a.href = "mailto:" + C.SUPORTE_EMAIL; a.textContent = C.SUPORTE_EMAIL; } else { a.style.display = "none"; }
    });

    // Horario: <span data-horario>
    document.querySelectorAll("[data-horario]").forEach(function (el) {
      if (C.SUPORTE_HORARIO) el.textContent = C.SUPORTE_HORARIO; else (el.parentElement || el).style.display = "none";
    });

    // Redes sociais: <a data-social="instagram">
    document.querySelectorAll("a[data-social]").forEach(function (a) {
      var url = (C.REDES || {})[a.getAttribute("data-social")];
      if (url && /^https?:\/\//.test(url)) {
        a.href = url; a.target = "_blank"; a.rel = "noopener"; a.classList.add("on");
        a.setAttribute("data-track", "social_click");
        a.setAttribute("data-track-network", a.getAttribute("data-social"));
      }
    });

    // Ano atual no rodape
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

    // Botao flutuante de suporte (nao aparece em paginas com data-no-float)
    if (wa && !document.body.hasAttribute("data-no-float")) {
      var f = document.createElement("a");
      f.className = "phz-wa"; f.href = wa; f.target = "_blank"; f.rel = "noopener";
      f.setAttribute("aria-label", "Falar com o suporte no WhatsApp");
      f.setAttribute("data-track", "support_click");
      f.setAttribute("data-track-channel", "whatsapp_float");
      f.style.display = "inline-block";
      f.textContent = "\uD83D\uDCAC Suporte";
      document.body.appendChild(f);
    }
  });
})();
