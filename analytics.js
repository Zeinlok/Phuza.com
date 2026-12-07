/* =====================================================================
   PHUZA - Analytics (Google Analytics 4 + Consent Mode)
   - Sem consentimento: nenhum cookie de analise e guardado.
   - Eventos: usa phuzaTrack("nome", {parametros}) ou data-track="nome" no HTML.
   ===================================================================== */
(function () {
  var GA_ID = "G-Q27E7G194T";
  var KEY = "phuza_consent"; // "granted" | "denied"

  function ls(op, k, v) {
    try { return op === "get" ? localStorage.getItem(k) : (localStorage.setItem(k, v), true); } catch (e) { return null; }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  var saved = ls("get", KEY);
  gtag("consent", "default", {
    analytics_storage: saved === "granted" ? "granted" : "denied",
    ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
    wait_for_update: 500
  });
  gtag("js", new Date());
  gtag("config", GA_ID);

  var s = document.createElement("script");
  s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID;
  document.head.appendChild(s);

  // Enviar evento (beacon: sobrevive a mudancas de pagina)
  window.phuzaTrack = function (name, params) {
    try { gtag("event", name, Object.assign({ transport_type: "beacon" }, params || {})); } catch (e) {}
  };

  // Qualquer elemento com data-track="evento" e data-track-xxx="valor" envia o evento ao clicar
  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-track]") : null;
    if (!el) return;
    var p = {};
    Object.keys(el.dataset).forEach(function (k) {
      if (k !== "track" && k.indexOf("track") === 0) {
        var name = k.slice(5).replace(/^[A-Z]/, function (c) { return c.toLowerCase(); }).replace(/[A-Z]/g, function (c) { return "_" + c.toLowerCase(); });
        p[name] = el.dataset[k];
      }
    });
    window.phuzaTrack(el.dataset.track, p);
  }, true);

  // ---- Aviso de cookies ----
  function setConsent(v) {
    ls("set", KEY, v);
    gtag("consent", "update", { analytics_storage: v === "granted" ? "granted" : "denied" });
    var b = document.getElementById("phzCookie"); if (b) b.remove();
  }

  function showBanner() {
    if (document.getElementById("phzCookie")) return;
    var d = document.createElement("div");
    d.id = "phzCookie"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Preferencias de cookies");
    d.style.cssText = "position:fixed;left:12px;right:12px;bottom:12px;z-index:6000;max-width:720px;margin:0 auto;background:#1b1b1b;color:#f0f0f0;border:1px solid rgba(0,102,204,.6);border-radius:14px;padding:14px 16px;font:500 15px/1.4 Rajdhani,Arial,sans-serif;box-shadow:0 10px 30px rgba(0,0,0,.6);display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between";
    d.innerHTML = '<span style="flex:1 1 280px">Usamos cookies de an\u00e1lise (Google Analytics) para perceber como o site \u00e9 usado e melhorar o jogo. <a href="privacidade.html" style="color:#4da3ff">Saber mais</a></span>' +
      '<span style="display:flex;gap:8px"><button id="phzNo" type="button" style="background:transparent;color:#f0f0f0;border:1px solid #777;border-radius:10px;padding:8px 16px;font-weight:700;cursor:pointer">Recusar</button>' +
      '<button id="phzYes" type="button" style="background:#009933;color:#fff;border:0;border-radius:10px;padding:8px 18px;font-weight:700;cursor:pointer">Aceitar</button></span>';
    document.body.appendChild(d);
    document.getElementById("phzYes").onclick = function () { setConsent("granted"); };
    document.getElementById("phzNo").onclick = function () { setConsent("denied"); };
  }

  window.phuzaConsent = { open: showBanner, get: function () { return ls("get", KEY); } };

  function ready(fn) { if (document.readyState !== "loading") fn(); else document.addEventListener("DOMContentLoaded", fn); }
  ready(function () { if (!saved) showBanner(); });
})();
