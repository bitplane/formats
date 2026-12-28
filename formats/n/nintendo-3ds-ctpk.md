---
id: nintendo-3ds-ctpk
name: "Nintendo 3DS CTPK"
also_known_as: ["CTR Texture Package"]
kinds: ["texture"]
extensions: ["ctpk"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Nintendo"]
first_released: "~2011"
date_basis: "estimate, with a sourced limit of >=2011"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Nintendo 3DS CTPK

A container for one or more textures of a game on the Nintendo 3DS.

## How to recognise it

Begins with the text `CTPK`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| [ctpktool](https://github.com/dnasdw/ctpktool/tree/8b7f5ac24724186584976f8b3f21a474e2d23880) 1.1.2 | takes the textures out as PNG and puts them back; for Windows, Linux and macOS |
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/CtpkSupport.cs) | shows, exports and changes the textures; made for the translation of games |
| [CTPK_Editor](https://github.com/USh-MK78/CTPK_Editor/tree/92e79fb0a7f2fb385fb66017a23d020fccd58744) | an editor for Windows |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CTPK](https://www.3dbrew.org/wiki/CTPK), 3dbrew
- [CtpkSupport.cs](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/CtpkSupport.cs): the fields and the numbers of the pixel formats in Kuriimu2

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Nintendo BCLIM / BFLIM](../n/nintendo-bclim-bflim.md): single pictures for menus
- [Nintendo Switch BNTX](../n/nintendo-switch-bntx.md), [Nintendo Wii TPL](../n/nintendo-wii-tpl.md): textures on other Nintendo consoles

## Technical specification

From 3dbrew. The header has 32 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `CTPK` |
| 4 | 2 | probably the version |
| 6 | 2 | number of textures |
| 8 | 4 | where the picture data begins |
| 12 | 4 | size of the picture data |
| 16 | 4 | where the check sums of the names begin |
| 20 | 4 | where the notes on the conversion begin |
| 24 | 8 | not used |

Then 32 bytes follow for each texture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | where its name is |
| 4 | 4 | size of its data |
| 8 | 4 | where its data begins, counted from the start of the picture data |
| 12 | 4 | pixel format |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 1 | number of sizes (mipmaps) |
| 21 | 1 | kind: 0 cube, 1 one-dimensional, 2 flat |
| 22 | 2 | has to do with cubes |
| 24 | 4 | where the list of the sizes begins |
| 28 | 4 | time in seconds since 1970 |

Pixel formats: 0 RGBA8888, 1 RGB888, 2 RGBA5551, 3 RGB565, 4 RGBA4444, 12 ETC1, 13 ETC1 with transparency. Kuriimu2 also has 5 grey with transparency (8 bits each), 6 red and green, 7 grey, 8 transparency, 9 grey with transparency (4 bits each), 10 grey with 4 bits and 11 transparency with 4 bits.

## Open questions and notes

- Each texture has a time in it. The oldest one in a few games would be a better limit for the date.
- The [ctpkParser](https://github.com/EgoEngineModding/ctpkParser) of EgoEngineModding is for another format with the same name.
- The date is a guess from the year of the console, 2011.

## Sources

- Date: <https://en.wikipedia.org/wiki/Nintendo_3DS>
- <https://www.3dbrew.org/wiki/CTPK>
- [ctpktool](https://github.com/dnasdw/ctpktool/tree/8b7f5ac24724186584976f8b3f21a474e2d23880)
- [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Nintendo/plugin_nintendo/Images/CtpkSupport.cs)
