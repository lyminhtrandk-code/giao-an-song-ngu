// Service worker: lưu app và thư viện để dùng được khi không có mạng.
// Mô hình dịch do thư viện transformers.js tự lưu trong bộ nhớ đệm của trình duyệt.
const CACHE = 'gasn-v1';
const CDN = /(^|\.)cdn\.jsdelivr\.net$|^cdnjs\.cloudflare\.com$/;

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', './index.html', './offline-worker.js'])));
});

self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);

  // File của app: lấy bản mới khi có mạng, mất mạng thì dùng bản đã lưu.
  if (url.origin === self.location.origin) {
    e.respondWith(
      fetch(e.request)
        .then((r) => { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); return r; })
        .catch(() => caches.match(e.request, { ignoreSearch: true }))
    );
    return;
  }

  // Thư viện từ CDN (JSZip, transformers.js, onnxruntime): dùng bản đã lưu nếu có.
  if (CDN.test(url.hostname)) {
    e.respondWith(
      caches.match(e.request).then((hit) => hit || fetch(e.request).then((r) => {
        if (r.ok) { const cp = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, cp)); }
        return r;
      }))
    );
  }
});
