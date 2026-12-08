(() => {
  const links = document.querySelectorAll('.menu_main .menu__link');

  for (const link of links) {
    const item = link.closest('.menu__item');
    const submenu = item.querySelector(':scope > .menu_sub');

    link.onclick = () => {
      if (!submenu) {
        return true;
      }

      const openMenus = document.querySelectorAll('.menu_sub.menu_active');
      for (const openMenu of openMenus) {
        if (openMenu !== submenu) {
          openMenu.classList.remove('menu_active');
          openMenu.parentElement.querySelector(':scope > .menu__link')
            .setAttribute('aria-expanded', 'false');
        }
      }

      const expanded = submenu.classList.toggle('menu_active');
      link.setAttribute('aria-expanded', String(expanded));
      return false;
    };
  }
})();
