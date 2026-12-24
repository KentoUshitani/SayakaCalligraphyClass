// ビルドの最後に dist/ のHTMLを整える。public/ の元ファイルは変えない。
//  1. ページのリンクと canonical を、転送なしで開くURLにそろえる（lesson.html → /lesson）
//  2. タブのアイコン（落款）を全ページに入れる
//  3. style.css と phrase.js に内容ごとの番号を付け、更新がすぐ届くようにする
//  4. 外部リンクに noreferrer を足す
//  5. セキュリティ用のヘッダーを _headers に書く（Cloudflare Pages が配る）
//  6. sitemap.xml と robots.txt を作る（noindex のページは載せない）
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const toUrl = (pathname) => pathname.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');

const ICONS = [
  '<link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48">',
  '<link rel="icon" type="image/png" href="/icon-rakkan-192.png" sizes="192x192">',
  '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
].join('\n');

export default function pageUrls(site) {
  const absolute = new RegExp(`${site.replace(/[.]/g, '\\.')}(/[\\w/-]*\\.html)`, 'g');

  return {
    name: 'page-urls',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const root = fileURLToPath(dir);
        const files = (await readdir(root, { recursive: true })).filter((f) => f.endsWith('.html')).sort();
        const listed = [];
        const versions = {};
        for (const asset of ['assets/css/style.css', 'assets/js/phrase.js']) {
          versions[asset] = createHash('sha256').update(await readFile(root + asset)).digest('hex').slice(0, 8);
        }

        for (const file of files) {
          const source = await readFile(root + file, 'utf8');
          const html = source
            .replace(/(<a\b[^>]*?\shref=")([^"]+)(")/g, (all, before, href, after) => {
              if (/^([a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) return all;
              const url = new URL(href, `${site}/${file}`);
              if (!url.pathname.endsWith('.html')) return all;
              return before + toUrl(url.pathname) + url.search + url.hash + after;
            })
            .replace(absolute, (_, pathname) => site + toUrl(pathname))
            .replace(/<link\b[^>]*\brel="(?:shortcut )?(?:icon|apple-touch-icon)"[^>]*>\s*/g, '')
            .replace(/(assets\/(?:css\/style\.css|js\/phrase\.js))(?=")/g, (asset) => `${asset}?v=${versions[asset]}`)
            .replace(/\srel="noopener"/g, ' rel="noopener noreferrer"')
            .replace('</head>', `${ICONS}\n</head>`);

          if (html !== source) await writeFile(root + file, html);
          if (file !== '404.html' && !/<meta[^>]+noindex/i.test(html)) listed.push(site + toUrl(`/${file}`));
        }

        const hashes = new Set();
        for (const file of files) {
          const html = await readFile(root + file, 'utf8');
          for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
            if (/\ssrc\s*=/.test(m[1]) || !m[2]) continue;
            hashes.add(`'sha256-${createHash('sha256').update(m[2]).digest('base64')}'`);
          }
        }
        const csp = [
          "default-src 'self'",
          "base-uri 'self'",
          "object-src 'none'",
          "frame-ancestors 'none'",
          "form-action 'self'",
          `script-src 'self' ${[...hashes].sort().join(' ')} https://www.googletagmanager.com`,
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "font-src 'self' https://fonts.gstatic.com",
          "img-src 'self' data:",
          "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com",
          'upgrade-insecure-requests',
        ].join('; ');
        const headerLines = [
          '/*',
          `  Content-Security-Policy: ${csp}`,
          '  X-Content-Type-Options: nosniff',
          '  X-Frame-Options: DENY',
          '  Referrer-Policy: strict-origin-when-cross-origin',
          '  Permissions-Policy: accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), microphone=(), payment=(), usb=()',
          '  Cross-Origin-Opener-Policy: same-origin',
          '  Strict-Transport-Security: max-age=31536000; includeSubDomains',
          '',
        ];
        const tooLong = headerLines.find((line) => line.length > 2000);
        if (tooLong) throw new Error(`_headers line exceeds Cloudflare Pages 2000 character limit (${tooLong.length})`);
        await writeFile(`${root}_headers`, headerLines.join('\n'));

        const urls = listed.map((u) => `  <url><loc>${u}</loc></url>`).join('\n');
        await writeFile(
          `${root}sitemap.xml`,
          `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
        );
        await writeFile(`${root}robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);
        logger.info(`${files.length} pages, ${listed.length} in sitemap`);
      },
    },
  };
}
