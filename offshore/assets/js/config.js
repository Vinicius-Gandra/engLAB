/* Endereço do servidor de cálculo (Cloudflare Workers).
   O endereço é o do próprio domínio, com a sessão num cookie protegido. Quem ainda tem uma sessão aberta pelo
   endereço anterior (workers.dev, com token) continua nele até ela terminar. */
(function () {
  'use strict';
  var s = null;
  try { s = JSON.parse(localStorage.getItem('engenha-offshore-sessao')); } catch (e) { s = null; }
  window.ENGENHA_API = s && s.sessao && s.expira * 1000 > Date.now()
    ? 'https://engenhalab-calculo.engenhalab.workers.dev'
    : 'https://api.engenhalab.com.br';
})();
