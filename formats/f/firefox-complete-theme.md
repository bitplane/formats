---
id: firefox-complete-theme
name: "Firefox complete theme"
also_known_as: ["Mozilla Firebird theme", "Mozilla skin"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["jar"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Mozilla"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["documentation", "versions", "samples"]
---

# Firefox complete theme

The look of older versions of the web browser Firefox, which was called Firebird for a time, and of other Mozilla programs. A theme replaces all pictures and style sheets of the window. It is not the same as the small themes of today, which only set colours and a background picture.

## How to recognise it

A ZIP archive with the ending `.jar`. At the top level, not in a folder, it has `install.rdf`. Beside it are either the folders `browser`, `global` and `mozapps`, or a folder `chrome` with another JAR archive.

## Versions and variants

- **Old form.** The style sheets and pictures lie in the archive itself. `contents.rdf` files or `chrome.manifest` say which folder serves which part of the program.
- **From Firefox 3.6.** The folders are packed into a second archive, for example `chrome/themename.jar`. `chrome.manifest` lies outside it, beside `install.rdf`.

## What opens it

| Program | What it does |
|---|---|
| Firefox, older versions | installs and shows the theme |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mozilla, configurable chrome](https://www-archive.mozilla.org/xpfe/configchromespec)
- [Mozilla, packages and `contents.rdf`](https://www-archive.mozilla.org/docs/xul/xulnotes/xulnote_packages)
- [Mozilla, JAR packaging](https://www-archive.mozilla.org/build/jar-packaging)
- [Packaging Firefox themes](https://www.twistermc.com/1163/packaging-firefox-themes/)
- [Changes for Firefox 3.6](https://www.twistermc.com/2461/firefox-36)

## Samples

None recorded yet.

## Original software

Firefox, and before it the Mozilla browser.

## Related formats

- [Browser theme (extension)](../b/browser-extension-theme.md): the simpler kind that Firefox takes today
- [PNG](../p/png.md)
- [GIF](../g/gif.md)

## Technical specification

### Files

| Name | Contents |
| --- | --- |
| `install.rdf` | XML: a unique number for the theme, its name, and the Firefox versions it fits |
| `chrome.manifest` | lines that tie folders to parts of the program |
| `contents.rdf` | the same in the older form, as XML |
| `preview.png` | picture of the theme for the list |
| `browser/` | the main window |
| `global/` | buttons, menus and fields used everywhere |
| `communicator/`, `help/`, `mozapps/` | further windows |

### `chrome.manifest`
`skin PACKAGE SKINNAME PATH` says where the files of one part lie. A path into the inner archive is written `jar:chrome/themename.jar!/browser/`. The program then finds the file `toolbar.png` of the folder `browser` under the address `chrome://browser/skin/toolbar.png`.

### Pictures
There is no fixed list of pictures. The style sheets name them and cut out the parts they need. An article by Techradar shows the usual way: `browser/toolbar.png` holds all buttons of the main toolbar in one grid. Each button is in the grid several times, once for each state: normal, pointed at, pressed, active and disabled. `toolbar-small.png` is the same in small. If a button gets another size, the numbers in the style sheet must be changed too.

## Open questions and notes

- A theme packed with RAR gives the error −207, according to a reader's comment below one of the guides.
- Still to find: a makers' page on the final form
- Still to find: first and last Firefox version

## Sources

- Date: no source
- [Techradar, how to create your own Firefox theme](https://www.techradar.com/news/software/applications/internet/how-to-create-your-own-firefox-theme-501504)
- [Mozilla, configurable chrome](https://www-archive.mozilla.org/xpfe/configchromespec)
- [Mozilla, packages and `contents.rdf`](https://www-archive.mozilla.org/docs/xul/xulnotes/xulnote_packages)
- [Mozilla, JAR packaging](https://www-archive.mozilla.org/build/jar-packaging)
- [Packaging Firefox themes](https://www.twistermc.com/1163/packaging-firefox-themes/)
- [Changes for Firefox 3.6](https://www.twistermc.com/2461/firefox-36)
- [Wikipedia: Firefox early version history](https://en.wikipedia.org/wiki/Firefox_early_version_history): the platforms
