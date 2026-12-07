# Contributing

NancyTerm uses Hugo templates, plain CSS, and vanilla JavaScript. There is no npm
installation or frontend bundling step.

1. Preview the example site using the command in [README.md](README.md).
2. Keep changes focused and follow the surrounding code style.
3. Add regression coverage when changing command parsing or path resolution.
4. Run `node --test tests/shell.test.cjs` and build Hugo with `--panicOnWarning`.
5. For UI changes, check desktop, mobile keyboard behavior, keyboard navigation,
   completion, reading mode, and reduced-motion preferences.

Include a short description and screenshots for visual changes in pull requests.
Bug reports should include reproduction steps, browser/Hugo versions, and any
relevant console errors.

Contributions are provided under the repository's MIT license.
