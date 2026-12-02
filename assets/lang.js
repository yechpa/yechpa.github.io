/* Bascule FR | EN. Le français est écrit dans le HTML (lisible sans JavaScript) ;
   l'anglais vient de <script type="application/json" id="i18n-en"> propre à chaque page.
   - data-i18n="clé"      : remplace le contenu HTML de l'élément
   - data-i18n-alt="clé"  : remplace l'attribut alt
   - clés spéciales "_title" et "_desc" : titre du document et meta description */
(() => {
  const KEY = 'yechpa-lang';
  const raw = document.getElementById('i18n-en');
  const en = raw ? JSON.parse(raw.textContent) : {};
  const buttons = document.querySelectorAll('.lang button[data-lang]');
  const desc = document.querySelector('meta[name="description"]');
  const fr = { _title: document.title, _desc: desc ? desc.content : '' };

  document.querySelectorAll('[data-i18n]').forEach(el => { fr[el.dataset.i18n] = el.innerHTML; });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { fr[el.dataset.i18nAlt] = el.getAttribute('alt'); });

  function apply(lang) {
    const dict = lang === 'en' ? en : fr;
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const v = dict[el.dataset.i18n];
      if (v !== undefined) el.innerHTML = v;
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(el => {
      const v = dict[el.dataset.i18nAlt];
      if (v !== undefined) el.setAttribute('alt', v);
    });
    if (dict._title) document.title = dict._title;
    if (desc && dict._desc) desc.content = dict._desc;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  }

  function initial() {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'en' || q === 'fr') return q;
    try { const s = localStorage.getItem(KEY); if (s === 'en' || s === 'fr') return s; } catch (e) {}
    return 'fr';
  }

  buttons.forEach(b => b.addEventListener('click', () => {
    try { localStorage.setItem(KEY, b.dataset.lang); } catch (e) {}
    apply(b.dataset.lang);
  }));

  apply(initial());
})();
