// HO TIMER 오프라인 캐시 (한 번 열면 인터넷 없이도 실행)
// 파일을 수정하면 CACHE 이름의 숫자를 올려 주세요 (홈 화면 앱이 새 버전으로 교체됨)
const CACHE = "ho-timer-v14";
const FILES = ["./", "index.html", "manifest.json", "icon-180.png", "icon-192.png", "icon-512.png"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  // 네트워크 우선(브라우저 HTTP 캐시도 건너뜀), 실패하면 캐시 → 수정한 내용이 바로 반영되도록
  e.respondWith(fetch(e.request, { cache: "no-store" }).then(r => {
    const copy = r.clone();
    caches.open(CACHE).then(c => c.put(e.request, copy));
    return r;
  }).catch(() => caches.match(e.request)));
});
