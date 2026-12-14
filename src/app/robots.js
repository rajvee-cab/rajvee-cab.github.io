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
      },
      ...aiCrawlers.map((bot) => ({
        userAgent: bot,
        allow: '/',
      })),
    ],
    sitemap: 'https://rajvee-cab.github.io/sitemap.xml',
  };
}
