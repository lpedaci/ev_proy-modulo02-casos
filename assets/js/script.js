/* ==========================================================================
   Caso 01 · Interactividad (sin dependencias)
   Tema, drawer modal, recorrido del caso, formulario, tabs y tablas.
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const $$ = (sel, ctx) => Array.from((ctx || document).querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- Tema claro / oscuro ---------- */
  const themeBtn = $('#theme-toggle');
  const themeMeta = $('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    const dark = theme === 'dark';
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', dark ? 'Activar modo claro' : 'Activar modo oscuro');
      themeBtn.setAttribute('title', dark ? 'Modo claro' : 'Modo oscuro');
    }
    if (themeMeta) themeMeta.setAttribute('content', getComputedStyle(root).getPropertyValue('--md-sys-color-surface').trim());
    if (persist) { try { localStorage.setItem('theme', theme); } catch (e) { /* sin almacenamiento */ } }
  }
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);
  if (themeBtn) themeBtn.addEventListener('click', () => applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true));
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) { /* noop */ }
    if (!saved) applyTheme(e.matches ? 'dark' : 'light', false);
  });

  /* ---------- Drawer modal (ventanas < 1024px) ---------- */
  const drawer = $('#app-drawer');
  const scrim = $('#app-scrim');
  const menuBtn = $('#menu-button');
  const closeBtn = $('#drawer-close');
  const main = $('.app-main');
  const modalQuery = window.matchMedia('(max-width: 1023px)');

  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('is-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (modalQuery.matches) {
      drawer.setAttribute('role', 'dialog');
      drawer.setAttribute('aria-modal', 'true');
    } else {
      drawer.removeAttribute('role');
      drawer.removeAttribute('aria-modal');
    }
    if (main) main.inert = open && modalQuery.matches;
    if (scrim) {
      if (open) {
        scrim.hidden = false;
        requestAnimationFrame(() => scrim.classList.add('md-scrim--visible'));
      } else {
        scrim.classList.remove('md-scrim--visible');
        setTimeout(() => { if (!drawer.classList.contains('is-open')) scrim.hidden = true; }, 300);
      }
    }
    if (open) {
      const first = drawer.querySelector('a, button');
      if (first) first.focus();
    }
  }

  if (menuBtn) menuBtn.addEventListener('click', () => setDrawer(true));
  if (closeBtn) closeBtn.addEventListener('click', () => { setDrawer(false); if (menuBtn) menuBtn.focus(); });
  if (scrim) scrim.addEventListener('click', () => setDrawer(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('is-open')) {
      setDrawer(false);
      if (menuBtn) menuBtn.focus();
    }
  });
  modalQuery.addEventListener('change', () => setDrawer(false));
  setDrawer(false);

  /* ---------- Riel del recorrido: plegar / desplegar ---------- */
  const railToggle = $('#outline-toggle');
  function setRail(collapsed, persist) {
    if (collapsed) root.setAttribute('data-rail', 'collapsed'); else root.removeAttribute('data-rail');
    if (railToggle) {
      railToggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
      railToggle.setAttribute('aria-label', collapsed ? 'Desplegar el recorrido del caso' : 'Plegar el recorrido del caso');
      railToggle.setAttribute('title', collapsed ? 'Desplegar recorrido' : 'Plegar recorrido');
    }
    // Con el riel plegado, cada ícono muestra su sección al pasar el puntero
    $$('.outline-item').forEach((a) => {
      const h = $('.md-list-item__headline', a);
      if (collapsed && h) a.setAttribute('title', h.textContent); else a.removeAttribute('title');
    });
    if (persist) { try { localStorage.setItem('evp-rail', collapsed ? 'collapsed' : 'expanded'); } catch (e) { /* noop */ } }
  }
  setRail(root.getAttribute('data-rail') === 'collapsed', false);
  if (railToggle) railToggle.addEventListener('click', () => setRail(root.getAttribute('data-rail') !== 'collapsed', true));

  /* ---------- Formulario: etiquetas accesibles ---------- */
  const form = $('.form-container');
  if (form) {
    $$('.fq', form).forEach((fq, i) => {
      const label = $('.fq-label', fq);
      const hint = $('.fq-hint', fq);
      if (!label) return;
      label.id = 'fq-label-' + (i + 1);
      if (hint) hint.id = 'fq-hint-' + (i + 1);
      $$('select, textarea', fq).forEach((ctrl) => {
        ctrl.setAttribute('aria-labelledby', label.id);
        if (hint) ctrl.setAttribute('aria-describedby', hint.id);
      });
      const group = $('.md-radio-list, .md-segmented-button', fq);
      if (group) {
        group.setAttribute('role', 'radiogroup');
        group.setAttribute('aria-labelledby', label.id);
        if (hint) group.setAttribute('aria-describedby', hint.id);
      }
    });
  }

  /* ---------- Formulario: bloques colapsables ---------- */
  const blocks = $$('.form-block');
  const toggleAll = $('#fc-toggle-all');

  function setBlock(block, open) {
    block.classList.toggle('open', open);
    const btn = $('.form-block-header', block);
    if (btn) btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  const allOpen = () => blocks.every((b) => b.classList.contains('open'));
  function syncToggleAll() {
    if (!toggleAll) return;
    toggleAll.textContent = allOpen() ? 'Contraer todos los bloques' : 'Expandir todos los bloques';
  }
  blocks.forEach((block, i) => {
    const btn = $('.form-block-header', block);
    const body = $('.form-block-body', block);
    if (!btn || !body) return;
    body.id = body.id || 'fb-body-' + (i + 1);
    btn.setAttribute('aria-controls', body.id);
    setBlock(block, block.classList.contains('open'));
    btn.addEventListener('click', () => { setBlock(block, !block.classList.contains('open')); syncToggleAll(); });
  });
  if (toggleAll) {
    toggleAll.addEventListener('click', () => { const open = !allOpen(); blocks.forEach((b) => setBlock(b, open)); syncToggleAll(); });
    syncToggleAll();
  }

  /* ---------- Formulario: progreso ---------- */
  const fcBar = $('#fc-bar');
  const fcProgress = $('#fc-progress');
  const fcCount = $('#fc-count');
  function updateFormProgress() {
    if (!form) return;
    // Una pregunta cuenta como respondida si tiene alguna respuesta (select, texto o seleccion)
    const questions = $$('.fq', form);
    let filled = 0;
    questions.forEach((fq) => {
      const answered = $$('select', fq).some((s) => s.value)
        || $$('textarea, input[type="text"]', fq).some((t) => t.value.trim().length > 3)
        || !!fq.querySelector('input:checked');
      if (answered) filled++;
    });
    const total = questions.length;
    const pct = total ? Math.round((filled / total) * 100) : 0;
    if (fcBar) fcBar.style.width = pct + '%';
    if (fcProgress) {
      fcProgress.setAttribute('aria-valuenow', String(pct));
      fcProgress.setAttribute('aria-valuetext', filled + ' de ' + total + ' preguntas');
    }
    if (fcCount) fcCount.textContent = filled + ' de ' + total + ' preguntas con respuesta';
  }
  if (form) {
    form.addEventListener('change', updateFormProgress);
    form.addEventListener('input', updateFormProgress);
    updateFormProgress();
  }

  /* ---------- Tabs de requerimientos (patrón WAI-ARIA) ---------- */
  const tabs = $$('.req-tabs [role="tab"]');
  function activateTab(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.setAttribute('tabindex', on ? '0' : '-1');
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) { panel.classList.toggle('active', on); panel.hidden = !on; }
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => activateTab(tab, false));
    tab.addEventListener('keydown', (e) => {
      const map = { ArrowRight: tabs[(i + 1) % tabs.length], ArrowLeft: tabs[(i - 1 + tabs.length) % tabs.length], Home: tabs[0], End: tabs[tabs.length - 1] };
      if (map[e.key]) { e.preventDefault(); activateTab(map[e.key], true); }
    });
  });
  const initialTab = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
  if (initialTab) activateTab(initialTab, false);

  /* ---------- Tablas: etiquetas para la vista apilada ---------- */
  $$('.md-table--stack-compact').forEach((table) => {
    const heads = $$('thead th', table).map((th) => th.textContent.trim());
    $$('tbody tr', table).forEach((tr) => {
      Array.from(tr.children).forEach((td, i) => { if (heads[i]) td.setAttribute('data-label', heads[i]); });
    });
  });

  /* ---------- Recorrido del caso: sección activa y secciones recorridas ---------- */
  const STORE_KEY = 'evp-' + (document.body.dataset.case || 'caso01') + '-recorridas';
  const tabLinks = $$('#section-tabs a');
  const outlineLinks = $$('.outline-item');
  const sections = outlineLinks.map((a) => document.getElementById(a.dataset.section)).filter(Boolean);
  const outlineCount = $('#outline-count');
  const outlineBar = $('#outline-bar');
  const outlineProgress = $('#outline-progress');
  let visited = new Set();
  try { visited = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]')); } catch (e) { /* noop */ }

  function renderVisited() {
    outlineLinks.forEach((a) => {
      const done = visited.has(a.dataset.section);
      a.classList.toggle('is-done', done);
      const txt = $('.state-text', a);
      if (txt) txt.textContent = done ? 'Recorrida' : 'Pendiente';
    });
    const n = sections.filter((s) => visited.has(s.id)).length;
    if (outlineCount) outlineCount.textContent = n + ' de ' + sections.length + ' secciones recorridas';
    if (outlineBar) outlineBar.style.width = (sections.length ? (n / sections.length) * 100 : 0) + '%';
    if (outlineProgress) outlineProgress.setAttribute('aria-valuenow', String(n));
  }

  function setActive(id) {
    [...tabLinks, ...outlineLinks].forEach((a) => {
      const on = a.getAttribute('href') === '#' + id;
      if (on) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
    });
    const activeTab = tabLinks.find((a) => a.getAttribute('href') === '#' + id);
    const strip = $('#section-tabs');
    if (activeTab && strip && strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({ left: activeTab.offsetLeft - (strip.clientWidth - activeTab.offsetWidth) / 2, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }

  if ('IntersectionObserver' in window && sections.length) {
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-30% 0px -65% 0px' });
    sections.forEach((s) => activeObserver.observe(s));
    const hero = document.getElementById('inicio');
    if (hero) activeObserver.observe(hero);

    // Una sección cuenta como recorrida cuando su final entra en pantalla.
    const doneObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.closest('.case-section').id;
          if (!visited.has(id)) {
            visited.add(id);
            try { localStorage.setItem(STORE_KEY, JSON.stringify(Array.from(visited))); } catch (e) { /* noop */ }
            renderVisited();
          }
        }
      });
    }, { threshold: 1 });
    sections.forEach((s) => { const pager = $('.section-pager', s); if (pager) doneObserver.observe(pager); });

    // Barra superior con fondo al desplazarse (sin escuchar el scroll)
    const bar = $('#app-top-bar');
    const sentinel = document.createElement('div');
    sentinel.setAttribute('aria-hidden', 'true');
    sentinel.style.cssText = 'position:absolute;top:0;height:1px;width:1px;';
    document.body.prepend(sentinel);
    new IntersectionObserver(([entry]) => {
      if (bar) bar.classList.toggle('md-top-app-bar--scrolled', !entry.isIntersecting);
    }).observe(sentinel);
  }
  renderVisited();
})();
