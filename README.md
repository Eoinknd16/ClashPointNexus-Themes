# ClashPoint Nexus Themes

Themes for **every** version of Nexus: PC, Android phone, Fire TV and Samsung TV. There are twenty-one: **Nexus** (the default), **Classic** (every row on screen, like Stremio), Crimson Cinema, Crimson Spotlight, Crimson Channels, their faster **Lite** versions (no background artwork, black or a colour you pick), Record Crate, Late Night Guide, Holo Deck, The Weekly, Constellation, and eight premium cinema themes: Premiere, Obsidian, Velvet, Scope, Marquee, Screening Room, Collection and Gallery. New themes are added once ClashPoint has reviewed them.
Each folder is one theme. Every Nexus reads `index.json` (rebuilt automatically) to show them in its theme store.

## Use a theme
- **PC:** Store › Community Themes
- **Phone / Fire TV:** Customise › Community themes
- **Samsung TV:** Settings › Theme

## Share your own
- **Easiest:** in Nexus on your phone, Customise › Community themes › **Share my look**. It opens GitHub with your theme filled in; press *Propose changes*.
- **No Git?** Open an issue with the *Submit a theme* template, paste your `theme.json` and drop your images in.
- **Git:** add a folder with a `theme.json` (and images) and open a pull request. A check tells you if anything's wrong.

## theme.json
Everything is optional; a folder with just a `hero.jpg` works.

```json
{
  "name": "Night Scape",
  "author": "Eoin",
  "description": "Deep blue with violet highlights",
  "colors": {
    "bg": "#0A0A10", "surface": "#15151F", "panel": "#1E1E2C",
    "accent": "#5B8CFF", "accent2": "#A06BFF",
    "text": "#EEF2F8", "muted": "#8F8FA3"
  },
  "backdrop": "stars",
  "font": "Inter",
  "heroImage": "hero.jpg",
  "tileImages": { "games": "games.jpg", "tv": "tv.jpg", "apps": "apps.jpg", "arcade": "arcade.jpg" },
  "vars": { "--color-accent": "91 140 255" }
}
```

| Field | Used by | Notes |
|---|---|---|
| `colors` | all | Hex colours. Missing ones come from `vars`, then defaults. |
| `backdrop` | phone, TVs | `stars`, `nebula`, `grid`, `waves` or `plain` |
| `font` | phone, Fire TV | e.g. `Inter`, `Manrope`, `Space Grotesk`, `Sora`, `Outfit` |
| `heroImage` | all | Background picture (PC home hero; TVs' backdrop) |
| `tileImages` | PC | Home tile pictures |
| `category` | all | `media` (movies & shows section), `launcher` (home screens) or `all` |
| `platforms` | all | Any of `pc`, `phone`, `firetv`, `samsung` (default: all) |
| `media` | phone, TVs | `posterSize` small/medium/large, `posterRadius` px, `focus` lift/glow/ring/underline, `titles`, `ratings`, `rowTitle` bold/light/caps |
| `android` | phone, Fire TV | A full theme: `palette`, `fonts`, `shape`, `backdrop`, `motion` and `tv` (layout `Rows`/`Hero`, cards `Poster`/`Landscape`/`Compact`, `rowTitle`). Phones can put it on the whole app, only movies & TV, or only home. Share my look writes this for you. |
| `media.shell` | every Nexus | How you browse: `rail` (menu of rows down the side + poster wall), `coverflow` (one row at a time in 3D), `guide` (rows are TV channels on a timeline), `magazine` (each row a different page: Top 10, features, wide), `crate`, `constellation`, `cinema` (one row under a full-screen backdrop) or leave out for classic rows (the Classic theme) |
| `media.layout`, `cards`, `transition`, `header` | Samsung TV | `hero`/`rows`; `poster`/`landscape`/`compact`; `fade`/`slide`/`zoom`/`rise`; `pills`/`underline`/`minimal` |
| `options` | phone, TVs | Your theme's own variants: `[{ "id", "label", "choices": [{ "label", "swatch"?, "patch": { …any fields above… } }] }]`. Everyone can also tune colour, layout, cards, font and more on top. |
| `preview` | all | Small picture for the theme store card |
| `vars` | PC | Raw CSS variables (space-separated RGB for colours) |
