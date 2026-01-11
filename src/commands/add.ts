import chalk from 'chalk';
import { requireConfig } from '../lib/config.js';
import { fetchMetadata } from '../lib/metadata.js';
import { confirmMetadata, promptForNotes, promptForTags } from '../lib/prompt.js';
import { generateFilename, generateMarkdown, saveArticle } from '../lib/markdown.js';
import { commitAndPush } from '../lib/git.js';
import type { ArticleFrontmatter } from '../types.js';

export async function addCommand(url: string, options: { tags?: string }): Promise<void> {
  const config = requireConfig();

  console.log(chalk.dim('Fetching article metadata...'));

  const metadata = await fetchMetadata(url);
  const confirmedMetadata = await confirmMetadata(metadata);

  if (!confirmedMetadata) {
    console.log(chalk.yellow('Cancelled.'));
    return;
  }

  const tags = options.tags
    ? options.tags.split(',').map(t => t.trim().toLowerCase())
    : await promptForTags();

  console.log(chalk.dim('\nEnter your notes for this article:'));
  const notes = await promptForNotes();

  if (notes === null) {
    console.log(chalk.yellow('Cancelled.'));
    return;
  }

  const now = new Date();
  const frontmatter: ArticleFrontmatter = {
    ...confirmedMetadata,
    createdAt: now.toISOString(),
    tags,
  };

  const filename = generateFilename(confirmedMetadata.title, now);
  const markdown = generateMarkdown(frontmatter, notes);

  saveArticle(config.repoPath, filename, markdown);
  console.log(chalk.dim(`\nSaved: ${filename}`));

  console.log(chalk.dim('Committing and pushing...'));
  await commitAndPush(config.repoPath, filename, confirmedMetadata.title);

  console.log(chalk.green('\nArticle saved, committed, and pushed!'));
}
