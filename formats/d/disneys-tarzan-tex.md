---
id: disneys-tarzan-tex
name: "Disney's Tarzan TEX textures"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows"]
developers: ["Eurocom Entertainment Software"]
first_released: "<=1999"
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

# Disney's Tarzan TEX textures

Textures of the game Disney's Tarzan. A file holds a group of pictures with 16 or 256 colours and all their palettes.

## How to recognise it

There is no signature. The first number is 5 and the second the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the files and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_TEX_8_IMAGE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_8_IMAGE.java) and [`Plugin_TEX_8`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_8.java)

## Samples

None recorded yet.

## Original software

- [Disney's Tarzan Action Game](https://archive.org/details/tarzanag_202211) (Windows, 1999)
- [Disneyn Tarzan](https://archive.org/details/image_20220227) (Windows, Finnish edition, 1999)

None of them was opened for this page.

## Related formats

- [Disney's Tarzan EGF picture](../t/tarzan-egf.md): large pictures of the same game

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 5 |
| 4 | 4 | length of the file |
| 8 | 2 | number of pictures |
| 10 | 2 | number of palettes |
| 12 | 4 | place of the pictures, less 12 |
| 16 | 4 | place of the palettes, less 16 |

**Palettes**, one after the other: the number of colours (4 bytes), then 2 bytes for each colour, with red in bits 0 to 4, green in 5 to 9, blue in 10 to 14 and opacity in 15.

**Pictures**, one after the other:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width in units of 2 bytes |
| 2 | 2 | height |
| 4 | 8 | not known; the second half is 0 |
| 12 | 1 | number of the palette; 255 for none |
| 13 | 1 | 0 for 4 bits, 1 for 8 bits |
| 14 | 2 | 0 |
| 16 | | the pixels |

So the real width is 4 times the number for 4-bit pictures and twice the number for 8-bit ones. The low half of a byte is the left pixel.

## Open questions and notes

- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tarzan_(video_game)>
- [`Viewer_TEX_8_IMAGE`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_TEX_8_IMAGE.java)
- [`Plugin_TEX_8`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_TEX_8.java)
- Maker: <https://en.wikipedia.org/wiki/Disney%27s_Tarzan_(video_game)>
