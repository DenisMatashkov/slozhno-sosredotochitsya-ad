// Восстанавливаем тему из предыдущего посещения страницы.
(function initTheme() {
  const theme = localStorage.getItem('theme');
  if (theme) {
    setTheme(theme);
  }
})();

// Регистрируем обработчики, когда меню уже доступно в DOM.
document.addEventListener('DOMContentLoaded', () => {
  // Из класса корневого элемента получаем имя текущего режима.
  const currentTheme = [...document.documentElement.classList]
      .find((cn) => cn.startsWith('theme-'))
      ?.replace('theme-', '');
  const themeButtons = [
    ...document.querySelectorAll('.header__theme-menu-button'),
  ];
  // Синхронизируем отмеченную кнопку с темой страницы.
  setActiveButton(themeButtons, currentTheme);

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      // Суффикс класса кнопки содержит light, auto или dark.
      const chosenTheme = [...button.classList]
          .find((cn) => cn.includes('_type_'))
          .split('_type_')[1];
      // Меняем цветовую схему и состояние меню одним нажатием.
      setTheme(chosenTheme);
      setActiveButton(themeButtons, chosenTheme);
    });
  });
});

// CSS применяет тему по классу html, а localStorage хранит выбор.
function setTheme(theme) {
  document.documentElement.className = '';
  document.documentElement.classList.add(`theme-${theme}`);
  localStorage.setItem('theme', theme);
}

// В каждый момент активна только одна кнопка переключателя.
function setActiveButton(buttonsArray, theme) {
  // Убираем предыдущую отметку и заново включаем все кнопки.
  buttonsArray.forEach((button) => {
    button.classList.remove('header__theme-menu-button_active');
    button.removeAttribute('disabled');
  });
  const target = buttonsArray.find((button) =>
      button.classList.contains(`header__theme-menu-button_type_${theme}`)
  );
  if (target) {
    // Активный режим нельзя выбрать повторно мышью или клавиатурой.
    target.classList.add('header__theme-menu-button_active');
    target.setAttribute('disabled', true);
  } else {
    // При первом открытии страницы отмечаем системный режим «Авто».
    const autoButton = document.querySelector(
        '.header__theme-menu-button_type_auto'
    );
    autoButton.classList.add('header__theme-menu-button_active');
    autoButton.setAttribute('disabled', true);
  }
}
