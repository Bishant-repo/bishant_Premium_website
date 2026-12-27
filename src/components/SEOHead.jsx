import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export default function SEOHead({
  title,
  description,
  path = '/',
  type = 'website',
  image = `${siteConfig.domain}/assets/branding/og-image.jpg`,
  structuredData = null,
}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${siteConfig.name}`
      : `${siteConfig.name} — Technology, Infrastructure & Innovation`;
    const metaDesc =
      description ||
      'Personal portfolio of Bishant Prasad Bidari — technology professional, cloud & IT infrastructure practitioner, researcher, and founder based in Kathmandu, Nepal.';
    const canonicalUrl = `${siteConfig.domain}${path === '/' ? '/' : path}`;

    document.title = fullTitle;

    const setMeta = (attr, key, value) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('name', 'description', metaDesc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', metaDesc);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:image', image);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', metaDesc);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    const existingScript = document.getElementById('route-structured-data');
    if (existingScript) existingScript.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.id = 'route-structured-data';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const cleanupScript = document.getElementById('route-structured-data');
      if (cleanupScript) cleanupScript.remove();
    };
  }, [title, description, path, type, image, structuredData]);

  return null;
}
