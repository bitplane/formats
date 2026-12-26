---
id: cinnamon-theme
name: "Cinnamon theme"
also_known_as: ["Cinnamon spice theme"]
kinds: ["vector", "raster", "document, catalogue or container"]
extensions: ["zip"]
mime_types: []
platforms: ["Linux"]
developers: ["Linux Mint"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "samples"]
---

# Cinnamon theme

The look of the Cinnamon desktop of Linux Mint: panel, menus, switches and messages. A theme is a style sheet with SVG or PNG pictures.

## How to recognise it

A ZIP archive with one folder. In it is the file `cinnamon/cinnamon.css`. The folder has the unique name of the theme, which the makers call its UUID; it can be a plain word such as `CBlack`.

## Versions and variants

The same folder may hold themes for other parts of the desktop, for example the window frames or GTK. They are formats of their own.

## What opens it

| Program | What it does |
|---|---|
| Cinnamon | loads the theme (JavaScript) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [README of the collection of Cinnamon themes](https://github.com/linuxmint/cinnamon-spices-themes/blob/67eb583ab7ebaf8775d27cded53a1e00d29e1966/README.md)

## Samples

- [The collection of Cinnamon themes](https://github.com/linuxmint/cinnamon-spices-themes)

## Original software

Cinnamon.

## Related formats

- [SVG](../s/scalable-vector-graphics.md)
- [PNG](../p/png.md)
- [IceWM theme](../i/icewm-theme.md)
- [Metacity theme](../m/metacity-theme.md), window frames of a related desktop
- [freedesktop.org icon theme](../f/freedesktop-icon-theme.md)

## Technical specification

### Files

| Path in the archive | Contents |
| --- | --- |
| `NAME/cinnamon/cinnamon.css` | the style sheet, always needed |
| `NAME/cinnamon/metadata.json` | `uuid` and `last-edited` |
| other files under `NAME/cinnamon/` | pictures, in any folders |

The website keeps `info.json` (author, name, description, licence), `icon.png` and `screenshot.png` beside this. They are not part of the archive.

### Pictures
The style sheet names them with a path counted from its own folder:

- `background-image: url("common-assets/switch/switch-off.svg")` draws one picture.
- `border-image: url("common-assets/misc/message.svg") 7` cuts the picture into nine parts, here with an edge of 7. The corners keep their size.

### Where Cinnamon looks
For a theme `NAME` it takes the first folder that has a `cinnamon.css`: `themes/NAME/cinnamon` in the user's data folder, then `~/.themes/NAME/cinnamon`, then `themes/NAME/cinnamon` in the data folders of the system. The folder is also added to the places where icons are searched. Styles missing from the theme are mostly taken from the default theme.

## Open questions and notes

- The README of the collection writes the names of the three parts of the panel as `.panelLeft`, `.panelCenter` and `.panelRight`. The style sheet of the theme CBlack has them as `#panelLeft`, `#panelCenter` and `#panelRight`, with `.vertical` for an upright panel.
- Archives inside the archive are not accepted by the collection.
- Still to find: the full list of style names

## Sources

- Date: no source
- [Cinnamon, `themeManager.js`](https://github.com/linuxmint/cinnamon/blob/9da20f268f4b72c822e7bbaf2317d065443d0bd6/js/ui/themeManager.js)
- [A theme of the collection, `cinnamon.css` of CBlack](https://github.com/linuxmint/cinnamon-spices-themes/blob/67eb583ab7ebaf8775d27cded53a1e00d29e1966/CBlack/files/CBlack/cinnamon/cinnamon.css)
- [The same, `metadata.json`](https://github.com/linuxmint/cinnamon-spices-themes/blob/67eb583ab7ebaf8775d27cded53a1e00d29e1966/CBlack/files/CBlack/cinnamon/metadata.json)
- [The same, `info.json`](https://github.com/linuxmint/cinnamon-spices-themes/blob/67eb583ab7ebaf8775d27cded53a1e00d29e1966/CBlack/info.json)
- [README of the collection of Cinnamon themes](https://github.com/linuxmint/cinnamon-spices-themes/blob/67eb583ab7ebaf8775d27cded53a1e00d29e1966/README.md)
