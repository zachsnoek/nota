export interface NotaConfig {
  repoPath: string;
}

export interface ArticleMetadata {
  title: string;
  url: string;
  author: string | null;
}

export interface ArticleFrontmatter extends ArticleMetadata {
  createdAt: string;
  tags: string[];
}

export interface Article {
  frontmatter: ArticleFrontmatter;
  content: string;
  filename: string;
}
