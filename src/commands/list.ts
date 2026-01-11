import chalk from 'chalk';
import { requireConfig } from '../lib/config.js';
import { loadArticles } from '../lib/markdown.js';

export function listCommand(options: { all?: boolean; number?: string }): void {
  const config = requireConfig();
  const articles = loadArticles(config.repoPath);

  if (articles.length === 0) {
    console.log(chalk.yellow('No articles found.'));
    console.log(`Add one with: nota add <url>`);
    return;
  }

  let limit = options.all ? articles.length : 10;
  if (options.number) {
    limit = parseInt(options.number, 10);
  }

  const toShow = articles.slice(0, limit);

  console.log(chalk.bold(`Articles (${toShow.length} of ${articles.length}):\n`));

  for (let i = 0; i < toShow.length; i++) {
    const article = toShow[i];
    const date = new Date(article.frontmatter.createdAt);
    const dateStr = date.toISOString().split('T')[0];
    const index = chalk.dim(`[${i + 1}]`);
    const title = article.frontmatter.title;

    console.log(`${index} ${chalk.cyan(dateStr)}  ${title}`);
  }

  if (!options.all && articles.length > limit) {
    console.log(chalk.dim(`\n... and ${articles.length - limit} more. Use --all to see all.`));
  }
}
