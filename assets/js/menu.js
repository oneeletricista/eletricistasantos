/* Menu "Serviços": clique abre/fecha o dropdown (essencial para mobile/touch).
   O gatilho é um <button> (não um link), para que clique com o botão do meio
   ou "abrir em nova aba" não redirecione para a página do ventilador.
   Ao fechar pelo clique, .fechado bloqueia o :hover/:focus-within do CSS
   (que manteria o painel visível com o mouse sobre o botão) e o blur() tira o
   foco do botão; o mouseleave e a reabertura removem .fechado. */
(function () {
  var item = document.querySelector('.main-nav .has-submenu');
  if (!item) return;
  var botao = item.querySelector('button.menu-pai');
  if (!botao) return;

  function fechar() {
    item.classList.remove('aberto');
    botao.setAttribute('aria-expanded', 'false');
  }

  botao.addEventListener('click', function (e) {
    e.preventDefault();
    var aberto = item.classList.toggle('aberto');
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    if (aberto) {
      item.classList.remove('fechado');
    } else {
      item.classList.add('fechado');
      botao.blur();
    }
  });

  item.addEventListener('mouseleave', function () {
    item.classList.remove('fechado');
  });

  document.addEventListener('click', function (e) {
    if (!item.contains(e.target)) fechar();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fechar();
  });
})();

/* Hambúrguer no celular (todas as páginas, desde 2026-12-17):
   abre/fecha o painel do menu; fecha ao tocar fora, no Escape ou num link. */
(function () {
  var cabecalho = document.querySelector('.site-header');
  if (!cabecalho) return;
  var botao = cabecalho.querySelector('.menu-hamburguer');
  if (!botao) return;

  function fechar() {
    cabecalho.classList.remove('menu-aberto');
    botao.setAttribute('aria-expanded', 'false');
    botao.setAttribute('aria-label', 'Abrir menu de navegação');
  }

  botao.addEventListener('click', function () {
    var aberto = cabecalho.classList.toggle('menu-aberto');
    botao.setAttribute('aria-expanded', aberto ? 'true' : 'false');
    botao.setAttribute('aria-label', aberto ? 'Fechar menu de navegação' : 'Abrir menu de navegação');
  });

  cabecalho.querySelectorAll('.main-nav a').forEach(function (link) {
    link.addEventListener('click', fechar);
  });

  document.addEventListener('click', function (e) {
    if (!cabecalho.contains(e.target)) fechar();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') fechar();
  });
})();

/* GA4: clique no WhatsApp como evento-chave (clique_whatsapp, 2026-12-17) */
document.addEventListener('click', function (e) {
  var link = e.target.closest('a[href*="wa.me"]');
  if (!link || typeof gtag !== 'function') return;
  gtag('event', 'clique_whatsapp', {
    pagina: window.location.pathname,
    texto_link: (link.textContent || '').trim().slice(0, 60)
  });
});
