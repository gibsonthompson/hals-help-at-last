import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// Every AI search, answer and training crawler is explicitly welcomed.
// Named rules matter: some bots only crawl when they see their own user-agent allowed.
const aiBots = [
  // OpenAI (ChatGPT search, browsing, training)
  'OAI-SearchBot', 'ChatGPT-User', 'GPTBot',
  // Anthropic (Claude)
  'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
  // Perplexity
  'PerplexityBot', 'Perplexity-User',
  // Google (Search, AI Overviews, Gemini)
  'Googlebot', 'Google-Extended', 'GoogleOther',
  // Microsoft (Bing powers much of ChatGPT search and Copilot)
  'Bingbot', 'BingPreview',
  // Apple, Amazon, Meta, DuckDuckGo, Mistral, others
  'Applebot', 'Applebot-Extended', 'Amazonbot', 'meta-externalagent', 'meta-externalfetcher', 'FacebookBot',
  'DuckDuckBot', 'DuckAssistBot', 'MistralAI-User', 'cohere-ai', 'YouBot', 'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [...aiBots.map((userAgent) => ({ userAgent, allow: '/', disallow: ['/admin', '/api/'] })), { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
