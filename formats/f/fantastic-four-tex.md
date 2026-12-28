---
id: fantastic-four-tex
name: "Fantastic Four TEX texture"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["7 Studios"]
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
needs: ["date", "specification"]
---

# Fantastic Four TEX texture

Textures of the games Fantastic 4 and The Sopranos: Road to Respect, with a palette or in full colour.

## How to recognise it

The first number is 101, and the second is the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the game's archives and shows these pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TEX2_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX2_TEX.java)

## Samples

- [data_x1.fs.zip](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/file/485_data_x1.fs.zip), from a [thread at XeNTaX](https://github.com/XeNTaXBackup/XeNTaXBackup.github.io/blob/2c6074a1bcb085e77f527fcf620620a4ee1e76da/markdown/GRAF%20for%20Fantastic%20Four_1610.md): from an archive of Fantastic 4. It was not opened for this page.

## Original software

- [Fantastic 4](https://archive.org/details/Fantastic4May142005prototype) (PlayStation 2, a prototype of 2005). Its page says it is almost the same as the American game. It was not opened for this page.

The Sopranos: Road to Respect was not found.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 101 |
| 4 | 4 | length of the file |
| 8 | 4 | 44, the place of the name |
| 12 | 4 | not known |
| 16 | 4 | 0 |
| 20 | 2 | width |
| 22 | 2 | height |
| 24 | 12 | not known |
| 36 | 4 | place of the pixels, 128 |
| 40 | 4 | place of the palette; 0 if there is none |
| 44 | 84 | name |

Without a palette, the pixels are red, green, blue and opacity. With a palette they are one byte each, and up to 256 colours of red, green, blue and opacity follow right after them. In each group of 32 colours, 8 to 15 and 16 to 23 have changed places. The bottom row comes first in this kind. The opacity goes to 128 and has to be doubled.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Fantastic_Four_(2005_video_game)>
- [`Viewer_TEX2_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX2_TEX.java)
- Maker: <https://en.wikipedia.org/wiki/Fantastic_Four_(2005_video_game)> and <https://en.wikipedia.org/wiki/The_Sopranos:_Road_to_Respect>
