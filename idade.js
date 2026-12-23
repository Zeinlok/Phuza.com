/* PHUZA - confirmação de idade (18+)
   Colocar em TODAS as páginas, logo a seguir a <script src="analytics.js"></script>:
   <script src="idade.js"></script>
   Não precisa de mais nenhuma alteração ao HTML. */
(function () {
  var KEY = 'phuza_18', DAYS = 30, MENOR = 'menor.html';

  function lerOk() {
    try {
      var v = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (v && v.ok && Date.now() - v.t < DAYS * 864e5) return true;
    } catch (e) {}
    try { if (sessionStorage.getItem(KEY)) return true; } catch (e) {}
    return false;
  }
  function track(nome) { if (window.phuzaTrack) { try { phuzaTrack(nome, {}); } catch (e) {} } }

  try {
    if (sessionStorage.getItem('phuza_menor') && location.pathname.indexOf(MENOR) === -1) {
      location.replace(MENOR); return;
    }
  } catch (e) {}
  if (lerOk() || location.pathname.indexOf(MENOR) !== -1) return;

  var raiz = document.documentElement;
  raiz.classList.add('age-lock');

  var css = document.createElement('style');
  css.textContent =
    'html.age-lock,html.age-lock body{overflow:hidden!important}' +
    'html.age-lock body>*:not(#age-gate){visibility:hidden!important}' +
    '#age-gate{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;' +
    'justify-content:center;padding:24px;text-align:center;background:#0a0f14;color:#fff;' +
    'font-family:"Rajdhani",system-ui,sans-serif;visibility:visible!important}' +
    '#age-gate .box{max-width:420px;width:100%}' +
    '#age-gate .marca{font-family:"Orbitron",sans-serif;font-weight:900;letter-spacing:.25em;' +
    'font-size:1.6rem;background:linear-gradient(90deg,#1e6bff,#28e17d);-webkit-background-clip:text;' +
    'background-clip:text;color:transparent}' +
    '#age-gate h1{font-size:2rem;margin:.7em 0 .3em;font-weight:700}' +
    '#age-gate p{opacity:.88;line-height:1.5;font-size:1.1rem}' +
    '#age-gate small{opacity:.7;display:block;margin-top:18px;line-height:1.4}' +
    '#age-gate button{display:block;width:100%;margin-top:12px;padding:16px;border-radius:999px;' +
    'border:0;font:700 1.1rem "Rajdhani",system-ui,sans-serif;cursor:pointer}' +
    '#age-sim{background:#1e6bff;color:#fff}' +
    '#age-nao{background:transparent;color:#fff;border:2px solid #3a4652!important}';
  document.head.appendChild(css);

  function montar() {
    var g = document.createElement('div');
    g.id = 'age-gate';
    g.setAttribute('role', 'dialog');
    g.setAttribute('aria-modal', 'true');
    g.setAttribute('aria-labelledby', 'age-titulo');
    g.innerHTML =
      '<div class="box">' +
      '<div class="marca">PHUZA</div>' +
      '<h1 id="age-titulo">Tens 18 anos ou mais?</h1>' +
      '<p>O PHUZA tem desafios para adultos e fala de bebidas alcoólicas. ' +
      'Só podes entrar se já tiveres 18 anos completos.</p>' +
      '<button id="age-sim" type="button">Sim, tenho 18 anos ou mais</button>' +
      '<button id="age-nao" type="button">Não, tenho menos de 18</button>' +
      '<small>Bebe com responsabilidade. Não é preciso beber para jogar. Se beberes, não conduzas.</small>' +
      '</div>';
    document.body.appendChild(g);
    document.getElementById('age-sim').onclick = function () {
      try { localStorage.setItem(KEY, JSON.stringify({ ok: 1, t: Date.now() })); } catch (e) {}
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      track('age_confirmed');
      raiz.classList.remove('age-lock');
      g.parentNode.removeChild(g);
    };
    document.getElementById('age-nao').onclick = function () {
      try { sessionStorage.setItem('phuza_menor', '1'); } catch (e) {}
      track('age_denied');
      location.href = MENOR;
    };
    track('age_gate_view');
    document.getElementById('age-sim').focus();
  }

  if (document.body) montar();
  else document.addEventListener('DOMContentLoaded', montar);
})();
