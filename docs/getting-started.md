# Getting started

## Requirements

- Hugo 0.165.0 or newer.
- Git for cloning or installing as a submodule.
- Node.js 22 for development tests only; it is not required to build the site.

## Preview the theme

Try the **[live demo](https://term.nancynesia.com/)** without installing anything.
To run a local preview:

```bash
git clone https://github.com/Yamastio/hugo-theme-nancyterm.git
cd hugo-theme-nancyterm
hugo server --source exampleSite --themesDir ../..
```

Visit http://localhost:1313/. The preview uses the content and configuration in
`exampleSite/`. If you rename the repository directory, supply
`--theme YOUR_DIRECTORY_NAME` when running the preview.

## Install into your own site

### Option A: Hugo Modules

Install Go 1.22+ and Hugo, then:

```bash
hugo new site my-site
cd my-site
hugo mod init example.org/my-site
```

Add to the site's `hugo.toml`:

```toml
[module]
  [[module.imports]]
    path = "github.com/Yamastio/hugo-theme-nancyterm"
```

Do not set a local `theme` name with this method. Add the shared params, markup,
and output settings from the [README](../README.md#shared-configuration), then run:

```bash
hugo mod get github.com/Yamastio/hugo-theme-nancyterm@main
hugo server
```

`example.org/my-site` is a sample identity for your site's module; replace it with
your own repository path if desired. Commit generated `go.mod` and `go.sum`.
Updates use the same `hugo mod get ...@main` command. Once release tags exist,
replace `main` with a published version to select that release.

### Option B: Git submodule

```bash
hugo new site my-site
cd my-site
git init
git submodule add https://github.com/Yamastio/hugo-theme-nancyterm.git themes/nancyterm
```

Copy the settings from `themes/nancyterm/exampleSite/config.toml` into your site's
`hugo.toml`. Keep one main configuration file and set:

```toml
baseURL = "https://your-domain.example/"
title = "Your website"
theme = "nancyterm"
```

Customize the identity and menu using the [configuration guide](configuration.md).

When cloning a site that already uses a submodule, use `git clone --recurse-submodules`
or run `git submodule update --init --recursive` after cloning.
Update the theme with `git submodule update --remote themes/nancyterm`, then
review and commit the changed submodule reference in your site repository.

### Option C: Download ZIP

Use **Code → Download ZIP** on the GitHub theme repository. Extract the theme to
`themes/nancyterm/` and follow the same configuration as the submodule method.
ZIP installations are updated by replacing the theme directory. Keep your
customizations in your site's templates and static files rather than editing
the installed theme directly.

### Repository layout

The root `go.mod` identifies the theme for Hugo Modules. Root `config.toml` carries
theme defaults and the Hugo version requirement. `exampleSite/config.toml` is
the runnable demo configuration; your own site uses its own `hugo.toml`.
Published content, menu entries, and branding belong to the consuming site.
Set `[outputs]` and `[markup.highlight]` explicitly as shown in the README;
the installation tests verify those site settings for both loading methods.

## Add content

```bash
hugo new content posts/hello-world.md
hugo new content projects/my-project.md
```

Example front matter:

```yaml
---
title: "Hello World"
date: 2026-01-01
draft: false
tags: [hugo, development]
description: "A short description for this article."
---
```

Add `content/about.md` and `content/contact.md` for the profile commands.
You can copy the demo pages as a starting point and replace the sample identity,
contact details, and links. Nested sections can include an `_index.md` file to
provide a title and section content.

Preview drafts with `hugo server -D`. Production builds normally omit drafts and
future-dated posts.

## Publish

Run `hugo --minify` from your own site's root and deploy the generated `public/`
directory to a static host. For a project hosted under a URL subdirectory, include
it in `baseURL`, for example `https://username.github.io/my-site/`.

The theme repository's GitHub Actions workflow validates changes; it does not
deploy a public demo automatically.

## Troubleshooting

- **Theme not found:** the `theme` value must match its directory name.
- **Missing content:** check `draft`, publication dates, and content paths.
- **Old CSS or JavaScript:** hard-refresh the browser after updating the theme.
- **Missing syntax colors:** set `[markup.highlight] noClasses = false`.
