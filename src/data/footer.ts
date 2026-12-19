// Single source for the footer on dirthaven.net and every app.
// The site renders it in src/components/Footer.astro; apps get it from /dh.js (src/pages/dh.js.ts).
export const SITE_ORIGIN = 'https://www.dirthaven.net';

export interface FooterLink {
  label: string; // shown as [label]
  href: string; // site-relative ("/about") or absolute
  external?: boolean; // opens in a new tab
}

export const FOOTER_LINKS: FooterLink[] = [
  { label: 'home', href: '/' },
  { label: 'about', href: '/about' },
  { label: 'contact', href: 'mailto:devin@dirthaven.net' },
  { label: 'github', href: 'https://github.com/devin-hart', external: true },
];

export const FOOTER_CREDIT = 'dirthaven.net ©';

/** Absolute URL for use off-site (apps). */
export function absoluteHref(href: string): string {
  return href.startsWith('/') ? SITE_ORIGIN + href : href;
}
