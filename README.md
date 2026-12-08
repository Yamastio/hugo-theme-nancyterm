# NancyTerm

**A navy-toned, interactive terminal theme for Hugo.**

NancyTerm brings command-based navigation to a personal website, technical blog,
or developer portfolio. Built with vanilla JavaScript and CSS, it pairs a
cybersecurity-console aesthetic with static, directly accessible content pages.

**[Live demo](https://term.nancynesia.com/)** · **[Documentation](docs/README.md)** · **[Getting started](docs/getting-started.md)** · **[Configuration](docs/configuration.md)** · **[Terminal guide](docs/terminal.md)**

Try NancyTerm in your browser at **https://term.nancynesia.com/** to explore
terminal navigation, posts, and reading mode before installing the theme.

![NancyTerm homepage with navy console, terminal banner, and quick commands](docs/images/Homepage.png)

<details>
<summary>More screenshots: command help, articles, and reading mode</summary>

### Compact command reference

![Command help with clickable examples and collapsible guides](docs/images/Help.png)

### Article views

![NancyTerm article view](docs/images/Post1.png)

![Additional article view in the terminal interface](docs/images/Post2.png)

### Reading mode

![Article reading mode with syntax highlighting](docs/images/Reading-mode.png)

</details>

## Features

- Navy and cyan console with a customizable banner, prompt, and title.
- Commands for browsing, searching, opening pages, and exploring projects.
- Interactive completion with Tab/Shift+Tab, arrow keys, and clickable options.
- Relative paths, nested sections, quoted titles, and typo suggestions.
- Session command history, compact help, and quick-command buttons.
- Full-text client-side search across published content.
- Reading mode, syntax highlighting, and copy buttons for code blocks.
- Responsive layout, keyboard focus indicators, and reduced-motion support.
- RSS, canonical URLs, Open Graph, and Twitter metadata.
- No JavaScript framework or npm build step. The default font uses Google Fonts
  with local monospace fallbacks.

## Quick preview

Requirements: **Hugo 0.165.0 or newer**. Node.js 22 is used for development checks.

Clone or download this repository into a directory named `hugo-theme-nancyterm`,
then run from its root:

```bash
hugo server --source exampleSite --themesDir ../..
```

Open **http://localhost:1313/**. If your checkout has a different directory name,
pass `--theme YOUR_DIRECTORY_NAME` as well.

Build the demo without starting a server:

```bash
hugo --source exampleSite --themesDir ../.. --panicOnWarning
```

The generated site is written to `exampleSite/public/` and is ignored by Git.

## Install in a Hugo site

Choose one installation method. All methods use the shared site configuration
below. See [the installation guide](docs/getting-started.md) for updates and details.

### Method 1: Hugo Modules

Requires Go 1.22 or newer in addition to Hugo.

```bash
hugo new site my-site
cd my-site
hugo mod init example.org/my-site
```

Add this to `hugo.toml` (do not also set `theme = "nancyterm"`):

```toml
[module]
  [[module.imports]]
    path = "github.com/Yamastio/hugo-theme-nancyterm"
```

Then run `hugo mod get github.com/Yamastio/hugo-theme-nancyterm@main` and
`hugo server`. Commit your site's `go.mod` and `go.sum` when generated.

### Method 2: Git submodule

```bash
hugo new site my-site
cd my-site
git init
git submodule add https://github.com/Yamastio/hugo-theme-nancyterm.git themes/nancyterm
```

Set `theme = "nancyterm"` in your site's `hugo.toml`.

### Method 3: Download ZIP

Download the repository using GitHub's **Code → Download ZIP**, extract it into
`themes/nancyterm/`, and set `theme = "nancyterm"`. Ensure `theme.toml` is directly
inside that directory, rather than inside an extra nested folder.

### Shared configuration

Copy this repository into your site's `themes/nancyterm/` directory. Alternatively,
add your published repository as a Git submodule at that path.

Set these values in your site's configuration:

```toml
baseURL = "https://example.com/"
title = "NancyTerm"
theme = "nancyterm" # Submodule/ZIP only; omit for Hugo Modules

[params]
  description = "My projects, notes, and technical writing"
  subtitle = "Developer | Writer | Maker"
  terminalTitle = "terminal@nancyterm"
  prompt = "visitor@nancyterm:~$"
  showStats = true
  asciiArt = "" # Empty uses the built-in terminal emblem

[markup.highlight]
  noClasses = false

[outputs]
  home = ["HTML", "RSS", "JSON"]
```

See [`exampleSite/config.toml`](exampleSite/config.toml) for menu and social
settings. The example uses `theme = "hugo-theme-nancyterm"` for repository previews;
use `theme = "nancyterm"` when installed in `themes/nancyterm/`.

## Content

```text
content/
├── about.md
├── contact.md
├── posts/
│   └── first-post.md
└── projects/
    └── first-project.md
```

Create content with the bundled archetypes:

```bash
hugo new content posts/first-post.md
hugo new content projects/first-project.md
```

Set `draft: false` when ready to publish. The example site includes fictional
profile/contact information; replace it before publishing your own website.

## Terminal reference

| Command | Purpose |
| --- | --- |
| `help` | Compact command reference and clickable examples |
| `ls [path]` | List a directory |
| `cd <path or title>` | Open a directory or page |
| `cat <path or title>` | Open a content page |
| `find <query>` / `grep <query>` | Search published content |
| `home` / `back` | Home or previous browser page |
| `about` / `contact` | Profile pages |
| `clear` / `history` | Clear output or view session history |
| `pwd` / `whoami` / `date` | Location, visitor identity, or local time |
| `echo <text>` | Print text locally |

Use `./` for the current location, `../` for its parent, and `~/` for the site
root. For example: `cd ~/posts` or `cat "About Me"`.

**Keyboard:** Tab/Shift+Tab cycles completion; Enter accepts a highlighted choice,
then Enter again executes it. Arrow keys browse history or open suggestions.
Ctrl/Cmd+K focuses the input; Escape clears it.

Commands navigate generated HTML pages. This is a simulated website terminal,
not a system shell; `echo` does not send messages.

## Customization

- **Identity:** edit `params` in your site configuration.
- **Colors:** override CSS variables in `static/css/main.css` in your site.
- **Console appearance:** `static/css/console.css`.
- **Banner:** `params.asciiArt` accepts multiline text.
- **Reading:** use the Read mode button on content pages.

Search currently embeds published content in each page. For very large blogs,
consider adapting it to load a separate index on demand.

## Development

```bash
node --test tests/shell.test.cjs
hugo --source exampleSite --themesDir ../.. --panicOnWarning
```

GitHub Actions runs JavaScript syntax checks, shell regression tests, and a Hugo
build for pushes and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md).

```text
archetypes/       Content templates
exampleSite/      Runnable demo and sample configuration
layouts/         Hugo templates, partials, and JSON index
static/          CSS and vanilla JavaScript
tests/           Dependency-free shell regression tests
.github/         Continuous integration workflow
```

## License

[MIT](LICENSE) · Copyright © 2026 NancyTerm Contributors.
