---
id: age-of-empires-iii-ddt
name: "Age of Empires III DDT"
also_known_as: ["DDT", "RTS3"]
kinds: ["texture"]
extensions: ["ddt"]
mime_types: []
platforms: ["Windows"]
developers: ["Ensemble Studios"]
first_released: "2005"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ageOfEmpires3DDT"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# Age of Empires III DDT

Textures from the 2005 game Age of Empires III. They are found inside the game's `.bar` archives.

## How to recognise it

The first four bytes are `RTS3`. The extension is `.ddt`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| gameextractor | decodes the picture: its source reads indexed, 16-bit and DXT pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor: `Viewer_BAR_ESPN_DDT_RTS3.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_BAR_ESPN_DDT_RTS3.java), the source this layout comes from

## Samples

- [dexvert samples: ageOfEmpires3DDT](https://sembiance.com/fileFormatSamples/image/ageOfEmpires3DDT/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Game Extractor's source. Numbers are little-endian.

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `RTS3` |
| 4 | 1 | skipped |
| 5 | 1 | kind of palette or alpha: 0, 1 or 4 |
| 6 | 1 | kind of picture: 1 RGBA, 3 indexed, 4 DXT1, 5 and 6 DXT3 or variants of it |
| 7 | 1 | number of sizes (mipmaps) |
| 8 | 4 | width |
| 12 | 4 | height |

Indexed pictures then have the number of colours, 16 skipped bytes and the palette's offset. In every kind the offset and length of the largest picture follow. Palette colours take 16 bits: 5-6-5 for kind 0, 5-5-5 for kind 1 and 4-4-4-4 for kind 4.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Age_of_Empires_III>
- [Game Extractor: `Viewer_BAR_ESPN_DDT_RTS3.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_BAR_ESPN_DDT_RTS3.java)
