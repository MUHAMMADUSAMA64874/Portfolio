// Default to paper. Respect an explicit choice across every portfolio page.
try {
  const theme = localStorage.getItem('portfolio-theme');
  document.documentElement.dataset.theme = theme === 'dark' ? 'dark' : 'light';
} catch { document.documentElement.dataset.theme = 'light'; }
