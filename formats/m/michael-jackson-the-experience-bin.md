---
id: michael-jackson-the-experience-bin
name: "Michael Jackson: The Experience BIN textures"
also_known_as: []
kinds: ["texture"]
extensions: ["bin"]
mime_types: []
platforms: ["Wii"]
developers: ["Ubisoft Montpellier", "Ubisoft Milan", "Ubisoft Paris"]
first_released: "<=2010"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "specification"]
---

# Michael Jackson: The Experience BIN textures

Textures of the Wii version of the game Michael Jackson: The Experience, one after the other in one file. The pixels are in CMPR, the form of DXT1 that the graphics chip of the console reads.

## How to recognise it

There is no signature. The number at 14 is the same as the one at 18.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BIN_37_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_37_BINTEX.java) and [`Plugin_BIN_37`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_37.java)

## Samples

None recorded yet.

## Original software

- [Michael Jackson: The Experience](https://archive.org/details/michael-jackson-the-experience-walmart-edition), Wii, USA

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first, although the console itself works with the high byte first. Each picture has a header of 34 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | number of pictures in the first header, 0 in the others |
| 2 | 12 | not known |
| 14 | 4 | length of the picture with its header, less 16 |
| 18 | 4 | the same number again |
| 22 | 4 | 2, not known |
| 26 | 4 | not known |
| 30 | 2 | width |
| 32 | 2 | height |
| 34 | | the pixels |

The next header follows at once. The bottom row of the picture comes first. At the end of the file are 2 more bytes.

## Open questions and notes

- This rests on one reader.

## Sources

- Maker: [Wikipedia: Michael Jackson: The Experience](https://en.wikipedia.org/wiki/Michael_Jackson:_The_Experience), for the Wii version
- Date: <https://en.wikipedia.org/wiki/Michael_Jackson:_The_Experience>
- [`Viewer_BIN_37_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_37_BINTEX.java)
- [`Plugin_BIN_37`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_37.java)
