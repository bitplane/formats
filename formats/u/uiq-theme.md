---
id: uiq-theme
name: "UIQ theme (UTZ)"
also_known_as: ["UTZ", "application/vnd.uiq.theme"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["utz"]
mime_types: ["application/vnd.uiq.theme"]
platforms: ["Symbian UIQ"]
developers: ["Symbian"]
first_released: "<=2003"
date_basis: "sourced limit: the year of the entry at IANA"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# UIQ theme (UTZ)

The look of Symbian phones with the UIQ surface, such as the Sony Ericsson P900 and P990. It is a ZIP archive with an XML file, pictures of Symbian and sounds.

## How to recognise it

A ZIP archive with a file `Theme.xml`. The comment of the archive names the phone.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/UTZFile.cpp) (C++) | reads the description and takes out wallpaper, screensaver, title bar and ring tone |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- IANA, [application/vnd.uiq.theme](https://www.iana.org/assignments/media-types/application/vnd.uiq.theme). It says that the layout is not published.

## Samples

None recorded yet.

## Original software

- A program for the PC that makes the theme file. The entry at IANA mentions it without a name.

## Related formats

- [Sony Ericsson theme](../s/sony-ericsson-theme.md)
- [Nokia Series 40 theme (NTH)](../n/nokia-series-40-theme.md)

## Technical specification

`Theme.xml` has the root element `theme`:

| Element | Attributes |
|---|---|
| `theme` | `version` (1.0 if missing), `title`, `author`, `copyright`, `screenWidth`, `screenHeight` |
| `wallpaper` | `id`, read as the name of a file |
| `systemSound` | `id`, read as the name of a file |

Files with fixed names:

- `System/ScreenSaver.gif` is the screensaver.
- `FcTitleBarSkin.mbm` is the background of the title bar, a picture file of Symbian.

The program knows the archive comments `P900`, `P910`, `P990`, `M600` and `W950`.

## Open questions and notes

- Everything about the layout rests on one program. It is not sure that `id` is always a file name: a part of the source that is switched off treats it as the name of a use, and the file name as the content of the element.

## Sources

- [retroTheme, UTZFile.cpp](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/UTZFile.cpp)
- [IANA, vnd.uiq.theme](https://www.iana.org/assignments/media-types/application/vnd.uiq.theme)
