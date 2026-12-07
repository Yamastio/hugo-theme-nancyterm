#!/usr/bin/env bash
# Validate the working tree through both Hugo's directory and module loaders.
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
temp="$(mktemp -d "${TMPDIR:-/tmp}/nancyterm-install.XXXXXX")"
trap 'rm -rf "$temp"' EXIT

for method in directory module; do
    site="$temp/$method"
    mkdir -p "$site/content/posts"
    cat > "$site/hugo.toml" <<'CONFIG'
baseURL = "https://example.org/portfolio/"
title = "Installation smoke test"
[outputs]
  home = ["HTML", "RSS", "JSON"]
[markup.highlight]
  noClasses = false
[params]
  prompt = "tester@site:~$"
CONFIG
    cat > "$site/content/posts/hello.md" <<'CONTENT'
---
title: Hello module
date: 2020-01-01
---
A published page for installation verification.

```javascript
const greeting = "hello";
```
CONTENT
    if [[ "$method" == directory ]]; then
        mkdir -p "$site/themes"
        ln -s "$root" "$site/themes/nancyterm"
        # Root-level theme key must precede the params table.
        sed -i '1i theme = "nancyterm"' "$site/hugo.toml"
    else
        cat >> "$site/hugo.toml" <<'CONFIG'
[module]
  [[module.imports]]
    path = "github.com/Yamastio/hugo-theme-nancyterm"
CONFIG
        cat > "$site/go.mod" <<MODULE
module example.org/nancyterm-smoke

go 1.22

require github.com/Yamastio/hugo-theme-nancyterm v0.0.0

replace github.com/Yamastio/hugo-theme-nancyterm => $root
MODULE
    fi
    hugo --source "$site" --panicOnWarning
    test -s "$site/public/index.json"
    test -s "$site/public/posts/hello/index.html"
    test -s "$site/public/js/shell.js"
    grep -q 'tester@site' "$site/public/index.html"
    grep -q '"showstats":true' "$site/public/index.html"
    grep -q '/portfolio/css/console.css' "$site/public/index.html"
    grep -q 'class="chroma"' "$site/public/posts/hello/index.html"
    echo "PASS: $method installation, defaults, overrides, content and subpath assets"
done
