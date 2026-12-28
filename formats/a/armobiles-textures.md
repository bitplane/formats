---
id: armobiles-textures
name: "Armobiles textures"
also_known_as: ["GTX", "BMB"]
kinds: ["texture"]
extensions: ["gtx", "bmb"]
mime_types: []
platforms: ["Windows"]
developers: ["Ganymede Technologies"]
first_released: "<=2003"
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

# Armobiles textures

The game Armobiles keeps its pictures in two kinds of files: `.gtx` files with many textures in several sizes, and `.bmb` files with small 16-bit pictures.

## How to recognise it

A `.gtx` file starts with `TEXT`, a `.bmb` file with `magic ` and two zeroes. A picture inside a `.bmb` file starts with the bytes 02 00 01 00.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the `.bmb` and `.gtx` files of the game and shows the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_BMB_MAGIC_BMBTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BMB_MAGIC_BMBTEX.java) and [`Plugin_BMB_MAGIC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BMB_MAGIC.java) and [`Viewer_GTX_TEXT_GTXTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GTX_TEXT_GTXTEX.java) and [`Plugin_GTX_TEXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GTX_TEXT.java)

## Samples

None recorded yet.

## Original software

- [Armobiles](https://archive.org/details/Armobiles-DE-trgf), Ganymede Technologies, 2003, Windows, German disc image

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**GTX.** All fields of the header have 4 bytes:

| Offset | Meaning |
|---|---|
| 0 | `TEXT` |
| 4 | not known, 401 |
| 8 | not known |
| 12 | place of the list of sizes |
| 16 | number of entries in the list of sizes |
| 20 | number of pictures |
| 24 | length of the names |
| 28 | place of the list of sizes, again |
| 32 | place of the list of pictures |
| 36 | place of the names |

An entry in the list of sizes has 12 bytes: the packing (1 byte: 0 plain, 1 zlib, 2 JPEG), 3 unknown bytes, the place and the length.

An entry in the list of pictures has 24 bytes: 12 unknown bytes, width and height of the largest size (2 bytes each), the place of the name counted from the start of the names, and the number of the picture's first entry in the list of sizes. That first entry is the largest picture. Plain and zlib data are pixels of blue, green, red and opacity. In the JPEG data red and blue have changed places.

**Picture in a BMB file:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2, 2 | 2 and 1 |
| 4 | 12 | not known |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 6 | 0 |
| 26 | | pixels of 2 bytes, RGB565, the low byte first |

In the archive, the number of files is at offset 24 and the place of the list at 84. Each entry of the list has 48 bytes and starts with the place and the length of a file.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: [Armobiles](https://archive.org/details/Armobiles-DE-trgf)
- [`Viewer_BMB_MAGIC_BMBTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_BMB_MAGIC_BMBTEX.java)
- [`Plugin_BMB_MAGIC`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_BMB_MAGIC.java)
- [`Viewer_GTX_TEXT_GTXTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_GTX_TEXT_GTXTEX.java)
- [`Plugin_GTX_TEXT`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_GTX_TEXT.java)
- Developer: [Armobiles](https://archive.org/details/Armobiles-DE-trgf) on archive.org
