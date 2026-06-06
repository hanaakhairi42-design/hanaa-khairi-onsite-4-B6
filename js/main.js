document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('darkToggle');
  const html = document.documentElement;

  // تحميل الوضع المحفوظ
  if (localStorage.getItem('theme') === 'dark') {
    html.classList.add('dark');
    toggle.checked = true;
  }

  // تغيير الوضع عند الضغط على الزرار
  toggle.addEventListener('change', () => {
    if (toggle.checked) {
      html.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      html.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  });
});