(function () {
  var menu = document.querySelector('.legal-menu');
  if (!menu) return;
  var toggle = menu.querySelector('.legal-toggle');
  var links = menu.querySelector('.legal-links');
  if (!toggle) return;

  function setOpen(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    setOpen(!menu.classList.contains('open'));
  });

  if (links) {
    links.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('a')) {
        setOpen(false);
      }
    });
  }

  document.addEventListener('click', function (e) {
    if (!menu.contains(e.target)) setOpen(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setOpen(false);
  });
})();
