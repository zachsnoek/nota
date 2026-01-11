import chalk from 'chalk';
import { requireConfig } from '../lib/config.js';
import { loadArticle, loadArticles } from '../lib/markdown.js';

export function viewCommand(identifier: string): void {
  const config = requireConfig();

  let article = loadArticle(config.repoPath, identifier);

  if (!article) {
    const index = parseInt(identifier, 10);
    if (!isNaN(index) && index > 0) {
      const articles = loadArticles(config.repoPath);
      if (index <= articles.length) {
        article = articles[index - 1];
      }
    }
  }

  if (!article) {
    console.error(chalk.red(`Article not found: ${identifier}`));
    console.log('Use "nota list" to see available articles.');
    process.exit(1);
  }

  const { frontmatter, content } = article;

  console.log(chalk.bold.cyan(frontmatter.title));
  console.log(chalk.dim('─'.repeat(Math.min(frontmatter.title.length, 60))));
  console.log();
  console.log(chalk.dim('URL:     ') + frontmatter.url);
  if (frontmatter.author) {
    console.log(chalk.dim('Author:  ') + frontmatter.author);
  }
  console.log(chalk.dim('Date:    ') + new Date(frontmatter.createdAt).toLocaleDateString());
  if (frontmatter.tags && frontmatter.tags.length > 0) {
    console.log(chalk.dim('Tags:    ') + frontmatter.tags.join(', '));
  }
  console.log();
  console.log(chalk.bold('Notes:'));
  console.log(content.trim());
}
