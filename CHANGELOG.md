# Changelog

## [v0.1.1] - 2026-12-08

### Fixed

- Fixed code-block language labels overlapping the first line of code in posts.
  Labels and Copy buttons previously used absolute positioning over the code.
- Moved language labels and Copy buttons into a dedicated toolbar above each
  highlighted code block, keeping controls in normal document flow.
- Allowed toolbar controls to wrap on narrow screens and long language labels
  to break without covering code. Copy buttons now explicitly use `type="button"`.

### Validation

- JavaScript syntax checks, shell regression tests, the Hugo example build with
  `--panicOnWarning`, and fresh-site installation smoke tests passed.
- The corrected code-block appearance was confirmed by the user in the local
  preview. Mobile and reading-mode visual checks were not separately confirmed.

[v0.1.1]: https://github.com/Yamastio/hugo-theme-nancyterm/compare/v0.1.0...v0.1.1
