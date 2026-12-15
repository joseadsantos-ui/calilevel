// Service worker: guarda o app no aparelho para abrir sem internet.
// Um arquivo que falte no servidor não impede os outros de serem guardados.
// Ao mudar qualquer arquivo do app, aumente o número de CACHE para os usuários receberem a versão nova.
const CACHE = "calilevel-v5";
const ARQUIVOS = ["./", "index.html", "css/estilo.css", "js/dados.js", "js/app.js", "manifest.webmanifest", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(ARQUIVOS.map(a => c.add(a).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const r = e.request;
  if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(r, copia)); }
    return res;
  }).catch(() => r.mode === "navigate" ? caches.match("index.html") : undefined)));
});
