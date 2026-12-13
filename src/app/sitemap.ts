import { MetadataRoute } from 'next';
import { SERVICES } from '@/lib/constants';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.watch-repair.com.ua';
  const lastModified = new Date();

  return [
    { url: baseUrl, lastModified, priority: 1.0 },
    { url: `${baseUrl}/prices`, lastModified, priority: 0.9 },
    ...SERVICES.map((service) => ({
      url: `${baseUrl}/services/${service.id}`,
      lastModified,
      priority: 0.8,
    })),
    { url: `${baseUrl}/portfolio`, lastModified, priority: 0.7 },
    { url: `${baseUrl}/order`, lastModified, priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified, priority: 0.3 },
  ];
}
