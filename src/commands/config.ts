import path from 'node:path';
import chalk from 'chalk';
import { loadConfig, saveConfig, validateRepoPath, getConfigPath } from '../lib/config.js';

export function configCommand(options: { repo?: string; show?: boolean }): void {
  if (options.show) {
    showConfig();
    return;
  }

  if (options.repo) {
    setRepo(options.repo);
    return;
  }

  console.log('Usage:');
  console.log('  nota config --repo <path>   Set the notes repository path');
  console.log('  nota config --show          Show current configuration');
}

function showConfig(): void {
  const config = loadConfig();

  if (!config) {
    console.log(chalk.yellow('Nota is not configured.'));
    console.log(`Config file: ${getConfigPath()}`);
    console.log('\nRun: nota config --repo <path>');
    return;
  }

  console.log(chalk.bold('Nota Configuration'));
  console.log(`Config file: ${getConfigPath()}`);
  console.log(`Repository:  ${config.repoPath}`);
}

function setRepo(repoPath: string): void {
  const absolutePath = path.resolve(repoPath);
  const validation = validateRepoPath(absolutePath);

  if (!validation.valid) {
    console.error(chalk.red(`Error: ${validation.error}`));
    process.exit(1);
  }

  saveConfig({ repoPath: absolutePath });
  console.log(chalk.green('Configuration saved!'));
  console.log(`Repository: ${absolutePath}`);
}
