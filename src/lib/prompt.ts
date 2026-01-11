import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import prompts from 'prompts';
import type { ArticleMetadata } from '../types.js';

export async function promptForNotes(): Promise<string | null> {
  const editor = process.env.EDITOR || 'vim';
  const tempFile = path.join(os.tmpdir(), `nota-${Date.now()}.md`);

  // Create empty temp file
  fs.writeFileSync(tempFile, '');

  console.log(`Opening ${editor}...`);

  // Spawn editor and wait for it to close
  const result = spawnSync(editor, [tempFile], {
    stdio: 'inherit',
  });

  if (result.status !== 0) {
    fs.unlinkSync(tempFile);
    return null;
  }

  // Read the contents
  const content = fs.readFileSync(tempFile, 'utf-8').trim();

  // Clean up
  fs.unlinkSync(tempFile);

  if (!content) {
    return null;
  }

  return content;
}

export async function confirmMetadata(metadata: ArticleMetadata): Promise<ArticleMetadata | null> {
  console.log('\nFetched metadata:');
  console.log(`  Title: ${metadata.title}`);
  console.log(`  Author: ${metadata.author || '(not found)'}`);
  console.log();

  const response = await prompts([
    {
      type: 'confirm',
      name: 'useDefaults',
      message: 'Use this metadata?',
      initial: true,
    },
  ]);

  if (response.useDefaults === undefined) {
    return null;
  }

  if (response.useDefaults) {
    return metadata;
  }

  const edited = await prompts([
    {
      type: 'text',
      name: 'title',
      message: 'Title:',
      initial: metadata.title,
    },
    {
      type: 'text',
      name: 'author',
      message: 'Author:',
      initial: metadata.author || '',
    },
  ]);

  if (edited.title === undefined) {
    return null;
  }

  return {
    title: edited.title,
    url: metadata.url,
    author: edited.author || null,
  };
}

export async function promptForTags(): Promise<string[]> {
  const response = await prompts({
    type: 'text',
    name: 'tags',
    message: 'Tags (comma-separated, or leave empty):',
  });

  if (!response.tags) {
    return [];
  }

  return response.tags
    .split(',')
    .map((t: string) => t.trim().toLowerCase())
    .filter((t: string) => t.length > 0);
}
