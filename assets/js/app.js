/* ============================================================
   app.js — shell compartido + carga de datos + helpers
   Repositorio Nacional CTI · HonduWeb para IHCIETI (prototipo)
   ============================================================ */
(function () {
  'use strict';

  /* ---------- SVG icons (tabler-style, stroke) ---------- */
  var P = 'stroke="currentColor" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    users: '<path d="M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7z"/><path d="M3 20a6 6 0 0112 0"/><path d="M16.5 4.5a3.2 3.2 0 010 6.2"/><path d="M18 14.2A6 6 0 0121 20"/>',
    flask: '<path d="M9 3h6"/><path d="M10 3v5.5L5.2 17A2 2 0 007 20h10a2 2 0 001.8-2.9L14 8.5V3"/><path d="M7.7 14h8.6"/>',
    folder: '<path d="M3 7a2 2 0 012-2h4l2 2.5h8a2 2 0 012 2V17a2 2 0 01-2 2H5a2 2 0 01-2-2V7z"/>',
    gauge: '<path d="M12 14l4-4"/><path d="M5.5 18a8 8 0 1113 0"/><circle cx="12" cy="14" r="1.4" fill="currentColor" stroke="none"/>',
    file: '<path d="M6 3h7l5 5v13a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z"/><path d="M13 3v5h5"/><path d="M8.5 13h7M8.5 16.5h7"/>',
    shield: '<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z"/><path d="M9.5 12l1.8 1.8 3.4-3.6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.2-3.2"/>',
    bell: '<path d="M6 9a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6z"/><path d="M10 20a2 2 0 004 0"/>',
    chevronRight: '<path d="M9 6l6 6-6 6"/>',
    chevronDown: '<path d="M6 9l6 6 6-6"/>',
    arrowUp: '<path d="M12 19V5"/><path d="M6 11l6-6 6 6"/>',
    arrowDown: '<path d="M12 5v14"/><path d="M6 13l6 6 6-6"/>',
    arrowRight: '<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>',
    download: '<path d="M12 4v11"/><path d="M8 11l4 4 4-4"/><path d="M5 19h14"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    filter: '<path d="M4 5h16l-6 7v6l-4-2v-4L4 5z"/>',
    check: '<path d="M5 12l4.5 4.5L19 7"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5l3 2"/>',
    external: '<path d="M14 5h5v5"/><path d="M19 5l-8 8"/><path d="M18 14v4a1 1 0 01-1 1H6a1 1 0 01-1-1V7a1 1 0 011-1h4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    dots: '<circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none"/>',
    building: '<path d="M4 21V5a1 1 0 011-1h8a1 1 0 011 1v16"/><path d="M14 9h5a1 1 0 011 1v11"/><path d="M7 8h3M7 12h3M7 16h3M17 13h1M17 17h1"/><path d="M3 21h18"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="M9 13.5L8 21l4-2 4 2-1-7.5"/>',
    pin: '<path d="M12 21s-6-5-6-10a6 6 0 1112 0c0 5-6 10-6 10z"/><circle cx="12" cy="11" r="2"/>',
    layers: '<path d="M12 3l9 5-9 5-9-5 9-5z"/><path d="M3 13l9 5 9-5"/>',
    activity: '<path d="M3 12h4l2.5 7L14 5l2.5 7H21"/>',
    database: '<ellipse cx="12" cy="5.5" rx="7" ry="2.8"/><path d="M5 5.5v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6"/><path d="M5 11.5v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    edit: '<path d="M4 20h4L18.5 9.5a2 2 0 00-2.8-2.8L5 17.2V20z"/><path d="M14 7l3 3"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/>',
    trash: '<path d="M5 7h14"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2"/><path d="M7 7l1 13a1 1 0 001 1h6a1 1 0 001-1l1-13"/>',
    calendar: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 9h16M8 3v4M16 3v4"/>',
    chartBar: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M4 7l8 6 8-6"/>',
    phone: '<path d="M4 5c0 9 6 15 15 15l-1-4-4-1-2 2a12 12 0 01-5-5l2-2-1-4-4-1z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    book: '<path d="M5 4h11a2 2 0 012 2v14H7a2 2 0 01-2-2V4z"/><path d="M5 18a2 2 0 012-2h11"/>',
    star: '<path d="M12 4l2.3 5 5.2.5-4 3.4 1.3 5.1L12 15l-4.8 3 1.3-5.1-4-3.4 5.2-.5L12 4z"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/>',
    trend: '<path d="M4 15l5-5 3 3 7-8"/><path d="M16 5h4v4"/>',
    logout: '<path d="M14 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2v-2"/><path d="M18 12H9M15 9l3 3-3 3"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19 12a7 7 0 00-.1-1l2-1.5-2-3.5-2.3 1a7 7 0 00-1.7-1L14.5 2h-5l-.4 2.5a7 7 0 00-1.7 1l-2.3-1-2 3.5 2 1.5a7 7 0 000 2l-2 1.5 2 3.5 2.3-1a7 7 0 001.7 1l.4 2.5h5l.4-2.5a7 7 0 001.7-1l2.3 1 2-3.5-2-1.5a7 7 0 00.1-1z"/>',
    check2: '<circle cx="12" cy="12" r="8"/><path d="M8.5 12l2.2 2.2 4.3-4.4"/>',
    dot: '<circle cx="12" cy="12" r="3" fill="currentColor" stroke="none"/>',
  };
  function icon(name, cls) {
    var p = ICONS[name] || ICONS.dot;
    return '<svg viewBox="0 0 24 24" ' + P + (cls ? ' class="' + cls + '"' : '') + '>' + p + '</svg>';
  }

  /* ---------- Navigation model ---------- */
  var NAV = [
    { label: 'General', items: [
      { key: 'dashboard', name: 'Panel de control', href: 'dashboard.html', icon: 'grid' },
    ]},
    { label: 'Registro', items: [
      { key: 'investigadores', name: 'Investigadores', href: 'investigadores.html', icon: 'users', badge: '1,284' },
      { key: 'proyectos', name: 'Proyectos', href: 'proyectos.html', icon: 'flask', badge: '342' },
      { key: 'repositorio', name: 'Repositorio documental', href: 'repositorio.html', icon: 'folder' },
    ]},
    { label: 'Análisis', items: [
      { key: 'indicadores', name: 'Indicadores', href: 'indicadores.html', icon: 'gauge' },
      { key: 'informes', name: 'Informes', href: 'informes.html', icon: 'file' },
    ]},
    { label: 'Administración', items: [
      { key: 'usuarios', name: 'Usuarios y roles', href: 'usuarios.html', icon: 'shield' },
    ]},
  ];

  function brandGlyph(size) {
    size = size || 30;
    // node-network signature mark
    return '<svg class="brand-glyph" width="' + size + '" height="' + size + '" viewBox="0 0 32 32" fill="none">' +
      '<rect width="32" height="32" rx="9" fill="#0FA9A0"/>' +
      '<g stroke="#fff" stroke-width="1.4" opacity=".95">' +
      '<line x1="10" y1="11" x2="16" y2="7"/><line x1="16" y1="7" x2="22" y2="12"/>' +
      '<line x1="10" y1="11" x2="12" y2="20"/><line x1="12" y1="20" x2="22" y2="12"/>' +
      '<line x1="12" y1="20" x2="21" y2="22"/><line x1="22" y1="12" x2="21" y2="22"/></g>' +
      '<g fill="#fff">' +
      '<circle cx="16" cy="7" r="2.5"/><circle cx="10" cy="11" r="2.2"/><circle cx="22" cy="12" r="2.4"/>' +
      '<circle cx="12" cy="20" r="2.2"/><circle cx="21" cy="22" r="2"/></g></svg>';
  }

  /* ---------- Build shell ---------- */
  function buildShell() {
    var page = document.body.dataset.page || '';
    var title = document.body.dataset.title || 'Panel de control';
    var view = document.querySelector('main.content');
    if (!view) return;

    // group label for breadcrumb
    var groupLabel = 'General';
    NAV.forEach(function (g) { g.items.forEach(function (it) { if (it.key === page) groupLabel = g.label; }); });

    // sidebar
    var aside = document.createElement('aside');
    aside.className = 'sidebar';
    var navHtml = '';
    NAV.forEach(function (g) {
      navHtml += '<div class="nav-group"><div class="nav-label">' + g.label + '</div>';
      g.items.forEach(function (it) {
        navHtml += '<a class="nav-item' + (it.key === page ? ' active' : '') + '" href="' + it.href + '">' +
          icon(it.icon) + '<span>' + it.name + '</span>' +
          (it.badge ? '<span class="nav-badge">' + it.badge + '</span>' : '') + '</a>';
      });
      navHtml += '</div>';
    });
    aside.innerHTML =
      '<div class="brand">' + brandGlyph(32) +
        '<div class="brand-txt"><span class="brand-name">Repositorio CTI</span><span class="brand-sub">IHCIETI · Honduras</span></div></div>' +
      '<nav class="nav">' + navHtml + '</nav>' +
      '<div class="nav-foot">Prototipo · <b>HonduWeb</b><br>Datos de demostración</div>';

    // main + topbar
    var main = document.createElement('div');
    main.className = 'main';
    var topbar = document.createElement('header');
    topbar.className = 'topbar';
    topbar.innerHTML =
      '<button class="icon-btn hamburger" id="navToggle" aria-label="Menú">' + icon('menu') + '</button>' +
      '<div class="crumbs"><span>' + groupLabel + '</span><span class="sep">' + icon('chevronRight') + '</span>' +
        '<span class="topbar-title">' + title + '</span></div>' +
      '<div class="topbar-actions">' +
        '<div class="search hide-sm">' + icon('search') + '<input placeholder="Buscar investigador, proyecto, indicador…"></div>' +
        '<button class="icon-btn" aria-label="Notificaciones">' + icon('bell') + '<span class="dot"></span></button>' +
        '<div class="userchip"><div class="avatar av-navy">MV</div>' +
          '<div class="who hide-sm"><b>M. Velásquez</b><span class="ms-tag"><i></i>Microsoft 365</span></div>' +
          icon('chevronDown') + '</div>' +
      '</div>';

    var scrim = document.createElement('div');
    scrim.className = 'scrim';

    // assemble
    view.parentNode.removeChild(view);
    main.appendChild(topbar);
    main.appendChild(view);
    document.body.insertBefore(aside, document.body.firstChild);
    document.body.appendChild(main);
    document.body.appendChild(scrim);

    // mobile nav
    var toggle = document.getElementById('navToggle');
    if (toggle) toggle.addEventListener('click', function () { document.body.classList.toggle('nav-open'); });
    scrim.addEventListener('click', function () { document.body.classList.remove('nav-open'); });

    autoReveal();
  }

  /* ---------- Data loader (txt files = "base de datos") ---------- */
  function data(name) {
    return fetch('data/' + name + '.txt', { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { return JSON.parse(t); })
      .catch(function (e) {
        console.warn('[App.data] no se pudo cargar "' + name + '.txt":', e.message,
          '\nSirve el sitio por HTTP (Laragon o GitHub Pages), no con file://');
        return null;
      });
  }

  /* ---------- Helpers ---------- */
  var nf = new Intl.NumberFormat('es-HN');
  function num(n) { return nf.format(n); }
  function pct(n, d) { return (n).toFixed(d == null ? 0 : d) + '%'; }

  function countUp(el, to, opts) {
    opts = opts || {};
    var pfx = opts.prefix || '', sfx = opts.suffix || '';
    function fmt(v) { return pfx + (opts.decimals ? Number(v).toFixed(opts.decimals) : num(Math.round(v))) + sfx; }
    if (prefersReduced()) { el.textContent = fmt(to); return; }
    var dur = opts.dur || 900, start = performance.now(), from = opts.from || 0, done = false;
    function finalize() { if (done) return; done = true; el.textContent = fmt(to); }
    function step(now) {
      if (done) return;
      var t = Math.min(1, (now - start) / dur);
      var e = 1 - Math.pow(1 - t, 3);
      el.textContent = fmt(from + (to - from) * e);
      if (t < 1) requestAnimationFrame(step); else finalize();
    }
    requestAnimationFrame(step);
    // safety net: guarantees the final value even if requestAnimationFrame is throttled (background tab)
    setTimeout(finalize, dur + 150);
  }

  function autoReveal(root) {
    var els = (root || document).querySelectorAll('.reveal:not([data-revealed])');
    els.forEach(function (el, i) {
      el.setAttribute('data-revealed', '1');
      if (!prefersReduced()) el.style.animationDelay = (i * 45) + 'ms';
    });
  }

  function prefersReduced() {
    return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function el(html) {
    // use <template> so table fragments (<tr>, <td>, <option>…) parse correctly,
    // which a plain <div> would silently discard.
    var t = document.createElement('template'); t.innerHTML = String(html).trim();
    return t.content.firstElementChild || (function () { var d = document.createElement('div'); d.innerHTML = String(html).trim(); return d.firstElementChild; })();
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  // deterministic avatar color by string
  var AV = ['av-teal', 'av-navy', 'av-amber', 'av-coral', 'av-violet', 'av-green'];
  function avatarClass(seed) {
    var h = 0; seed = String(seed || '');
    for (var i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
    return AV[h % AV.length];
  }
  function initials(name) {
    var p = String(name || '').trim().split(/\s+/);
    return ((p[0] || '')[0] || '') + ((p[1] || '')[0] || '');
  }

  /* palette for charts (categorical, accessible) */
  var PALETTE = ['#0FA9A0', '#17416B', '#E0A43B', '#E4614B', '#6E56CF', '#2FA36B', '#3E93D6', '#B0708F'];

  /* shared ApexCharts base */
  function apexBase() {
    return {
      chart: { fontFamily: "'Inter',sans-serif", toolbar: { show: false }, animations: { enabled: !prefersReduced(), easing: 'easeinout', speed: 700 } },
      colors: PALETTE,
      grid: { borderColor: '#EDF2F6', strokeDashArray: 4, padding: { left: 6, right: 6 } },
      dataLabels: { enabled: false },
      tooltip: { style: { fontSize: '12px' } },
      legend: { fontSize: '12px', markers: { radius: 4 }, labels: { colors: '#5E7183' } },
      xaxis: { labels: { style: { colors: '#8496A6', fontSize: '11px' } }, axisBorder: { color: '#E3EAF0' }, axisTicks: { color: '#E3EAF0' } },
      yaxis: { labels: { style: { colors: '#8496A6', fontSize: '11px' } } },
    };
  }
  function merge(a, b) {
    var o = {}; var k;
    for (k in a) o[k] = a[k];
    for (k in b) { o[k] = (b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) && a[k]) ? merge(a[k], b[k]) : b[k]; }
    return o;
  }

  /* ---------- Toast ---------- */
  function toast(msg, opts) {
    opts = opts || {};
    var type = opts.type || 'success';
    var host = document.querySelector('.toasts');
    if (!host) { host = document.createElement('div'); host.className = 'toasts'; document.body.appendChild(host); }
    var ic = type === 'success' ? 'check2' : (type === 'error' ? 'x' : 'bell');
    var t = document.createElement('div');
    t.className = 'toast ' + type;
    t.innerHTML = '<span class="ti">' + icon(ic) + '</span><span>' + esc(msg) + '</span>';
    host.appendChild(t);
    setTimeout(function () { t.classList.add('show'); }, 12);
    setTimeout(function () { t.classList.remove('show'); setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 260); }, opts.dur || 2800);
  }

  /* ---------- Modal ---------- */
  function modal(opts) {
    opts = opts || {};
    var back = document.createElement('div');
    back.className = 'modal-backdrop';
    var actions = (opts.actions || []).map(function (a, i) {
      return '<button class="btn ' + (a.class || '') + '" data-act="' + i + '">' + (a.icon ? icon(a.icon) : '') + esc(a.label) + '</button>';
    }).join('');
    back.innerHTML = '<div class="modal ' + (opts.size || '') + '" role="dialog" aria-modal="true">' +
      '<div class="modal-head">' + (opts.icon ? '<div class="mh-ic">' + icon(opts.icon) + '</div>' : '') +
        '<div><div class="modal-title">' + esc(opts.title || '') + '</div>' +
        (opts.subtitle ? '<div class="modal-sub">' + esc(opts.subtitle) + '</div>' : '') + '</div>' +
        '<button class="modal-x" aria-label="Cerrar">' + icon('x') + '</button></div>' +
      '<div class="modal-body"></div>' +
      (actions ? '<div class="modal-foot">' + actions + '</div>' : '') + '</div>';
    var bodyEl = back.querySelector('.modal-body');
    if (typeof opts.body === 'string') bodyEl.innerHTML = opts.body;
    else if (opts.body) bodyEl.appendChild(opts.body);
    document.body.appendChild(back);
    document.body.style.overflow = 'hidden';
    setTimeout(function () { back.classList.add('show'); }, 12);
    function close() {
      back.classList.remove('show'); document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { if (back.parentNode) back.parentNode.removeChild(back); }, 220);
      if (opts.onClose) opts.onClose();
    }
    function onKey(e) { if (e.key === 'Escape') close(); }
    back.querySelector('.modal-x').addEventListener('click', close);
    back.addEventListener('mousedown', function (e) { if (e.target === back) close(); });
    document.addEventListener('keydown', onKey);
    (opts.actions || []).forEach(function (a, i) {
      var b = back.querySelector('[data-act="' + i + '"]');
      if (b) b.addEventListener('click', function () { if (a.onClick) a.onClick(close, back); });
    });
    return { close: close, root: back, body: bodyEl };
  }

  /* ---------- Form modal ---------- */
  function formModal(opts) {
    opts = opts || {};
    var fields = opts.fields || [];
    var form = document.createElement('form');
    form.className = 'form-grid';
    form.setAttribute('novalidate', '');
    fields.forEach(function (f) {
      if (f.type === 'section') { var s = document.createElement('div'); s.className = 'form-section'; s.textContent = f.label; form.appendChild(s); return; }
      var wrap = document.createElement('div');
      wrap.className = 'form-field col-' + (f.col || 1);
      wrap.setAttribute('data-name', f.name);
      var id = 'f_' + f.name;
      var ctrl;
      if (f.type === 'textarea') ctrl = '<textarea id="' + id + '" class="form-control" placeholder="' + esc(f.placeholder || '') + '">' + esc(f.value || '') + '</textarea>';
      else if (f.type === 'select') ctrl = '<select id="' + id + '" class="form-control">' + (f.options || []).map(function (o) {
        var v = typeof o === 'string' ? o : o.value, l = typeof o === 'string' ? o : o.label;
        return '<option value="' + esc(v) + '"' + (String(f.value) === String(v) ? ' selected' : '') + '>' + esc(l) + '</option>';
      }).join('') + '</select>';
      else ctrl = '<input id="' + id + '" type="' + (f.type || 'text') + '" class="form-control" placeholder="' + esc(f.placeholder || '') + '" value="' + esc(f.value == null ? '' : f.value) + '">';
      wrap.innerHTML = '<label for="' + id + '">' + esc(f.label) + (f.required ? ' <span class="req">*</span>' : '') + '</label>' + ctrl + (f.help ? '<span class="form-help">' + esc(f.help) + '</span>' : '');
      form.appendChild(wrap);
    });
    function submit(close) {
      var values = {}, ok = true, firstBad = null;
      fields.forEach(function (f) {
        if (f.type === 'section') return;
        var wrap = form.querySelector('[data-name="' + f.name + '"]');
        var ctrl = wrap.querySelector('.form-control');
        var val = (ctrl.value || '').trim();
        values[f.name] = val;
        wrap.classList.remove('error');
        if (f.required && !val) { ok = false; wrap.classList.add('error'); if (!firstBad) firstBad = ctrl; }
      });
      if (!ok) { if (firstBad) firstBad.focus(); toast('Completá los campos obligatorios.', { type: 'error' }); return; }
      if (opts.onSubmit) opts.onSubmit(values, close);
    }
    var m = modal({
      title: opts.title, subtitle: opts.subtitle, icon: opts.icon || 'edit', size: opts.size || '',
      body: form,
      actions: [
        { label: 'Cancelar', class: 'btn-ghost', onClick: function (close) { close(); } },
        { label: opts.submitLabel || 'Guardar', class: 'btn-primary', icon: opts.submitIcon || 'check', onClick: function (close) { submit(close); } },
      ],
    });
    form.addEventListener('submit', function (e) { e.preventDefault(); submit(m.close); });
    setTimeout(function () { var f0 = form.querySelector('.form-control'); if (f0) f0.focus(); }, 80);
    return m;
  }

  /* ---------- Mini-DB: semilla (txt) + overlay persistente (localStorage) ---------- */
  var DBK = 'ihcieti.db.';
  function _ov(name) { try { return JSON.parse(localStorage.getItem(DBK + name)) || { add: [], upd: {}, del: [] }; } catch (e) { return { add: [], upd: {}, del: [] }; } }
  function _save(name, o) { try { localStorage.setItem(DBK + name, JSON.stringify(o)); } catch (e) {} }
  var db = {
    merge: function (name, seed, idKey) {
      idKey = idKey || 'id'; var o = _ov(name);
      var base = (seed || []).filter(function (r) { return o.del.indexOf(r[idKey]) < 0; })
        .map(function (r) { var p = o.upd[r[idKey]]; return p ? Object.assign({}, r, p) : r; });
      return o.add.concat(base);
    },
    add: function (name, rec) { var o = _ov(name); o.add.unshift(rec); _save(name, o); return rec; },
    update: function (name, idKey, id, patch) {
      var o = _ov(name), inAdd = false;
      o.add.forEach(function (r) { if (r[idKey] === id) { Object.assign(r, patch); inAdd = true; } });
      if (!inAdd) o.upd[id] = Object.assign({}, o.upd[id] || {}, patch);
      _save(name, o);
    },
    remove: function (name, idKey, id) {
      var o = _ov(name), i = -1;
      o.add.forEach(function (r, idx) { if (r[idKey] === id) i = idx; });
      if (i >= 0) o.add.splice(i, 1); else o.del.push(id);
      _save(name, o);
    },
    reset: function (name) {
      if (name) localStorage.removeItem(DBK + name);
      else Object.keys(localStorage).forEach(function (k) { if (k.indexOf(DBK) === 0) localStorage.removeItem(k); });
    },
    nextId: function (prefix) { return prefix + '-' + String(Date.now()).slice(-5); },
  };

  window.App = {
    icon: icon, data: data, num: num, pct: pct, countUp: countUp, reveal: autoReveal,
    el: el, esc: esc, avatarClass: avatarClass, initials: initials,
    PALETTE: PALETTE, apex: function (opts) { return merge(apexBase(), opts || {}); },
    NAV: NAV, brandGlyph: brandGlyph,
    toast: toast, modal: modal, formModal: formModal, db: db,
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildShell);
  else buildShell();
})();
