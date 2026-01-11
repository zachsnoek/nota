import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import type { NotaConfig } from '../types.js';

const CONFIG_DIR = path.join(os.homedir(), '.config', 'nota');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');

export function getConfigPath(): string {
  return CONFIG_FILE;
}

export function loadConfig(): NotaConfig | null {
  try {
    if (!fs.existsSync(CONFIG_FILE)) {
      return null;
    }
    const content = fs.readFileSync(CONFIG_FILE, 'utf-8');
    return JSON.parse(content) as NotaConfig;
  } catch {
    return null;
  }
}

export function saveConfig(config: NotaConfig): void {
  if (!fs.existsSync(CONFIG_DIR)) {
    fs.mkdirSync(CONFIG_DIR, { recursive: true });
  }
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(config, null, 2));
}

export function validateRepoPath(repoPath: string): { valid: boolean; error?: string } {
  if (!fs.existsSync(repoPath)) {
    return { valid: false, error: `Path does not exist: ${repoPath}` };
  }

  const stats = fs.statSync(repoPath);
  if (!stats.isDirectory()) {
    return { valid: false, error: `Path is not a directory: ${repoPath}` };
  }

  const gitDir = path.join(repoPath, '.git');
  if (!fs.existsSync(gitDir)) {
    return { valid: false, error: `Path is not a git repository: ${repoPath}` };
  }

  return { valid: true };
}

export function requireConfig(): NotaConfig {
  const config = loadConfig();
  if (!config) {
    console.error('Nota is not configured. Run: nota config --repo <path>');
    process.exit(1);
  }
  return config;
}
