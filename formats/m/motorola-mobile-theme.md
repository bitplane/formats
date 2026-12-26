---
id: motorola-mobile-theme
name: "Motorola theme (MTF)"
also_known_as: ["MTF"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["mtf"]
mime_types: []
platforms: ["Motorola mobile phones"]
developers: ["Motorola"]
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
needs: ["date", "samples", "second reader"]
---

# Motorola theme (MTF)

A wallpaper, a screensaver and a ring tone for a Motorola phone in one file. A short header is followed by the three files as they are.

## How to recognise it

The file starts with `MTF`, then a byte with the version, 10 (hexadecimal) for 1.0.

## Versions and variants

[retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/MTFFile.cpp) names the versions 1.0 to 1.3, bytes 10 to 13 (hexadecimal), but reads only 1.0.

## What opens it

| Program | What it does |
|---|---|
| [retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/MTFFile.cpp) (C++) | reads the files inside |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- There is no description by the maker among the sources. The layout is taken from [retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/MTFFile.cpp).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nokia Series 40 theme (NTH)](../n/nokia-series-40-theme.md)
- [Siemens mobile phone theme (SDT)](../s/siemens-mobile-theme.md)

## Technical specification

Numbers have the high byte first.

| Size | Meaning |
|---|---|
| 3 | `MTF` |
| 1 | version, main number in the high four bits |
| 1 | number of files, at most 127 |
| 4 for each file | sizes |
| – | for each file its kind (1 byte) and its name, two bytes for each letter, with a zero letter at the end |
| 2 | sum of all bytes before it |
| – | the files, one behind the other |

Kinds: 0 wallpaper, 1 screensaver, 2 ring tone. The files are ordinary pictures and sounds.

## Open questions and notes

- Motorola has described the format in its guide "Creating Media" for the E398. That guide was not opened for this page, because the site that shows it lets no automatic reader in.

## Sources

- Date: no source
- [retroTheme, MTFFile.cpp](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/MTFFile.cpp)
