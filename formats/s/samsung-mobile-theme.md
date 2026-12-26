---
id: samsung-mobile-theme
name: "Samsung mobile phone theme (THM)"
also_known_as: ["THM"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["thm"]
mime_types: []
platforms: ["Samsung mobile phones"]
developers: ["Samsung"]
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

# Samsung mobile phone theme (THM)

The look and sounds of some Samsung phones from before the smartphones, such as the Z500 and the ZV10. It is a ZIP archive with an XML file. Sony Ericsson's themes have the same extension but are tar archives.

## How to recognise it

A ZIP archive with a file `theme.xml`. Newer themes for Nokia's Series 40 also have a file of that name. Samsung's has an element `info` with a `profile`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/THMSamsungFile.cpp) (C++) | reads the description and takes out pictures and the ring tone |
| Any ZIP program | unpacks them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- There is no description by the maker among the sources. The layout is taken from [retroTheme](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/THMSamsungFile.cpp).

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Sony Ericsson theme](../s/sony-ericsson-theme.md)
- [Nokia Series 40 theme (NTH)](../n/nokia-series-40-theme.md)

## Technical specification

| Element | Attributes |
|---|---|
| `theme` | `version`, 1.0 if missing |
| `info` | `name`, and `profile`, which names the phone: `Samsung ZV10`, `Shalimar` (Z500) or `Supreme(Z520V)` |
| `wallpaper` | `idle`, a file |
| `background` | `mainmenu`, a file |
| `ringtone` | `voice_call`, a file |
| `power_on`, `power_off` | `image`, a file |

## Open questions and notes

- The program reads these elements only. Themes may hold more.

## Sources

- Date: no source
- [retroTheme, THMSamsungFile.cpp](https://github.com/tillt/retrocode/blob/073d3f9d100140ccbe051b4612bb936e3ac510fa/retroTheme/THMSamsungFile.cpp)
