// Na Ponta do Lápis: consentimento de cookies (LGPD) e botão de copiar link.
// O Google Analytics só carrega depois que o leitor aceita. Sem ga4_id no config, nada aparece.
(function () {
  var id = document.documentElement.getAttribute('data-ga');
  var CHAVE = 'crisol-cookies';
  function ler() { try { return localStorage.getItem(CHAVE); } catch (e) { return null; } }
  function gravar(v) { try { localStorage.setItem(CHAVE, v); } catch (e) {} }
  function carregarGA() {
    if (!id || window.__gaCarregado) return;
    window.__gaCarregado = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, { anonymize_ip: true });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.appendChild(s);
  }
  if (id) {
    var escolha = ler();
    var aviso = document.getElementById('cookies');
    if (escolha === 'sim') carregarGA();
    else if (escolha !== 'nao' && aviso) {
      aviso.hidden = false;
      aviso.querySelector('.sim').addEventListener('click', function () { gravar('sim'); aviso.hidden = true; carregarGA(); });
      aviso.querySelector('.nao').addEventListener('click', function () { gravar('nao'); aviso.hidden = true; });
    }
  }
  var b = document.querySelector('.copiar');
  if (b) b.addEventListener('click', function () {
    var url = document.querySelector('link[rel=canonical]').href;
    var ok = function () { b.textContent = 'Link copiado'; };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, function () { prompt('Copie o link:', url); });
    else prompt('Copie o link:', url);
  });
})();
