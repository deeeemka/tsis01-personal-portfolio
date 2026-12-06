/*
  app.js — behavior only. All visible text comes from translations.js.
  Dynamic text is written with textContent / setAttribute only (no HTML string injection).
*/
(function () {
  'use strict';

  var SUPPORTED = ['kk', 'ru', 'en'];
  var STORAGE_KEY = 'portfolio-lang';
  var DICT = window.TRANSLATIONS || {};

  var state = {
    lang: 'en',
    // Per-field validation message keys (e.g. 'err.nameRequired'), or null when valid.
    errors: { name: null, email: null, message: null },
    // Form banner state: 'idle' | 'error' | 'success'. Re-rendered on every language change.
    formState: 'idle'
  };
  var STATUS_KEYS = { error: 'form.status.fix', success: 'form.status.ok' };

  /* ---------- helpers ---------- */
  function qs(sel, root) { return (root || document).querySelector(sel); }
  function qsa(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function t(key) {
    var current = DICT[state.lang];
    return (current && Object.prototype.hasOwnProperty.call(current, key)) ? current[key] : '';
  }

  function storageGet() {
    try { return window.sessionStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }
  function storageSet(value) {
    try { window.sessionStorage.setItem(STORAGE_KEY, value); } catch (e) { /* storage unavailable: ignore */ }
  }

  function isSupported(lang) { return SUPPORTED.indexOf(lang) !== -1; }

  function detectLanguage() {
    var stored = storageGet();
    if (stored && isSupported(stored)) { return stored; }
    var list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || 'en'];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || '').toLowerCase().slice(0, 2);
      if (isSupported(code)) { return code; }
    }
    return 'en';
  }

  /* ---------- translation ---------- */
  function applyLanguage(lang, persist) {
    if (!isSupported(lang)) { lang = 'en'; }
    state.lang = lang;
    document.documentElement.lang = lang;
    document.title = t('meta.title');

    qsa('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    qsa('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });
    qsa('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    });
    qsa('[data-i18n-aria-label]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria-label')));
    });
    qsa('[data-i18n-content]').forEach(function (el) {
      el.setAttribute('content', t(el.getAttribute('data-i18n-content')));
    });

    qsa('[data-lang]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-lang') === lang ? 'true' : 'false');
    });

    renderFormMessages();
    if (persist) { storageSet(lang); }
  }

  function initLanguageSwitcher() {
    qsa('[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        if (lang !== state.lang) { applyLanguage(lang, true); }
      });
    });
  }

  /* ---------- header, drawer, active link ---------- */
  var drawer, overlay, toggleBtn, closeBtn, lastFocus = null;

  function setDrawer(open) {
    drawer.classList.toggle('is-open', open);
    overlay.classList.toggle('is-open', open);
    document.body.classList.toggle('drawer-open', open);
    toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      lastFocus = document.activeElement;
      closeBtn.focus();
    } else if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
      lastFocus = null;
    }
  }

  function drawerIsOpen() { return drawer.classList.contains('is-open'); }

  function trapFocus(event) {
    if (event.key !== 'Tab' || !drawerIsOpen()) { return; }
    var items = qsa('a[href], button:not([disabled])', drawer);
    if (!items.length) { return; }
    var first = items[0];
    var last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function initDrawer() {
    drawer = qs('#mobile-drawer');
    overlay = qs('#drawer-overlay');
    toggleBtn = qs('#menu-toggle');
    closeBtn = qs('#menu-close');
    if (!drawer || !overlay || !toggleBtn || !closeBtn) { return; }

    toggleBtn.addEventListener('click', function () { setDrawer(!drawerIsOpen()); });
    closeBtn.addEventListener('click', function () { setDrawer(false); });
    overlay.addEventListener('click', function () { setDrawer(false); });

    qsa('a[href^="#"]', drawer).forEach(function (link) {
      link.addEventListener('click', function () {
        lastFocus = null;
        setDrawer(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawerIsOpen()) { setDrawer(false); }
      trapFocus(event);
    });

    if (window.matchMedia) {
      var desktop = window.matchMedia('(min-width: 1024px)');
      var onChange = function (e) { if (e.matches && drawerIsOpen()) { setDrawer(false); } };
      if (desktop.addEventListener) { desktop.addEventListener('change', onChange); }
      else if (desktop.addListener) { desktop.addListener(onChange); }
    }
  }

  function initHeaderShadow() {
    var header = qs('#site-header');
    if (!header) { return; }
    var update = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  function initActiveLink() {
    var sections = qsa('main section[id]');
    if (!('IntersectionObserver' in window) || !sections.length) { return; }
    var links = qsa('nav a.nav-link[href^="#"]');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        var id = '#' + entry.target.id;
        links.forEach(function (link) {
          if (link.getAttribute('href') === id) { link.setAttribute('aria-current', 'true'); }
          else { link.removeAttribute('aria-current'); }
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(function (section) { observer.observe(section); });
  }

  /* ---------- profile image fallback ---------- */
  function initProfileImage() {
    var img = qs('#profile-img');
    if (!img) { return; }
    var hide = function () { img.hidden = true; };
    img.addEventListener('error', hide);
    if (img.complete && img.naturalWidth === 0) { hide(); }
  }

  /* ---------- contact form ---------- */
  var FIELDS = ['name', 'email', 'message'];
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function fieldEl(name) { return qs('#field-' + name); }
  function errorEl(name) { return qs('#error-' + name); }

  function validate(name, rawValue) {
    var value = String(rawValue || '').trim();
    if (name === 'name') {
      if (!value) { return 'err.nameRequired'; }
      if (value.length < 2) { return 'err.nameShort'; }
      if (value.length > 80) { return 'err.nameLong'; }
    } else if (name === 'email') {
      if (!value) { return 'err.emailRequired'; }
      if (value.length > 254 || !EMAIL_RE.test(value)) { return 'err.emailInvalid'; }
    } else if (name === 'message') {
      if (!value) { return 'err.msgRequired'; }
      if (value.length < 10) { return 'err.msgShort'; }
      if (value.length > 1000) { return 'err.msgLong'; }
    }
    return null;
  }

  function renderFormMessages() {
    FIELDS.forEach(function (name) {
      var input = fieldEl(name);
      var out = errorEl(name);
      if (!input || !out) { return; }
      var key = state.errors[name];
      if (key) {
        out.textContent = t(key);
        out.hidden = false;
        input.setAttribute('aria-invalid', 'true');
      } else {
        out.textContent = '';
        out.hidden = true;
        input.removeAttribute('aria-invalid');
      }
    });
    var status = qs('#form-status');
    if (status) {
      status.textContent = STATUS_KEYS[state.formState] ? t(STATUS_KEYS[state.formState]) : '';
      status.classList.toggle('is-error', state.formState === 'error');
      status.classList.toggle('is-ok', state.formState === 'success');
    }
  }

  function hidePreview() {
    var box = qs('#preview');
    if (box) { box.hidden = true; }
  }

  function showPreview(values) {
    var box = qs('#preview');
    if (!box) { return; }
    qs('#preview-name').textContent = values.name.trim();
    qs('#preview-email').textContent = values.email.trim();
    qs('#preview-message').textContent = values.message.trim();
    box.hidden = false;
    box.focus();
  }

  function initForm() {
    var form = qs('#contact-form');
    if (!form) { return; }

    FIELDS.forEach(function (name) {
      var input = fieldEl(name);
      if (!input) { return; }
      input.addEventListener('blur', function () {
        if (!input.value.trim() && !state.errors[name]) { return; }
        state.errors[name] = validate(name, input.value);
        renderFormMessages();
      });
      input.addEventListener('input', function () {
        if (state.errors[name]) {
          state.errors[name] = validate(name, input.value);
          renderFormMessages();
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var values = {};
      var firstInvalid = null;
      FIELDS.forEach(function (name) {
        values[name] = fieldEl(name).value;
        state.errors[name] = validate(name, values[name]);
        if (state.errors[name] && !firstInvalid) { firstInvalid = name; }
      });

      if (firstInvalid) {
        state.formState = 'error';
        hidePreview();
        renderFormMessages();
        fieldEl(firstInvalid).focus();
        return;
      }

      state.formState = 'success';
      renderFormMessages();
      showPreview(values);
    });

    var editBtn = qs('#preview-edit');
    if (editBtn) {
      editBtn.addEventListener('click', function () {
        hidePreview();
        state.formState = 'idle';
        renderFormMessages();
        fieldEl('name').focus();
      });
    }

    var clearBtn = qs('#preview-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        form.reset();
        FIELDS.forEach(function (name) { state.errors[name] = null; });
        hidePreview();
        state.formState = 'idle';
        renderFormMessages();
        fieldEl('name').focus();
      });
    }
  }

  /* ---------- start ---------- */
  function init() {
    initLanguageSwitcher();
    initDrawer();
    initHeaderShadow();
    initActiveLink();
    initProfileImage();
    initForm();
    applyLanguage(detectLanguage(), false);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
