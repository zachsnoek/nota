import { simpleGit } from 'simple-git';

export async function commitAndPush(repoPath: string, filename: string, title: string): Promise<void> {
  const git = simpleGit(repoPath);

  await git.add(filename);
  await git.commit(`Add: ${title}`);
  await git.push();
}
