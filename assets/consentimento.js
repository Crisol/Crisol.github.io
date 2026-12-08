// crisol.me: aviso de cookies (LGPD) e Google Analytics só depois do "Aceitar".
// Usado na página principal e no /2027 (o publicar.mjs injeta este script). O blog tem o seu próprio, com a mesma chave,
// então a escolha feita numa página vale para o site inteiro.
(function () {
  var ID = 'G-QYQH89VK4H';
  var CHAVE = 'crisol-cookies';
  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }
  function carregarGA() {
    if (window.__gaCarregado) return;
    window.__gaCarregado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ID, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  var escolha = ler();
  if (escolha === 'sim') { carregarGA(); return; }
  if (escolha === 'nao') return;
  var css = '#crisol-cookies{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;' +
    'background:#0B0B0B;color:#EDEEDC;border-radius:10px;padding:14px 16px;display:flex;flex-wrap:wrap;gap:10px;align-items:center;' +
    'font:500 14px/1.4 Raleway,Arial,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.25)}' +
    '#crisol-cookies p{margin:0;flex:1 1 260px}#crisol-cookies button{font:600 13px Raleway,Arial,sans-serif;border-radius:6px;padding:8px 12px;cursor:pointer}' +
    '#crisol-cookies .nao{background:transparent;color:#EDEEDC;border:1px solid #6F746C}#crisol-cookies .sim{background:#2E7D63;color:#fff;border:0}';
  function mostrar() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var d = document.createElement('div');
    d.id = 'crisol-cookies'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Aviso de cookies');
    d.innerHTML = '<p>Usamos cookies do Google Analytics para entender o que ajuda mais quem visita o site. Você escolhe.</p>' +
      '<button type="button" class="nao">Só os necessários</button><button type="button" class="sim">Aceitar</button>';
    document.body.appendChild(d);
    d.querySelector('.sim').addEventListener('click', function () { gravar('sim'); d.remove(); carregarGA(); });
    d.querySelector('.nao').addEventListener('click', function () { gravar('nao'); d.remove(); });
  }
  if (document.body) mostrar(); else document.addEventListener('DOMContentLoaded', mostrar);
})();
