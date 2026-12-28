---
id: 25-to-life-dbl
name: "25 to Life DBL texture"
also_known_as: []
kinds: ["texture"]
extensions: ["dbl"]
mime_types: []
platforms: ["Windows"]
developers: ["Avalanche Software", "Ritual Entertainment"]
first_released: "<=2005"
date_basis: "sourced limit: a prototype of the game of 8 December 2005"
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

# 25 to Life DBL texture

Textures of the game 25 to Life. They lie inside its `.dbl` files, and each file has a list with their names and sizes.

## How to recognise it

The file starts with the 8-byte number 48. At offset 24 is the number of blocks.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's `.dbl` files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DBL_DBLTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DBL_DBLTEX.java) and [`Plugin_DBL`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DBL.java)

## Samples

None recorded yet.

## Original software

- [25 to Life](https://archive.org/details/25toLife20051208), prototype of 8 December 2005, for the Xbox. Not checked that it has this format.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The file header has 32 bytes; the number of blocks is at offset 24 and the length of all blocks at 28. Then come the blocks. Each has a header of 64 bytes, with the length of its data at offset 4.

The data of a block starts with two 2-byte numbers: the number of entries, and the kind of list: 1 for folders, 0 for files. A folder list has a 4-byte place for each entry, counted from the start of the block's data. A file list goes on like this:

| Size | Meaning |
|---|---|
| 8 | 0 |
| 4 | number of source folders |
| 8 | 0 |
| 32 each | names of the source folders |
| 80 each | the entries |

| Offset in the entry | Size | Meaning |
|---|---|---|
| 0 | 4 | kind of pixels |
| 4 | 8 | not known, mostly 0 |
| 12 | 4 | place of the pixels, counted from the start of the block's data; 0 when the picture isn't in this file |
| 16 | 2 | width |
| 18 | 2 | height |
| 20 | 20 | not known |
| 40 | 32 | the end of the file name, filled up with zeroes |

| Kind | Pixels |
|---|---|
| 2 | 2 bytes: blue in bits 0 to 4, green in 5 to 9, red in 10 to 14, opacity in 15 |
| 8 | 4 bits |
| 9 | 8 bits |
| 28 | red, green, blue, opacity, one byte each |

The reader doubles the opacity, so 128 is the full value.

## Open questions and notes

- The reader's list of fields adds up to 72 bytes for an entry, and it skips 56 bytes after the place when the place is 0, which also gives 72. The table above follows the fields.
- The reader shows the kinds 8 and 9 in grey. Where their palettes are isn't known.
- This rests on one reader.

## Sources

- Date: [25 to Life, prototype](https://archive.org/details/25toLife20051208), 8 December 2005, on archive.org
- [`Viewer_DBL_DBLTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DBL_DBLTEX.java)
- [`Plugin_DBL`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DBL.java)
- [Wikipedia, "25 to Life"](https://en.wikipedia.org/wiki/25_to_Life): the makers
