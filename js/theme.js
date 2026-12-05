(function () {
  var LAMPS = {
    't-periwinkle': 'periwinkle',
    't-violet': 'violet',
    't-peach': 'peach',
    't-coral': 'coral',
    't-lilac': 'lilac',
    't-pink': 'pink',
    't-magenta': 'magenta',
    't-green': 'green'
  };
  var LAMP_IDS = Object.keys(LAMPS);
  var STORAGE_LAMP = 'constance-flow.landing.lamp';
  var STORAGE_APPEARANCE = 'constance-flow.landing.appearance';
  var root = document.documentElement;
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function systemDark() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function readStoredLamp() {
    try {
      var v = localStorage.getItem(STORAGE_LAMP);
      var vals = Object.values(LAMPS);
      return vals.indexOf(v) >= 0 ? v : 'periwinkle';
    } catch (e) {
      return 'periwinkle';
    }
  }

  function hasStoredAppearance() {
    try {
      var v = localStorage.getItem(STORAGE_APPEARANCE);
      return v === 'light' || v === 'dark';
    } catch (e) {
      return false;
    }
  }

  function readStoredAppearance() {
    try {
      var v = localStorage.getItem(STORAGE_APPEARANCE);
      if (v === 'light' || v === 'dark') return v;
    } catch (e) { /* ignore */ }
    return systemDark() ? 'dark' : 'light';
  }

  function lampIdForName(name) {
    for (var id in LAMPS) {
      if (LAMPS[id] === name) return id;
    }
    return 't-periwinkle';
  }

  function applyLamp(name) {
    root.setAttribute('data-lamp', name);
    var id = lampIdForName(name);
    var el = document.getElementById(id);
    if (el) el.checked = true;
    updateThemeColor();
  }

  function applyAppearance(mode) {
    root.setAttribute('data-appearance', mode);
    var light = document.getElementById('a-light');
    var dark = document.getElementById('a-dark');
    if (light && dark) {
      light.checked = mode === 'light';
      dark.checked = mode === 'dark';
    }
    updateThemeColor();
  }

  function updateThemeColor() {
    if (!metaTheme) return;
    var wash = getComputedStyle(root).getPropertyValue('--flow-wash').trim();
    if (wash) metaTheme.setAttribute('content', wash);
  }

  function persistLamp(name) {
    try {
      localStorage.setItem(STORAGE_LAMP, name);
    } catch (e) { /* ignore */ }
  }

  function persistAppearance(mode) {
    try {
      localStorage.setItem(STORAGE_APPEARANCE, mode);
    } catch (e) { /* ignore */ }
  }

  function onLampChange(id) {
    var name = LAMPS[id];
    if (!name) return;
    applyLamp(name);
    persistLamp(name);
  }

  function onAppearanceChange(mode) {
    applyAppearance(mode);
    persistAppearance(mode);
  }

  function wireRadios() {
    LAMP_IDS.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.addEventListener('change', function () {
          if (el.checked) onLampChange(id);
        });
      }
    });
    var light = document.getElementById('a-light');
    var dark = document.getElementById('a-dark');
    if (light) {
      light.addEventListener('change', function () {
        if (light.checked) onAppearanceChange('light');
      });
    }
    if (dark) {
      dark.addEventListener('change', function () {
        if (dark.checked) onAppearanceChange('dark');
      });
    }
  }

  function wireSystemAppearance() {
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var handler = function () {
      if (!hasStoredAppearance()) {
        applyAppearance(mq.matches ? 'dark' : 'light');
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', handler);
    else if (mq.addListener) mq.addListener(handler);
  }

  applyLamp(readStoredLamp());
  applyAppearance(readStoredAppearance());
  wireRadios();
  wireSystemAppearance();
  document.addEventListener('DOMContentLoaded', updateThemeColor);
})();