import type { MetadataRoute } from 'next';
import { templates } from '@/data/templates';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/templates`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    ...templates.map((t) => ({
      url: `${SITE_URL}/templates/${t.slug}`,
      lastModified,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];
}
