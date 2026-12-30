import { useEffect } from 'react';
import { SITE_CONFIG } from '../../data/site';

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/**
 * Synchronizes route-specific title, meta description, canonical URL, Open Graph,
 * and optional JSON-LD structured data without leaving duplicate head tags.
 */
const DEFAULT_OG_IMAGE = `${SITE_CONFIG.domain}/og-image.png`;

export function PageMeta({
  title,
  description,
  path = '/',
  noindex = false,
  robots = null,
  image = null,
  ogType = 'website',
  schema = null,
}) {
  useEffect(() => {
    const cleanPath = path === '/' ? '/' : `/${path.replace(/^\/+|\/+$/g, '')}`;
    const canonicalUrl = `${SITE_CONFIG.domain}${cleanPath === '/' ? '/' : cleanPath}`;
    const fullTitle = title.includes(SITE_CONFIG.name)
      ? title
      : `${title} | ${SITE_CONFIG.name}`;
    const resolvedRobots = robots || (noindex ? 'noindex, follow' : 'index, follow');
    const resolvedImage = image
      ? image.startsWith('http')
        ? image
        : `${SITE_CONFIG.domain}${image.startsWith('/') ? image : `/${image}`}`
      : DEFAULT_OG_IMAGE;

    document.title = fullTitle;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', resolvedRobots);
    upsertLink('canonical', canonicalUrl);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', resolvedImage);
    upsertMeta('property', 'twitter:title', fullTitle);
    upsertMeta('property', 'twitter:description', description);
    upsertMeta('property', 'twitter:image', resolvedImage);

    const scriptId = 'sl-route-jsonld';
    const existing = document.getElementById(scriptId);
    if (schema) {
      const scriptEl = existing || document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      scriptEl.textContent = JSON.stringify(schema);
      if (!existing) {
        document.head.appendChild(scriptEl);
      }
    } else if (existing) {
      existing.remove();
    }
  }, [title, description, path, noindex, robots, image, ogType, schema]);

  return null;
}
