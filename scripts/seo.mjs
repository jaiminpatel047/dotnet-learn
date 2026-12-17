import fs from 'node:fs';
import path from 'node:path';

const root = 'dist/dotnet-learn/browser';
const config = fs.readFileSync('src/app/core/site.ts', 'utf8');
const siteUrl = config.match(/siteUrl = '([^']*)'/)?.[1].replace(/\/$/, '') ?? '';

const pages = fs
  .readdirSync(root, { recursive: true })
  .map((file) => file.split(path.sep).join('/'))
  .filter((file) => file === 'index.html' || file.endsWith('/index.html'))
  .map((file) => '/' + file.replace(/\/?index\.html$/, ''))
  .sort();

const robots = ['User-agent: *', 'Allow: /'];

if (siteUrl) {
  const urls = pages.map((page) => `  <url><loc>${siteUrl}${page}</loc></url>`).join('\n');

  fs.writeFileSync(
    path.join(root, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  robots.push('', `Sitemap: ${siteUrl}/sitemap.xml`);
  console.log(`SEO: sitemap.xml with ${pages.length} pages`);
} else {
  console.warn('SEO: set siteUrl in src/app/core/site.ts to get sitemap.xml and canonical links.');
}

fs.writeFileSync(path.join(root, 'robots.txt'), robots.join('\n') + '\n');
