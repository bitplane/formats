---
id: ninja-gaiden-dds-archive
name: "Ninja Gaiden DDS archive"
also_known_as: []
kinds: ["texture", "document, catalogue or container"]
extensions: []
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2009"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "original software", "specification"]
---

# Ninja Gaiden DDS archive

Several [DirectDraw Surface](../d/directdraw-surface.md) files behind one another, from the games Ninja Gaiden Sigma 2 and Ninja Gaiden 3: Razor's Edge. Pictures with 8 bits per pixel have their colours in another DDS file of the same archive. A viewer for DDS alone can't show these in colour.

## How to recognise it

There is no signature. The number at 0 is the number of files, and the first `DDS ` is at offset 64.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and gives each picture its palette |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_N_DDS_DDS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_N_DDS_DDS.java) and [`Plugin_N`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_N.java)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first: the number of DDS files, the length of the archive, an unknown number, and 52 zeroes. The first DDS file starts at 64. Each has a header of 128 bytes and pixels without packing, with 8 or 32 bits each. The next one starts at the next multiple of 64.

A file with 32 bits per pixel that is 256 wide and less than 20 high holds palettes. Each row is one palette of 256 colours: blue, green, red, opacity. The first palette belongs to the first picture with 8 bits, the second to the second, and so on.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Ninja_Gaiden_Sigma_2>
- [`Viewer_N_DDS_DDS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_N_DDS_DDS.java)
- [`Plugin_N`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_N.java)
