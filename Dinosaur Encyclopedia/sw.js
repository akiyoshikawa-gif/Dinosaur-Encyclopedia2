// インストール時にファイルをキャッシュする設定（中身は空でもOK）
self.addEventListener('install', (event) => {
  console.log('Service Worker installed.');
});

self.addEventListener('fetch', (event) => {
  // ここでオフライン動作の制御ができますが、最初は空で大丈夫です
});