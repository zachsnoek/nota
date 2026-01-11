import ogs from 'open-graph-scraper';
import type { ArticleMetadata } from '../types.js';

export async function fetchMetadata(url: string): Promise<ArticleMetadata> {
  try {
    const { result } = await ogs({ url });

    return {
      title: result.ogTitle || result.twitterTitle || extractTitleFromUrl(url),
      url: url,
      author: result.author || result.ogArticleAuthor?.[0] || null,
    };
  } catch (error) {
    return {
      title: extractTitleFromUrl(url),
      url: url,
      author: null,
    };
  }
}

function extractTitleFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/').filter(Boolean);
    if (pathParts.length > 0) {
      const lastPart = pathParts[pathParts.length - 1];
      return lastPart
        .replace(/[-_]/g, ' ')
        .replace(/\.[^.]+$/, '')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    }
    return urlObj.hostname;
  } catch {
    return 'Untitled Article';
  }
}
