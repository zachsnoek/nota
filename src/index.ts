import { Command } from 'commander';
import { configCommand } from './commands/config.js';
import { addCommand } from './commands/add.js';
import { listCommand } from './commands/list.js';
import { viewCommand } from './commands/view.js';

const program = new Command();

program
  .name('nota')
  .description('CLI tool for logging web articles with personal notes')
  .version('1.0.0');

program
  .command('config')
  .description('Configure nota')
  .option('--repo <path>', 'Set the notes repository path')
  .option('--show', 'Show current configuration')
  .action(configCommand);

program
  .command('add <url>')
  .description('Add a new article with notes')
  .option('--tags <tags>', 'Comma-separated tags')
  .action(addCommand);

program
  .command('list')
  .description('List articles by date')
  .option('-a, --all', 'Show all articles')
  .option('-n, --number <count>', 'Number of articles to show')
  .action(listCommand);

program
  .command('view <identifier>')
  .description('View an article (by filename or list index)')
  .action(viewCommand);

program.parse();
