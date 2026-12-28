---
id: punisher-ceg
name: "The Punisher CEG textures"
also_known_as: ["GEKV"]
kinds: ["texture"]
extensions: ["ceg"]
mime_types: []
platforms: ["Windows"]
developers: ["Volition"]
first_released: "<=2005"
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

# The Punisher CEG textures

Several textures in one file, from the Windows version of the game The Punisher by Volition. It is a relative of the company's PEG files. The whole file can be packed.

## How to recognise it

The file starts with `GEKV`, and the next number is 1. If it is packed, there are zeroes at the start and then a zlib stream, which starts with the letter x.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_CEG_GEKV_CEGTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CEG_GEKV_CEGTEX.java) and [`Plugin_CEG_GEKV`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_CEG_GEKV.java)

## Samples

None recorded yet.

## Original software

- [The Punisher](https://archive.org/details/the-punisher_202207) (Windows, three CDs, 2005)

## Related formats

- [Volition PEG textures (CPEG and GPEG)](../v/volition-peg.md): the other files of this kind
- [Red Faction 2 PEG textures](../r/red-faction-2-peg.md): the older ones

## Technical specification

Numbers have the low byte first. The header has 32 bytes, 4 for each number: `GEKV`, 1, the length of the list, the length of the pixels, the number of textures, 0, the number of textures again, and 128. The pixels start at the length of the list plus 32. The list has 48 bytes for each texture:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the pixels |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | 1 | kind of pixels: 7 blue, green, red, opacity; 15 DXT5 |
| 9 | 1 | not known |
| 10 | 1 | not known; 4 or 5 means a padded width |
| 11 | 5 | not known |
| 16 | 24 | name, filled up with zeroes |
| 40 | 4 | length |
| 44 | 4 | 0 |

If the byte at 10 is 4 or 5, the stored rows are wider than the width says: up to the next of 16, 32, 64, 128, 256, 512 and 1,024.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Punisher_%282005_video_game%29>
- [`Viewer_CEG_GEKV_CEGTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_CEG_GEKV_CEGTEX.java)
- [`Plugin_CEG_GEKV`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_CEG_GEKV.java)
