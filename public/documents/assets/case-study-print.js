document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-print-button]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });
});
