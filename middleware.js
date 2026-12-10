// 網站暫停服務：所有請求一律回 404。
// 要恢復網站，刪除此檔案並推上 main 即可。
export default function middleware() {
  return new Response('404 Not Found', {
    status: 404,
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' },
  });
}
