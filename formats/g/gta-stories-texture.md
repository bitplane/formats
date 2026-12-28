---
id: gta-stories-texture
name: "Grand Theft Auto Stories texture archive"
also_known_as: ["xet"]
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["PlayStation Portable"]
developers: ["Rockstar Leeds"]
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

# Grand Theft Auto Stories texture archive

Textures of the game Grand Theft Auto: Liberty City Stories for the PlayStation Portable. The larger games of the series used [RenderWare TXD](../r/renderware-txd.md) files at that time.

## How to recognise it

The file starts with `xet` and a zero, "tex" read backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TEX_XET_TEXTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_XET_TEXTEX.java) and [`Plugin_TEX_XET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_XET.java)

## Samples

None recorded yet.

## Original software

- [Grand Theft Auto: Liberty City Stories](https://archive.org/details/grand_theft_auto_-_liberty_city_stories_freeroms): for the PlayStation Portable, disc image (1,255,243,776 bytes)

The files are not visible in the file lists.

## Related formats

None known.

## Technical specification

Numbers have the low byte first. The header has 56 bytes: `xet` and a zero, 0, the length of the file, and more numbers that aren't known.

Then come entries of two sorts. If the first number (4 bytes) is 0, the entry has 16 bytes and describes the pixels of a texture. Else it has 84 bytes and gives a texture its name:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | place of the entry with the pixels |
| 4 | 12 | not known |
| 16 | 64 | name, filled up with zeroes |
| 80 | 4 | not known, 1 |

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 0 |
| 4 | 4 | place of the pixels |
| 8 | 2 | not known; perhaps the bytes of a row |
| 10 | 1 | width, as a power of 2 |
| 11 | 1 | height, as a power of 2 |
| 12 | 1 | bits per pixel: 4, 8 or 32 |
| 13 | 3 | not known; perhaps the number of sizes comes first |

The pixels lie in blocks as the PlayStation Portable wants them: a block is 16 bytes wide and 8 rows high. In 4-bit pictures the low half of a byte comes first. The palette is at the end of the data of the texture: 16 or 256 colours of red, green, blue and opacity. At the end of the file is a list of places that has to be corrected when the file is loaded, with 8 bytes and 20 more for each texture.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Grand_Theft_Auto:_Liberty_City_Stories>
- [`Viewer_TEX_XET_TEXTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_XET_TEXTEX.java)
- [`Plugin_TEX_XET`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_XET.java)
