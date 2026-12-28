---
id: riddick-xtc-texture
name: "The Chronicles of Riddick XTC texture"
also_known_as: ["XTC", "MOS DATAFILE2.0"]
kinds: ["texture"]
extensions: ["xtc"]
mime_types: []
platforms: ["Windows"]
developers: ["Starbreeze Studios"]
first_released: "<=2004"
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

# The Chronicles of Riddick XTC texture

Textures of the game The Chronicles of Riddick: Escape from Butcher Bay by Starbreeze. An archive (`.xtc`) holds many of them.

## How to recognise it

The archive starts with `MOS DATAFILE2.0`. A texture has no signature; each of its sizes starts with 768.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_XWC_MOS_XTCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_XWC_MOS_XTCTEX.java) and [`Plugin_XWC_MOS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_XWC_MOS.java)

## Samples

None recorded yet.

## Original software

- [The Chronicles of Riddick: Escape from Butcher Bay, demo](https://archive.org/details/riddick_demo_en) (Vivendi Universal Games, 2004, Windows)
- [The Chronicles of Riddick: Escape from Butcher Bay](https://archive.org/details/the-chronicles-of-riddick-escape-from-butcher-bay) (2004): the whole game

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, the low byte first.

**Archive.** The place of the first folder is at 24. A folder has 48 bytes: its name (24 bytes, filled up with zeroes), the place of the next folder, 0, the place of its entries, an unknown number, the number of entries, and 0. The way to the textures goes over `IMAGELIST` and `DIRECTORYHEADER` to `IMAGEDIRECTORY4`, or over `TEXTURES` to `IMAGEDIRECTORY5`.

An entry has −1, 0, the length of the name, the name (filled up to a multiple of 4), in `IMAGEDIRECTORY5` another 0, the number of sizes, 28 unknown bytes, the places in the file and 18 unknown bytes. `IMAGEDIRECTORY4` has a place for each size, `IMAGEDIRECTORY5` only one.

**Size of a texture:**

| Offset | Meaning |
|---|---|
| 0 | 768 |
| 4 | 20,480, not known |
| 8 | length of the pixels |
| 12 | width |
| 16 | height |
| 20 | 2,048 for DXT blocks, 64 for plain pixels |
| 24 | 0 |
| 28 | the pixels; or with 2,048 another header of 16 bytes and then the blocks |

The other header starts with the kind: 0 for DXT1, 2 for DXT3, 4 for DXT5. Plain pixels are red, green, blue, opacity.

The number at 20 can also be 0 or 4, for DXT1 and DXT5 without the other header, or 2, 8,192 or 262,144 for pixels of 8 bits. The reader has no palette for them.

## Open questions and notes

- If the number at 20 is 2,048 but the length is width × height × 4, the reader takes plain pixels that start at 28 and ignores their opacity. If the other header doesn't start with 0, 2 or 4, it takes DXT1 blocks that start at 28. So the meaning of the numbers isn't sure.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Chronicles_of_Riddick:_Escape_from_Butcher_Bay>
- [`Viewer_XWC_MOS_XTCTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_XWC_MOS_XTCTEX.java)
- [`Plugin_XWC_MOS`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_XWC_MOS.java)
