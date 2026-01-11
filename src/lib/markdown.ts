import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import slugifyModule from 'slugify';
import type { ArticleFrontmatter, Article } from '../types.js';

// Handle ESM/CJS interop
const slugify = (slugifyModule as unknown as { default: (str: string, opts?: object) => string }).default;

export function generateFilename(title: string, date: Date): string {
  const dateStr = date.toISOString().split('T')[0];
  const slug = slugify(title, {
    lower: true,
    strict: true,
    trim: true,
  }).slice(0, 50);

  return `${dateStr}-${slug}.md`;
}

export function generateMarkdown(frontmatter: ArticleFrontmatter, notes: string): string {
  const fm = matter.stringify(notes.trim() + '\n', frontmatter);
  return fm;
}

export function saveArticle(repoPath: string, filename: string, content: string): string {
  const filePath = path.join(repoPath, filename);
  fs.writeFileSync(filePath, content);
  return filePath;
}

// Matches files like: 2024-01-15-article-title.md
const ARTICLE_FILENAME_PATTERN = /^\d{4}-\d{2}-\d{2}-.+\.md$/;

export function loadArticles(repoPath: string): Article[] {
  const files = fs.readdirSync(repoPath).filter(f => ARTICLE_FILENAME_PATTERN.test(f));
  const articles: Article[] = [];

  for (const file of files) {
    const filePath = path.join(repoPath, file);
    const content = fs.readFileSync(filePath, 'utf-8');
    const parsed = matter(content);

    articles.push({
      frontmatter: parsed.data as ArticleFrontmatter,
      content: parsed.content,
      filename: file,
    });
  }

  return articles.sort((a, b) => {
    const dateA = new Date(a.frontmatter.createdAt);
    const dateB = new Date(b.frontmatter.createdAt);
    return dateB.getTime() - dateA.getTime();
  });
}

export function loadArticle(repoPath: string, identifier: string): Article | null {
  const files = fs.readdirSync(repoPath).filter(f => f.endsWith('.md'));

  const matchingFile = files.find(f => {
    const nameWithoutExt = f.replace('.md', '');
    return nameWithoutExt === identifier || f === identifier || f === `${identifier}.md`;
  });

  if (!matchingFile) {
    return null;
  }

  const filePath = path.join(repoPath, matchingFile);
  const content = fs.readFileSync(filePath, 'utf-8');
  const parsed = matter(content);

  return {
    frontmatter: parsed.data as ArticleFrontmatter,
    content: parsed.content,
    filename: matchingFile,
  };
}
