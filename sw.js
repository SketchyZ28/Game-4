// Plays without internet. Online you always get the newest build; offline it uses the saved copy.
// Change the number in CACHE with every build, and add any new file to FILES.
// All the games share one web address, so only ever delete caches that start with 'urs-'.
const CACHE = 'urs-v4.1';
const FILES = ['./', './index.html', './style.css', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png',
  './fonts/baloo-2-latin-800-normal.woff2', './fonts/bangers-latin-400-normal.woff2', './fonts/barlow-semi-condensed-latin-600-normal.woff2', './fonts/barlow-semi-condensed-latin-800-normal.woff2', './fonts/bowlby-one-latin-400-normal.woff2', './fonts/pirata-one-latin-400-normal.woff2', './js/art.js', './js/core.js', './js/fighters.js', './js/game.js', './js/heroes.js', './js/input.js', './js/controls.js', './js/lib/peerjs.min.js', './js/lib/qrcode.js', './js/menu.js', './js/maps.js', './js/editor.js', './js/music-songs.js', './js/music.js', './js/songs.js', './js/song.js', './js/viva.js', './js/juke.js', './js/net.js', './js/pets.js', './js/powers.js', './js/scenes.js', './js/stages.js', './js/story.js', './js/plot.js', './js/ember.js', './js/candy.js', './js/robots.js', './js/patch.js', './js/castle.js', './js/ruckus.js', './js/keg.js', './js/kit.js', './js/mine.js', './js/wear.js', './js/album.js', './js/air.js', './js/wood.js', './js/flight.js', './js/grain.js', './js/vista.js', './js/views.js', './js/light.js', './js/view-lake.js', './js/page1.js', './js/realm.js', './js/view-ember.js', './js/view-harbor.js', './js/view-castle.js', './js/view-edge.js', './js/planets.js', './js/bodies.js', './js/atlas.js', './js/poppy.js', './js/dot.js', './js/tape.js', './js/theater.js', './js/harbor.js', './js/koon.js', './js/nutt.js', './js/ripple.js', './js/lake.js', './js/original.js', './js/edge.js', './js/cook.js', './js/pepper.js', './js/routes.js', './js/paths.js', './js/makeup.js', './js/lines.js', './js/sky.js', './js/brittle.js', './js/ruins.js', './js/view.js', './js/app.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('urs-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok && !u.search) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(() => caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(m => m || (e.request.mode === 'navigate' ? caches.open(CACHE).then(c => c.match('./index.html')) : Response.error()))));
});
