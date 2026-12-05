/*!
 * lang-flip v1.0.0
 * Switch a website between Arabic and English (or any languages) with one click.
 * Flips right-to-left layout, swaps text, remembers the visitor's choice.
 * MIT License - https://github.com/Jax12126/lang-flip
 */
(function (root) {
  'use strict';

  // Languages written right-to-left
  var RTL_LANGS = ['ar', 'he', 'fa', 'ur'];

  // Attributes that can also be translated, e.g. data-ar-placeholder="..."
  var ATTRS = ['placeholder', 'title', 'alt', 'aria-label', 'value', 'content'];

  var STORAGE_KEY = 'lang-flip';

  // Default settings. Override with window.LangFlipConfig before loading this file.
  var config = {
    languages: ['en', 'ar'], // first one is the default
    remember: true,          // save the choice for the next visit
    detect: true             // use the browser language on the first visit
  };

  var current = null;

  function merge(target, source) {
    if (!source) return target;
    for (var key in source) {
      if (Object.prototype.hasOwnProperty.call(source, key)) target[key] = source[key];
    }
    return target;
  }

  function isRtl(lang) {
    return RTL_LANGS.indexOf(lang) !== -1;
  }

  function isSupported(lang) {
    return config.languages.indexOf(lang) !== -1;
  }

  function save(lang) {
    if (!config.remember) return;
    try { root.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* storage blocked */ }
  }

  function load() {
    if (!config.remember) return null;
    try { return root.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function detect() {
    if (!config.detect || !root.navigator) return null;
    var list = root.navigator.languages || [root.navigator.language || ''];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (isSupported(code)) return code;
    }
    return null;
  }

  function each(selector, fn) {
    var nodes = document.querySelectorAll(selector);
    for (var i = 0; i < nodes.length; i++) fn(nodes[i]);
  }

  function apply(lang) {
    var html = document.documentElement;
    html.setAttribute('lang', lang);
    html.setAttribute('dir', isRtl(lang) ? 'rtl' : 'ltr');

    // Text: <h1 data-en="Welcome" data-ar="أهلاً">
    // textContent is used (not innerHTML), so the text is always safe.
    each('[data-' + lang + ']', function (el) {
      el.textContent = el.getAttribute('data-' + lang);
    });

    // Attributes: <input data-en-placeholder="Name" data-ar-placeholder="الاسم">
    for (var i = 0; i < ATTRS.length; i++) {
      (function (attr) {
        var dataAttr = 'data-' + lang + '-' + attr;
        each('[' + dataAttr + ']', function (el) {
          var text = el.getAttribute(dataAttr);
          if (attr === 'value' && 'value' in el) el.value = text;
          el.setAttribute(attr, text);
        });
      })(ATTRS[i]);
    }

    // Mark the active language button: <button data-lang-set="ar">
    each('[data-lang-set]', function (el) {
      var active = el.getAttribute('data-lang-set') === lang;
      el.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function set(lang) {
    if (!isSupported(lang)) {
      if (root.console) root.console.warn('lang-flip: "' + lang + '" is not in the languages list');
      return;
    }
    var previous = current;
    current = lang;
    apply(lang);
    save(lang);
    if (previous !== lang && typeof root.CustomEvent === 'function') {
      document.dispatchEvent(new root.CustomEvent('langchange', {
        detail: { lang: lang, previous: previous, dir: isRtl(lang) ? 'rtl' : 'ltr' }
      }));
    }
  }

  function toggle() {
    var langs = config.languages;
    var next = langs[(langs.indexOf(current) + 1) % langs.length];
    set(next);
  }

  function onClick(event) {
    var target = event.target;
    if (!target || !target.closest) return;

    var setBtn = target.closest('[data-lang-set]');
    if (setBtn) {
      event.preventDefault();
      set(setBtn.getAttribute('data-lang-set'));
      return;
    }

    var toggleBtn = target.closest('[data-lang-toggle]');
    if (toggleBtn) {
      event.preventDefault();
      toggle();
    }
  }

  function init(options) {
    merge(config, options);
    var saved = load();
    var start = (saved && isSupported(saved)) ? saved : (detect() || config.languages[0]);
    current = null;
    set(start);
  }

  var started = false;
  function start() {
    if (started) return;
    started = true;
    document.addEventListener('click', onClick);
    init(root.LangFlipConfig);
  }

  // Public API
  root.LangFlip = {
    set: set,                                   // LangFlip.set('ar')
    toggle: toggle,                             // LangFlip.toggle()
    get: function () { return current; },       // LangFlip.get() -> 'ar'
    isRtl: function () { return isRtl(current); },
    refresh: function () { if (current) apply(current); }, // after adding new content
    init: function (options) {                  // LangFlip.init({ languages: ['ar', 'en'] })
      if (!started) { started = true; document.addEventListener('click', onClick); }
      init(options);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})(window);
