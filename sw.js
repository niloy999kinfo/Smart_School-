/* স্কুল ম্যানেজমেন্ট — ফোনে ইনস্টল ও অফলাইনে খোলার জন্য অ্যাপ-শেল ক্যাশ।
 * নেটওয়ার্ক-প্রথম: অনলাইনে সবসময় সর্বশেষ ফাইল আসে (আপডেট আটকে থাকে না); নেট না থাকলে শেষবারের কপি ক্যাশ থেকে খোলে।
 * Google লগইন, Drive API ও অন্য সব বাইরের অনুরোধ এখানে ছোঁয়া হয় না — সেগুলো ব্রাউজারই সরাসরি পাঠায়।
 * ডাটা (ছাত্র, নম্বর ইত্যাদি) ক্যাশে থাকে না; সেগুলো IndexedDB-তে, আগের মতোই। */
const VERSION = 'serp-shell-v1';
const SHELL = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
const CDN = ['cdn.tailwindcss.com', 'cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com', 'code.jquery.com'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => { /* একটি না এলেও ইনস্টল চলুক */ })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

// একই পাথের পুরোনো ?v= সংস্করণ ক্যাশ থেকে সরানো (ক্যাশ ফুলে না ওঠে)
async function put(req, res) {
  const c = await caches.open(VERSION);
  const u = new URL(req.url);
  const keys = await c.keys();
  await Promise.all(keys.filter((k) => { const x = new URL(k.url); return x.origin === u.origin && x.pathname === u.pathname && x.href !== u.href; }).map((k) => c.delete(k)));
  await c.put(req, res);
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  const same = url.origin === self.location.origin;
  if (!same && !CDN.includes(url.hostname)) return;                  // Google API/লগইন ইত্যাদি: ব্রাউজারেই যাক
  if (same) {
    e.respondWith(
      fetch(req).then((res) => { if (res && res.ok) put(req, res.clone()).catch(() => {}); return res; })
        .catch(() => caches.match(req).then((hit) => hit || caches.match(req, { ignoreSearch: true })).then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html').then((r) => r || caches.match('./')) : null)).then((r) => r || Response.error()))
    );
  } else {
    e.respondWith(
      caches.match(req).then((hit) => {
        const net = fetch(req).then((res) => { if (res && (res.ok || res.type === 'opaque')) put(req, res.clone()).catch(() => {}); return res; }).catch(() => hit || Response.error());
        return hit || net;                                           // CDN: ক্যাশ-প্রথম, পেছনে হালনাগাদ
      })
    );
  }
});
