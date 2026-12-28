---
id: lego-super-mario-bin
name: "LEGO Super Mario BIN pictures"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["bin"]
mime_types: []
platforms: ["Android", "iOS"]
developers: []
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
needs: ["date", "developer", "samples", "specification"]
---

# LEGO Super Mario BIN pictures

Small pictures and sounds in one file, from the app LEGO Super Mario. All pictures have the same size.

## How to recognise it

There is no signature. A picture is always 15,360 bytes long.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files, shows the pictures and plays the sounds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BIN_32_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_32_BINTEX.java) and [`Plugin_BIN_32`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_32.java)

## Samples

None recorded yet.

## Original software

- [LEGO Super Mario 2.5.1](https://archive.org/details/lego-super-mario-v-2.5.1-unknown), Android

It was not opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The first 4 bytes are the place where the data starts. The lists of the folders lie between them and the data. A folder has two unknown numbers of 2 bytes each, the number of its files (4 bytes), and then 20 bytes for each file:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 16 |
| 4 | 4 | perhaps the number of the file |
| 8 | 4 | place, counted from the start of the data |
| 12 | 4 | length |
| 16 | 2 | 1 for a file, 2 for an empty entry |
| 18 | 2 | what it is: 1 sound with two channels, 3 sound with one, 4 picture |

A picture has 96 × 80 pixels of 2 bytes each: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14. The reader ignores the highest bit. A sound is plain, with 8,000 values of 8 bits per second and channel.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: no source
- [`Viewer_BIN_32_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_32_BINTEX.java)
- [`Plugin_BIN_32`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_32.java)
