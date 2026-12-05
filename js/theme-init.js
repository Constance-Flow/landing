(function () {
  var LAMPS = ['periwinkle', 'violet', 'peach', 'coral', 'lilac', 'pink', 'magenta', 'green'];
  var STORAGE_LAMP = 'constance-flow.landing.lamp';
  var STORAGE_APPEARANCE = 'constance-flow.landing.appearance';
  var root = document.documentElement;
  var lamp = 'periwinkle';
  var appearance = 'light';
  try {
    var storedLamp = localStorage.getItem(STORAGE_LAMP);
    if (storedLamp && LAMPS.indexOf(storedLamp) >= 0) lamp = storedLamp;
    var storedApp = localStorage.getItem(STORAGE_APPEARANCE);
    if (storedApp === 'light' || storedApp === 'dark') {
      appearance = storedApp;
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      appearance = 'dark';
    }
  } catch (e) { /* ignore */ }
  root.setAttribute('data-lamp', lamp);
  root.setAttribute('data-appearance', appearance);
})();