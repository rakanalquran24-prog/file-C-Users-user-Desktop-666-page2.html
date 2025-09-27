// script.js (لجميع الصفحات)

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================
  // R9: الشاشة التمهيدية (Splash Screen) - تعمل فقط على الصفحة الرئيسية
  // ==========================================================
  const splashScreen = document.getElementById('splash-screen');
  const mainContent = document.querySelector('main');
  const header = document.querySelector('header');
  const footer = document.querySelector('footer');

  // إخفاء المحتوى الرئيسي وعرض الشاشة التمهيدية
  if (splashScreen) {
    // يتم إخفاء المحتوى فوراً في index.html لضمان ظهور الشاشة التمهيدية
    if (mainContent) mainContent.style.display = 'none';
    if (header) header.style.display = 'none';
    if (footer) footer.style.display = 'none';

    setTimeout(() => {
      splashScreen.style.opacity = '0';
      setTimeout(() => {
        splashScreen.style.display = 'none';
        // عرض المحتوى الرئيسي بعد الانتهاء
        if (mainContent) mainContent.style.display = 'block';
        if (header) header.style.display = 'block';
        if (footer) footer.style.display = 'block';
      }, 1000); // الانتظار لانتهاء انتقال الشفافية (1 ثانية)
    }, 2000); // عرض الشاشة التمهيدية لمدة 2 ثانية
  }


  // ==========================================================
  // R7: شريط تقدم التمرير
  // ==========================================================
  const progressBar = document.getElementById('progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollTop = document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight;
      const clientHeight = document.documentElement.clientHeight;

      // حساب نسبة التمرير
      if (scrollHeight > clientHeight) {
        const scrollPercent = (scrollTop / (scrollHeight - clientHeight)) * 100;
        progressBar.style.width = scrollPercent + '%';
      }
    });
  }

  // ==========================================================
  // R6: تبديل الوضع الفاتح/المظلم
  // ==========================================================
  const modeToggle = document.getElementById('mode-toggle');
  if (modeToggle) {
    // تطبيق الثيم المحفوظ عند التحميل
    if (localStorage.getItem('theme') === 'dark') {
      document.body.classList.add('dark-mode');
      modeToggle.textContent = '☀'; // أيقونة الشمس للوضع الفاتح
    } else {
      modeToggle.textContent = '🌙'; // أيقونة القمر للوضع المظلم
    }

    modeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      // تخزين التفضيل وتغيير الأيقونة
      if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        modeToggle.textContent = '☀';
      } else {
        localStorage.setItem('theme', 'light');
        modeToggle.textContent = '🌙';
      }
    });
  }

  // ==========================================================
  // R5: نظام البحث والتصفية (يتم تفعيله في page3.html و page4.html)
  // ==========================================================
  const searchInput = document.getElementById('search-input');
  const filterSelect = document.getElementById('filter-select');
  const searchTarget = document.getElementById('search-target');

  if (searchInput && searchTarget) {
    // جلب جميع الصفوف من الجداول المستهدفة للبحث (المحاصيل/النباتات)
    const originalRows = Array.from(searchTarget.querySelectorAll('tbody tr'));

    const applyFilter = () => {
      const query = searchInput.value.trim().toLowerCase();
      const filterValue = filterSelect ? filterSelect.value : 'all';

      originalRows.forEach(row => {
        const text = row.textContent.toLowerCase();
        // قيمة data-type يتم تعيينها من خلال السكريبت الداخلي في صفحة HTML
        const type = row.dataset.type || 'all';

        const matchesQuery = !query || text.includes(query);
        const matchesFilter = filterValue === 'all' || type === filterValue;

        // إظهار أو إخفاء الصف
        row.style.display = (matchesQuery && matchesFilter) ? '' : 'none';
      });
    };

    searchInput.addEventListener('input', applyFilter);
    if (filterSelect) {
      filterSelect.addEventListener('change', applyFilter);
    }
  }

  // ==========================================================
  // R10: معالجة نموذج الإدخال البسيط (في index.html)
  // ==========================================================
  const suggestionForm = document.getElementById('suggestion-form');
  if (suggestionForm) {
    suggestionForm.addEventListener('submit', (e) => {
      e.preventDefault();
      alert('تم استلام اقتراحك بنجاح! شكراً لمساهمتك في مشروع الأمن الغذائي.');
      suggestionForm.reset();
    });
  }
});