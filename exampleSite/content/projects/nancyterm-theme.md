---
title: "NancyTerm Hugo Theme"
date: 2026-12-07
draft: false
tags: ["hugo", "theme", "open-source"]
---

# NancyTerm Hugo Theme

A modern, interactive terminal-style theme for Hugo that brings the terminal experience to your personal website.

## Features

✨ **Interactive Terminal Navigation**
- Command-based navigation (ls, cd, cat, find)
- Command history with ↑/↓ arrows
- Tab autocomplete
- Real-time command execution

🎨 **Modern Design**
- VS Code-inspired color scheme
- Smooth animations and transitions
- Responsive mobile layout
- Beautiful syntax highlighting

⚡ **Performance**
- Pure vanilla JavaScript (no frameworks)
- Minimal CSS
- Fast page loads
- SEO-friendly

## Tech Stack

- **Hugo**: Static site generator
- **Vanilla JavaScript**: No dependencies
- **CSS3**: Modern layouts with Grid and Flexbox
- **JetBrains Mono**: Beautiful monospace font

## Installation

```bash
# In your Hugo site directory
cd themes
git clone https://github.com/yourusername/hugo-theme-nancyterm.git nancyterm

# Update your config.toml
theme = "nancyterm"
```

## Usage

Navigate using terminal commands:

```bash
help          # Show available commands
ls posts      # List all posts
cat "title"   # Read a post
find keyword  # Search content
clear         # Clear terminal
```

## Customization

Edit `config.toml` to customize:

```toml
[params]
  terminalTitle = "your@terminal"
  prompt = "visitor@site:~$"
  asciiArt = "your custom ASCII art"
```

## GitHub

[View on GitHub →](https://github.com/yourusername/hugo-theme-nancyterm)

## License

MIT License - feel free to use and modify!
