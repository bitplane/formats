---
id: siemens-mobile-theme
name: "Siemens mobile phone theme (SDT)"
also_known_as: ["SDT", "SDF"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["sdt"]
mime_types: []
platforms: ["Siemens mobile phones"]
developers: ["Siemens"]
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

# Siemens mobile phone theme (SDT)

A set of pictures and films for the screen of a Siemens mobile phone. It is a ZIP archive with a settings file in XML.

## How to recognise it

A ZIP archive with a file `config.stc`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/SDFFile.cpp) (C++) | reads the description and takes out pictures |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- There is no description by the maker among the sources. The layout is taken from [retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/SDFFile.cpp).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nokia Series 40 theme (NTH)](../n/nokia-series-40-theme.md)
- [Siemens Mobile BMX](../s/siemens-mobile-bmx.md)

## Technical specification

`config.stc` is XML. The element `theme_config_info` has to be there.

| Element | Contents |
|---|---|
| `txt` | a line about the theme: `name` and `content`. Names are Title, Author, Published, Version, Resolution, Vendor, Price and URL, each with one more sign at the end |
| `res` | a file: `name` says what it is for, `src` is its name in the archive |
| `description`, `copyright` | text in the attribute `content` |

The program knows four uses of a file: `Screen saver`, `Idle background animation`, `Switch on animation` and `Switch off animation`.

## Open questions and notes

- retroTheme calls the format SDF. The extension `sdt` comes from a list of file types.
- The names of the pictures for icons and menus were not found, since the program passes over them.

## Sources

- Date: no source
- [retroTheme, SDFFile.cpp](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/SDFFile.cpp)
- [TrID, list of definitions](https://mark0.net/soft-trid-deflist-s.html)
