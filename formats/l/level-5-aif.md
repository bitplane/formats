---
id: level-5-aif
name: "AIF texture (Little Battlers Experience)"
also_known_as: ["Xgmi"]
kinds: ["texture"]
extensions: ["aif"]
mime_types: []
platforms: ["Nintendo 3DS"]
developers: ["Level-5"]
first_released: "<=2015"
date_basis: "sourced limit: the year of the 3DS game in the West"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# AIF texture (Little Battlers Experience)

The textures of the Little Battlers Experience games (Danball Senki in Japan) by Level-5 on the Nintendo 3DS. It has nothing to do with the sound files of the same ending.

## How to recognise it

Begins with a space and the text `FIA`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Kuriimu2](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/Aif.cs) (Windows, Linux, macOS) | shows, exports and replaces the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Kuriimu2, `Aif.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/Aif.cs) and [`AifSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/AifSupport.cs): the only reader found

## Samples

None recorded yet.

## Original software

- [LBX: Little Battlers eXperience](https://archive.org/details/lbx-little-battlers-e-xperience_202603) (Level-5, Nintendo 3DS)
- [Extra content for the same game](https://archive.org/details/lbx-dlc-package.-7z) (Nintendo 3DS)

None of them was opened for this page.

## Related formats

- [ZTEX texture (Fantasy Life)](../l/level-5-ztex.md): another texture by the same maker for the console

## Technical specification

Numbers have the low byte first. The file is a chain of sections. Each has a head of 16 bytes: a name of 4 letters, the size with the head, zero, and where the next section is. That is 0 in the last one. A section holds smaller sections with the same head, and after them there can be data.

- ` FIA` (with a space in front) holds the section `Xgmi`, which describes the picture
- ` FMA` holds the pixels as its data

The data of `Xgmi`, counted after its head:

| Offset | Size | Meaning |
|---|---|---|
| 0x10 | 1 | format |
| 0x18 | 2 + 2 | width, height |
| 0x2C | 4 | size of the pixels |

| Format | Pixels |
|---|---|
| 0x02 | 8 bits of grey |
| 0x06 | 16 bits, 4 for each part |
| 0x07 | 8 bits of grey, 8 of alpha |
| 0x08 | 32 bits |
| 0x22 | 4 bits of grey, 4 of alpha |
| 0x24 | 24 bits |
| 0x25 | ETC1 |
| 0x26 | ETC1 with alpha |

The pixels are in tiles of 8 × 8, and the bottom row comes first.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia, Little Battlers Experience](https://en.wikipedia.org/wiki/Little_Battlers_Experience): the first 3DS game came out in North America in August 2015. The Japanese games are older
- [Kuriimu2, `Aif.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/Aif.cs)
- [`AifSupport.cs`](https://github.com/FanTranslatorsInternational/Kuriimu2/blob/6babcdc3562975f445f258f0b7f1d9bd8e5e2a83/plugins/Level5/plugin_level5/N3DS/Image/AifSupport.cs)
