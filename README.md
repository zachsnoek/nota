# nota

A CLI tool for logging web articles you've read with personal notes. Articles are saved as markdown files with YAML frontmatter and automatically committed and pushed to a Git repository.

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/nota.git
cd nota

# Install dependencies
npm install

# Build
npm run build

# Install globally
npm install -g .
```

To uninstall:

```bash
npm uninstall -g nota
```

## Setup

### 1. Create a notes repository

Create a new directory for your notes and initialize it as a Git repository:

```bash
mkdir ~/notes
cd ~/notes
git init
```

### 2. Configure a remote (for syncing across machines)

Create a new repository on GitHub (or your preferred Git host), then add it as a remote:

```bash
git remote add origin git@github.com:yourusername/your-notes-repo.git
```

Create an initial commit and push to set up tracking:

```bash
echo "# My Notes" > README.md
git add README.md
git commit -m "Initial commit"
git push -u origin main
```

### 3. Configure nota

Point nota to your notes repository:

```bash
nota config --repo ~/notes
```

Verify your configuration:

```bash
nota config --show
```

## Usage

### Add an article

```bash
nota add https://example.com/article
```

This will:
1. Fetch the article's metadata (title, author) from the URL
2. Prompt you to confirm or edit the metadata
3. Ask for optional tags
4. Open your `$EDITOR` (defaults to vim) for writing notes
5. Save the article as a markdown file
6. Commit and push to your repository

You can also pass tags directly:

```bash
nota add https://example.com/article --tags "tech,ai"
```

### List articles

View your recent articles (most recent first):

```bash
nota list
```

Options:
- `nota list --all` - Show all articles
- `nota list -n 20` - Show 20 articles

### View an article

View by list index:

```bash
nota view 1
```

Or by filename (without .md extension):

```bash
nota view 2024-01-15-some-article-title
```

### Configuration

```bash
# Set the notes repository path
nota config --repo /path/to/your/notes

# Show current configuration
nota config --show
```

## File Format

Articles are saved as markdown files with YAML frontmatter:

```markdown
---
title: "Article Title"
url: "https://example.com/article"
author: "Author Name"
createdAt: "2024-01-15T10:30:00.000Z"
tags:
  - tech
  - programming
---

Your notes go here...
```

Files are named using the format: `YYYY-MM-DD-article-title-slug.md`

## Configuration

nota stores its configuration at `~/.config/nota/config.json`.

## Environment Variables

- `EDITOR` - The text editor to use for writing notes (defaults to `vim`)

## Syncing Across Machines

Since nota uses Git, you can use it across multiple machines:

1. Set up nota on each machine following the installation steps
2. Clone your notes repository on each machine
3. Configure nota to point to the cloned repository

nota automatically pushes after each commit, so your notes stay in sync. If you need to pull changes from another machine, navigate to your notes repository and run `git pull`.
