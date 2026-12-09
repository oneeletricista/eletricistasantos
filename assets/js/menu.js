// Menu responsivo e submenu acessível (sem dependências)
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('menu-principal');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });
  }

  var subParents = document.querySelectorAll('.main-nav .has-submenu');
  subParents.forEach(function (item) {
    var link = item.querySelector('a[aria-haspopup="true"]');
    if (!link) return;
    link.setAttribute('aria-expanded', 'false');
    link.addEventListener('click', function (e) {
      if (window.matchMedia('(max-width: 768px)').matches || ('ontouchstart' in window)) {
        if (!item.classList.contains('is-submenu-open')) {
          e.preventDefault();
          item.classList.add('is-submenu-open');
          link.setAttribute('aria-expanded', 'true');
        }
      }
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (toggle && nav && nav.classList.contains('is-open')) {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('is-open');
        toggle.focus();
      }
      subParents.forEach(function (item) {
        item.classList.remove('is-submenu-open');
        var link = item.querySelector('a[aria-haspopup="true"]');
        if (link) link.setAttribute('aria-expanded', 'false');
      });
    }
  });
})();
