import { SITE_CONFIG } from '@/config/site';

export default function robots() {
  const aiCrawlers = [
    'Googlebot',
    'Bingbot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'PerplexityBot',
    'Google-Extended',
    'ClaudeBot',
    'Applebot-Extended',
  ];

  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/'],
      },
      ...aiCrawlers.map((bot) => ({
        userAgent: bot,
        allow: '/',
      })),
    ],
    sitemap: `${SITE_CONFIG.domain}/sitemap.xml`,
  };
}
