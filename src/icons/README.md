# Icons

- One folder = one category (`src/icons/<category>/`). Folder name `arrows` is shown as "Arrows".
- One file = one icon. File name without `.svg` is the icon name (`arrow-left.svg` -> `arrow-left`).
- SVG must use `currentColor` (fill or stroke) and a `viewBox`. Width and height are set by the page.
- Optional: `categories.json` sets the order of categories (`order`) and custom titles (`labels`).
  Categories not listed are sorted alphabetically after the listed ones.
- The icons in `arrows/` are neutral circle placeholders (not finished). Replace them with the real Mono icons (same file names).
- Optional: `iconOrder` in `categories.json` sets the order of icons inside a category (`"arrows": ["arrow-left", ...]`).
  Icons not listed follow alphabetically.
