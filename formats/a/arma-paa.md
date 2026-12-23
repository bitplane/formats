---
id: arma-paa
name: "ArmA PAA"
also_known_as: ["PAA"]
kinds: ["texture"]
extensions: ["paa"]
mime_types: []
platforms: ["Windows"]
developers: ["Bohemia Interactive"]
first_released: "2001"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["armAPAAImage"]
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# ArmA PAA

Textures from the games of Bohemia Interactive that began with Operation Flashpoint in 2001 and went on with ArmA. The games keep them inside `.pbo` archives.

## How to recognise it

The first two bytes give the kind of picture, for example `01 FF` for DXT1 and `05 FF` for DXT5. Blocks named `GGAT` often follow at offset 2. The extension is `.paa`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| gameextractor | decodes the picture: its source reads DXT1, DXT3, DXT5 and plain pixels; unknown kinds refused |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Game Extractor: `Viewer_PBO_SREV_PAA.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_PBO_SREV_PAA.java), the source this layout comes from

## Samples

- [dexvert samples: armAPAAImage](https://sembiance.com/fileFormatSamples/image/armAPAAImage/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From Game Extractor's source. Numbers are little-endian.

- kind (2 bytes): `FF01` to `FF05` for DXT1 to DXT5, `4444` for 4 bits per part, `1555` for 5 bits per part and 1 of transparency, `8888` for 8 bits per part, `8080` for grey with transparency
- tags, each `GGAT`, a four-letter name, a length (4 bytes) and data
- number of palette colours (2 bytes) and the palette, 3 bytes per colour
- for each size: width and height (2 bytes each), length (3 bytes) and the pixels

If the top bit of the width is set, DXT data is packed with LZO. The other kinds are always packed with LZSS.

## Open questions and notes

- Bohemia Interactive's wiki has a page on the format, but it refuses automated readers.

## Sources

- Date: <https://en.wikipedia.org/wiki/Operation_Flashpoint:_Cold_War_Crisis>
- [Game Extractor: `Viewer_PBO_SREV_PAA.java`](https://github.com/wattostudios/GameExtractor/blob/master/src/org/watto/ge/plugin/viewer/Viewer_PBO_SREV_PAA.java)
