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

- [Game Extractor: `Viewer_BAR_ESPN_DDT_RTS3.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BAR_ESPN_DDT_RTS3.java), the source this layout comes from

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

Indexed pictures then have the number of colours (4), 16 skipped bytes and the palette's offset (4). In every kind the offset and length of the largest picture follow (4 each). Palette colours take 16 bits: 5-6-5 for kind 0, 5-5-5 for kind 1 and 4-4-4-4 for kind 4.

If the value at 5 isn't 0, extra bits for transparency are mixed in. In indexed pictures with a 4, two bytes stand before every four pixels, with 4 bits of transparency for each, the high half first. In kinds 5 and 6 they stand before each block: with 5, two bytes and then a DXT1 block of 8 bytes; with 6, four bytes and then a DXT3 block of 16. The author of Game Extractor marks these last two as "not quite right yet".

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Age_of_Empires_III>
- [Game Extractor: `Viewer_BAR_ESPN_DDT_RTS3.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BAR_ESPN_DDT_RTS3.java)
