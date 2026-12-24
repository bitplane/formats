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

- [Game Extractor: `Viewer_PBO_SREV_PAA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PBO_SREV_PAA.java), the source this layout comes from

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

If the top bit of the width is set, DXT data is packed with LZO, and the real width is without that bit. The other kinds are always packed with LZSS. Unpacked, `4444` has two bytes for a pixel: red (upper half) and green, then blue and alpha. `1555` is a number with blue in its lowest bits and alpha on top. `8888` has red, green, blue, alpha, and `8080` grey, alpha.

LZSS, as [Game Extractor](https://github.com/wattostudios/GameExtractor/blob/1d3201e2ff/src/org/watto/io/stream/LZSSInputStream.java) reads it: a window of 4,096 bytes filled with 0, writing starts at 4,078. A byte of flags, lowest bit first, stands before each 8 items; 1 is a plain byte. Otherwise two bytes follow: the lower 8 bits of a place in the window, then the upper 4 bits of the place (upper half) and the length - 3 (lower half). No second reader was compared.

## Open questions and notes

- Bohemia Interactive's wiki has a page on the format, but it refuses automated readers.

## Sources

- Date: <https://en.wikipedia.org/wiki/Operation_Flashpoint:_Cold_War_Crisis>
- [Game Extractor: `Viewer_PBO_SREV_PAA.java`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_PBO_SREV_PAA.java)
