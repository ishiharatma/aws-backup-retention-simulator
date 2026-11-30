/* Shared helpers: language selection and footer. Loaded before each page's own script. */
const REPO_URL = 'https://github.com/ishiharatma/aws-backup-retention-simulator';

/* Language from ?lang=, then localStorage, then the browser setting. */
function initialLang(dict){
  const q = new URLSearchParams(location.search).get('lang');
  if (q && dict[q]) return q;
  try { const s = localStorage.getItem('lang'); if (s && dict[s]) return s; } catch (e) {}
  return (navigator.language || '').toLowerCase().startsWith('ja') ? 'ja' : 'en';
}

/* Apply a dictionary to data-i18n / data-i18n-aria elements, the title and the toggle. */
function applyLang(dict, lang, save){
  const t = k => { const v = dict[lang][k]; return typeof v === 'function' ? v() : v; };
  document.documentElement.lang = lang;
  if (dict[lang].title) document.title = t('title');
  document.querySelectorAll('[data-i18n]').forEach(el => el.textContent = t(el.dataset.i18n));
  document.querySelectorAll('[data-i18n-aria]').forEach(el => el.setAttribute('aria-label', t(el.dataset.i18nAria)));
  document.querySelectorAll('button[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  /* Carry the language over to the other pages (localStorage is per file under file://). */
  document.querySelectorAll('a[data-keep-lang]').forEach(a => {
    const u = new URL(a.getAttribute('href'), location.href);
    u.searchParams.set('lang', lang);
    a.href = u.href;
  });
  if (save) { try { localStorage.setItem('lang', lang); } catch (e) {} }
}

function bindLangButtons(onSelect){
  document.querySelectorAll('button[data-lang]').forEach(b => b.addEventListener('click', () => onSelect(b.dataset.lang)));
}

/* Footer, same layout as the other tools in this series. */
(function renderFooter(){
  const f = document.getElementById('site-footer');
  if (!f) return;
  f.className = 'site-footer';
  f.innerHTML =
    '<div class="footer-links">' +
      `<a href="${REPO_URL}" target="_blank" rel="noopener">` +
        '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>' +
        'aws-backup-retention-simulator' +
      '</a>' +
      '<a href="https://ishiharatma.github.io/" target="_blank" rel="noopener">' +
        '<img class="footer-icon" src="https://ishiharatma.github.io/favicon.ico" alt="" />' +
        'Portfolio' +
      '</a>' +
    '</div>' +
    `<div>© 2026 issy · <a href="${REPO_URL}/blob/main/LICENSE" target="_blank" rel="noopener" style="display:inline">MIT License</a></div>`;
})();
