// =========================================================
// APP.JS - installing the game as an app, and keeping a copy for playing without internet (sw.js).
// =========================================================
const App = {
  ask: null, on: () => matchMedia('(display-mode: standalone),(display-mode: fullscreen)').matches || navigator.standalone === true,
  ios: () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1),
  button() { $('inst').hidden = App.on() || !('serviceWorker' in navigator) || /claude/i.test(location.hostname) || self.origin === 'null'; },
  steps(list) { $('iSteps').innerHTML = list.map(s => `<li>${s}</li>`).join(''); show('how2'); }
};
addEventListener('beforeinstallprompt', e => { e.preventDefault(); App.ask = e; App.button(); });
addEventListener('appinstalled', () => { App.ask = null; $('inst').hidden = true; });
$('inst').onclick = async () => {
  if (App.ask) { const a = App.ask; App.ask = null; a.prompt(); try { await a.userChoice; } catch (e) {} App.button(); return; }
  if (App.ios()) App.steps(['Tap the <b>Share</b> button in the browser (a square with an arrow pointing up). You may have to tap <b>...</b> first.', 'Scroll down and tap <b>Add to Home Screen</b>.', 'Tap <b>Add</b>, then open the game from its new icon.']);
  else App.steps(['Open the browser menu (the three dots).', 'Tap <b>Install app</b> or <b>Add to Home screen</b>.', 'Open the game from its new icon.']);
};
$('iBack').onclick = () => Menu.open();
App.button();
if ('serviceWorker' in navigator && !/claude/i.test(location.hostname) && self.origin !== 'null') addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
