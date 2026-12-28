---
id: motogp-urt-tex
name: "MotoGP: Ultimate Racing Technology TEX texture"
also_known_as: []
kinds: ["texture"]
extensions: ["tex"]
mime_types: []
platforms: ["Windows", "Xbox"]
developers: ["Climax Brighton"]
first_released: "<=2002"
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

# MotoGP: Ultimate Racing Technology TEX texture

Textures of the three racing games MotoGP: Ultimate Racing Technology. Windows and Xbox have different headers.

## How to recognise it

There is no signature. In an Xbox file the first two numbers are 1 and 4, and the number at 4 plus 20 is the length of the file.

## Versions and variants

- **Windows:** 8 bytes of header; four kinds of pixels.
- **Xbox:** 20 bytes of header; two kinds of pixels.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | shows the textures of the three games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_ARK_2_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARK_2_TEX.java)

## Samples

None recorded yet.

## Original software

The pictures lie inside the `.ark` archives of the games.

- [MotoGP: Ultimate Racing Technology](https://archive.org/details/moto-gp_202403), Windows, 2002, disc with `pcdata/bikes/bikes.ark` (14,775,912 bytes) and `frontend.ark`
- [MotoGP: Ultimate Racing Technology 2](https://archive.org/details/MotoGP_Ultimate_Racing_Technology_2_Win98_2004_Eng), Windows
- [MotoGP: Ultimate Racing Technology 2](https://archive.org/details/motogp-2-pc), Windows
- [MotoGP: Ultimate Racing Technology 3, demo](https://archive.org/details/MotoGP3_20140425), Windows, 2005
- [MotoGP: Ultimate Racing Technology 3](https://archive.org/details/motogp-3-pc), Windows, 2005, disc with `pcdata/frontend.ark`

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

**Windows:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 0 |
| 1 | 1 | 0 or 3, not known |
| 2 | 1 | kind of pixels |
| 3 | 1 | number of sizes |
| 4 | 2 | width |
| 6 | 2 | height |
| 8 | | the pixels |

| Kind | Pixels |
|---|---|
| 1 | DXT1 |
| 2 | DXT5 |
| 4 | a zero byte, 256 colours of red, green, blue, opacity, then one byte for each pixel |
| 10 | red, green, blue, opacity |

**Xbox:**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | 1 |
| 2 | 2 | 4 |
| 4 | 4 | length of the file, less 20 |
| 8 | 4 | 0 |
| 12 | 1 | not known |
| 13 | 1 | low 4 bits: 12 for DXT1, 15 for DXT5 |
| 14 | 1 | upper 4 bits: width, as a power of 2 |
| 15 | 1 | low 4 bits: height, as a power of 2 |
| 16 | 4 | not known |
| 20 | | the blocks |

## Open questions and notes

- This rests on one reader.

## Sources

- Maker: [Wikipedia: MotoGP: Ultimate Racing Technology](https://en.wikipedia.org/wiki/MotoGP:_Ultimate_Racing_Technology)
- Date: <https://en.wikipedia.org/wiki/MotoGP:_Ultimate_Racing_Technology>
- [`Viewer_ARK_2_TEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_ARK_2_TEX.java)
