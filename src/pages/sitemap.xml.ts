import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

// Sitemap for search engines, linked from public/robots.txt. Lists the static pages, every published
// post (with its last-changed date) and every tag page. URLs end in / to match the canonical URLs.
// The apps (drums., xerox.) are other hosts and list themselves in their own robots.txt.
export async function GET({ site }: APIContext) {
  const base = site ?? new URL('https://www.dirthaven.net');
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  const tags = [...new Set(posts.flatMap((p) => p.data.tags))].sort();
  const day = (d: Date) => d.toISOString().slice(0, 10);
  const newest = posts.reduce((m, p) => Math.max(m, (p.data.updatedDate ?? p.data.pubDate).valueOf()), 0);

  const urls: { loc: string; lastmod?: string }[] = [
    { loc: '/', lastmod: newest ? day(new Date(newest)) : undefined },
    { loc: '/about/' },
    ...posts.map((p) => ({ loc: `/blog/${p.id}/`, lastmod: day(p.data.updatedDate ?? p.data.pubDate) })),
    ...tags.map((t) => ({ loc: `/tags/${t}/` })),
  ];

  const body = urls
    .map((u) => `  <url><loc>${new URL(u.loc, base)}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
