# Configuration

## Identity

```toml
[params]
  description = "Technical notes and projects"
  subtitle = "Developer | Writer | Maker"
  terminalTitle = "terminal@nancyterm"
  prompt = "visitor@nancyterm:~$"
  showStats = true
  asciiArt = ""
  # favicon = "images/favicon.png"
```

The website `title` is used in the homepage banner. An empty `asciiArt` uses the
built-in terminal emblem. Provide multiline text to override it:

```toml
[params]
  asciiArt = '''
  +----------------+
  |  >_ NANCYTERM   |
  +----------------+
  '''
```

Merge this into your existing `[params]` table rather than declaring that table
twice. ASCII is rendered as text, not HTML. The prompt's path portion is updated
in the browser to reflect the current page.

## Menu

```toml
[[menu.main]]
  name = "Posts"
  url = "/posts/"
  weight = 1

[[menu.main]]
  name = "Projects"
  url = "/projects/"
  weight = 2
```

The theme adds a home link. Create the corresponding content sections for each
menu entry. The quick-command buttons target the conventional `posts`, `projects`,
and `about` content locations.

## Syntax highlighting and outputs

```toml
[markup.highlight]
  noClasses = false

[outputs]
  home = ["HTML", "RSS", "JSON"]
```

The JSON output exposes an index of published pages. Interactive search currently
uses the content index embedded in HTML, so disabling JSON does not remove that
embedded index.

## Colors and layout

Override theme files in your own site using the same relative path. Copy the
original file before editing so that the rest of its styles remain available.

| File | Purpose |
| --- | --- |
| `static/css/main.css` | Base colors, typography, and layout |
| `static/css/hero.css` | Banner and identity |
| `static/css/console.css` | Console polish, help, reading mode, and mobile |
| `static/css/syntax.css` | Code highlighting |

For example, change `--bg-primary`, `--bg-secondary`, `--accent-primary`, and
`--accent-secondary` in your site's copy of `main.css`.

## Metadata

Set the site description and optional per-page `description` in front matter.
Canonical and Open Graph URLs derive from `baseURL` and page permalinks.
`params.social.twitter` supplies the Twitter account metadata. Social link
settings alone do not add a visible social toolbar; the bundled social partial
can be included in a template override if desired.
