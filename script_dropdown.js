// Dropdown menu functionality
const menuTriggers = document.querySelectorAll('.menu-trigger');
const dropdownMenus = document.querySelectorAll('.dropdown-menu');

menuTriggers.forEach((trigger, index) => {
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const menu = dropdownMenus[index];
    const isVisible = menu.classList.contains('visible');
    
    dropdownMenus.forEach((m) => m.classList.remove('visible'));
    dropdownMenus.forEach((m) => m.classList.add('hidden'));
    
    if (!isVisible) {
      menu.classList.add('visible');
      menu.classList.remove('hidden');
    }
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.menu-dropdown')) {
    dropdownMenus.forEach((menu) => {
      menu.classList.remove('visible');
      menu.classList.add('hidden');
    });
  }
});
