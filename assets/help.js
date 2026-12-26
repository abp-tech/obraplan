document.body.classList.add('js');
const indexToggle = document.querySelector('.help-index-toggle');
const sidebar = document.querySelector('.help-sidebar');
if (indexToggle) indexToggle.hidden = false;
const helpHeader = document.querySelector('.help-header');
if (helpHeader && 'ResizeObserver' in window) {
  new ResizeObserver(() => document.documentElement.style.setProperty('--header-height', `${Math.ceil(helpHeader.getBoundingClientRect().height)}px`)).observe(helpHeader);
}
indexToggle?.addEventListener('click', () => {
  const open = indexToggle.getAttribute('aria-expanded') !== 'true';
  indexToggle.setAttribute('aria-expanded', String(open));
  sidebar.classList.toggle('is-open', open);
});

const pendingDialog = document.getElementById('guide-pending');
document.querySelectorAll('[data-guide-pending]').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (!pendingDialog?.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    pendingDialog.querySelector('[data-pending-title]').textContent = link.dataset.guidePending;
    pendingDialog.querySelector('[data-pending-contact]').href = link.href;
    pendingDialog.showModal();
  });
});

const searchForm = document.querySelector('.help-search');
if (searchForm) {
  const input = searchForm.querySelector('input');
  const clear = searchForm.querySelector('button');
  const results = document.querySelector('.help-search-results');
  const count = document.querySelector('.help-search-count');
  const list = results.querySelector('.help-link-list');
  const normal = [...document.querySelectorAll('.help-normal, .help-featured')];
  const fold = (text) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let indexPromise;
  const getIndex = () => indexPromise ||= fetch(searchForm.dataset.index).then((response) => {
    if (!response.ok) throw new Error('Search index unavailable');
    return response.json();
  }).catch((error) => { indexPromise = null; throw error; });
  let request = 0;
  const search = async () => {
    const current = ++request;
    const query = input.value.trim();
    clear.hidden = !query;
    results.hidden = !query;
    normal.forEach((element) => { element.hidden = Boolean(query); });
    if (!query) { list.replaceChildren(); count.textContent = ''; return; }
    count.textContent = 'Buscando…';
    try {
      const entries = await getIndex();
      if (current !== request) return;
      const terms = fold(query).split(/\s+/).filter(Boolean);
      const matches = entries.filter((entry) => terms.every((term) => fold(`${entry.title} ${entry.category} ${entry.topic} ${entry.text}`).includes(term)));
      list.replaceChildren();
      count.textContent = matches.length ? `${matches.length} ${matches.length === 1 ? 'resultado' : 'resultados'} para «${query}»` : `No encontramos resultados para «${query}». Prueba otra palabra o contacta con soporte.`;
      matches.forEach((entry) => {
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.className = 'help-article-link';
        link.href = entry.path ? new URL(entry.path, new URL(searchForm.dataset.index, document.baseURI)).href : entry.contact;
        const title = document.createElement('span');
        title.className = 'help-link-title';
        title.textContent = entry.title;
        const category = document.createElement('span');
        category.className = 'help-label';
        category.textContent = entry.category;
        if (!entry.path) {
          const label = document.createElement('span');
          label.className = 'help-pending-label';
          label.textContent = 'Guía en preparación · Consultar con soporte';
          title.append(label);
        }
        link.append(title, category);
        li.append(link); list.append(li);
      });
    } catch {
      if (current !== request) return;
      list.replaceChildren();
      count.textContent = 'No se ha podido cargar el buscador. Puedes explorar las categorías o contactar con soporte.';
    }
  };
  input.addEventListener('input', search);
  clear.addEventListener('click', () => {
    input.value = '';
    const url = new URL(location.href); url.searchParams.delete('q'); history.replaceState(null, '', url);
    search(); input.focus();
  });
  searchForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const url = new URL(location.href);
    if (input.value.trim()) url.searchParams.set('q', input.value.trim()); else url.searchParams.delete('q');
    history.replaceState(null, '', url);
    search().then(() => { if (!results.hidden) { results.tabIndex = -1; results.focus(); } });
  });
  const initialQuery = new URLSearchParams(location.search).get('q');
  if (initialQuery) { input.value = initialQuery.slice(0, 160); search(); }
}
