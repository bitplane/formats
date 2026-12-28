---
id: apache-havoc-textures
name: "Apache Havoc textures"
also_known_as: ["textures.bin"]
kinds: ["texture"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows"]
developers: ["Razorworks"]
first_released: "1998"
date_basis: "sourced: the game came out in October 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# Apache Havoc textures

The textures of the helicopter simulator Enemy Engaged: Apache vs Havoc, all in one file with their palettes, and a simpler file with plain 8-bit pictures.

## How to recognise it

The file with palettes has the name `Textures.bin`. Neither kind has a signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the two kinds of files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BIN_15_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_15_BINTEX.java) and [`Plugin_BIN_15`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_15.java) and [`Viewer_BIN_16_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_16_BINTEX.java) and [`Plugin_BIN_16`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_16.java)

## Samples

None recorded yet.

## Original software

- [Apache Havoc](https://archive.org/details/Apache_Havoc_Interplay_RazorWorks_Empire_Interactive_CD-C95-1054-1_1998), Razorworks and Empire Interactive, 1998, Windows, disc image
- [Enemy Engaged: Apache Havoc](https://archive.org/details/enemy-engaged-apache-havoc), Windows, another disc image
- [The game on Steam](https://store.steampowered.com/app/1581150/)

## Related formats

None known.

## Technical specification

Numbers are 4 bytes long, with the low byte first.

**File with palettes.** First the number of palettes, then the palettes: 256 colours of red, green, blue and a byte that is always 0. Next comes the number of pictures, then the pictures one after the other:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 128 | name without an ending, filled up with zeroes |
| 128 | 4 | kind: 1 and 2 plain, 3 with opacity, 4 empty |
| 132 | 4 | number of the palette |
| 136 | 4 | width |
| 140 | 4 | height |
| 144 | 4 | not known, 0 or 1 |
| 148 | 4 | number of sizes |
| 152 | | pixels, the largest picture first |

An entry of kind 4 ends after the kind, at offset 132. In the kinds 1 and 2 a pixel is one byte, the number of a colour. In kind 3 it is two bytes: first the opacity, stored as 255 minus its value, then the number of the colour. Each following size has half the width and half the height.

**Simple file.** The number of pictures, then for each picture its width, its height and one byte per pixel. There is no palette in the file.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: [Wikipedia, "Enemy Engaged: Apache vs Havoc"](https://en.wikipedia.org/wiki/Enemy_Engaged:_Apache_vs_Havoc)
- [`Viewer_BIN_15_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_15_BINTEX.java)
- [`Plugin_BIN_15`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_15.java)
- [`Viewer_BIN_16_BINTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BIN_16_BINTEX.java)
- [`Plugin_BIN_16`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BIN_16.java)
