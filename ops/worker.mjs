// Temporary marketing facade. All app routes retain their existing origin and headers.
const PAGES = 'https://acef89.github.io/buildassist-ai-consulting';
const DOCUMENTS = new Set(['/', '/index.html', '/consulting-privacy.html', '/consulting-terms.html', '/robots.txt', '/sitemap.xml']);
const ASSETS = new Set(['consulting.css','consulting.js','consulting-sans.woff2','consulting-serif.woff2','consulting-hero.webp','consulting-mark.svg']);
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const marketing = DOCUMENTS.has(url.pathname) || (url.pathname.startsWith('/assets/') && ASSETS.has(url.pathname.slice(8)));
    if (!['GET','HEAD'].includes(request.method) || !marketing) return fetch(request);
    const path = url.pathname === '/' ? '/index.html' : url.pathname;
    try {
      // Never forward cookies, authorization, request bodies, or query strings to GitHub.
      const response = await fetch(PAGES + path, {
        method: request.method,
        headers: { 'Accept': request.headers.get('Accept') || '*/*' },
        cf: { cacheTtl: 300, cacheEverything: true }
      });
      if (!response.ok) return fetch(request); // Original website is the fallback.
      const headers = new Headers(response.headers);
      headers.set('X-Content-Type-Options', 'nosniff');
      headers.set('X-Frame-Options', 'DENY');
      headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
      headers.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
      headers.set('Content-Security-Policy', "default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'none'");
      headers.set('Cache-Control', url.pathname.startsWith('/assets/') ? 'public, max-age=300' : 'public, max-age=60');
      headers.set('X-BuildAssist-Site', 'consulting-github-pages-v1');
      headers.delete('Set-Cookie');
      return new Response(response.body, {status:response.status, headers});
    } catch {
      return fetch(request);
    }
  }
};
