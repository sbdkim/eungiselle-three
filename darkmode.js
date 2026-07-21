(() => {
  const storageKey = 'eungiselle-theme';
  const storedTheme = localStorage.getItem(storageKey);
  const initialTheme = storedTheme === 'dark' ? 'dark' : 'light';
  document.documentElement.dataset.theme = initialTheme;

  window.eungiselleTheme = {
    storageKey,
    toggle() {
      const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = nextTheme;
      localStorage.setItem(storageKey, nextTheme);
      return nextTheme;
    }
  };
})();
