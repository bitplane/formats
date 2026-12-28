---
id: turok-dinosaur-hunter-texture
name: "Turok: Dinosaur Hunter texture (Windows)"
also_known_as: []
kinds: ["texture"]
extensions: ["dat"]
mime_types: []
platforms: ["Windows"]
developers: ["Iguana Entertainment"]
first_released: "<=1997"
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

# Turok: Dinosaur Hunter texture (Windows)

Textures of the Windows version of the game Turok: Dinosaur Hunter, with 16 bits per pixel. A texture can have several pictures.

## How to recognise it

The first three numbers are 3, 24 and 48, and the number at 16 is the length of the file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Game Extractor](https://github.com/wattostudios/GameExtractor) | opens the archives and shows the textures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Game Extractor: [`Viewer_DAT_98_DATTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_98_DATTEX.java) and [`Plugin_DAT_98`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_98.java)

## Samples

None recorded yet.

## Original software

- [Turok: Dinosaur Hunter, demo](https://archive.org/details/TUROK_201402): for Windows
- [Turok: Dinosaur Hunter, German edition](https://archive.org/details/turok-dinosaur-hunter-windows-german): disc image
- [Turok: Dinosaur Hunter, Europe](https://archive.org/details/turokdinosaurhuntereurope)

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 12 | 3, 24 and 48 |
| 12 | 4 | length of the file, less 8 or less 48 |
| 16 | 4 | length of the file |
| 20 | 8 | 0 and an unknown number |
| 28 | 2 | 255 if the bottom row comes first, else 0 |
| 30 | 6 | not known |
| 36 | 2 | width of the picture without its filling |
| 38 | 2 | height |
| 40 | 1 | kind of pixels |
| 41 | 3 | not known |
| 44 | 2 | width of the stored rows |
| 46 | 2 | 0 |
| 48 | 4 | number of pictures |
| 52 | | for each picture: its place, counted from 48, and 8 more bytes |

| Kind | Pixels, 2 bytes each |
|---|---|
| 0 | red in bits 0 to 4, green in 5 to 9, blue in 10 to 14 |
| 1 | blue in bits 0 to 4, green in 5 to 9, red in 10 to 14, opacity in 15 |
| 2 | green in bits 0 to 3, red in 4 to 7, opacity in 8 to 11, blue in 12 to 15 |

## Open questions and notes

- The reader calls the pictures "mipmaps" (smaller sizes) but gives all of them the same size and shows them as an animation.
- It uses the width of the stored rows and doesn't cut off the filling.
- This rests on one reader.

## Sources

- Date: <https://en.wikipedia.org/wiki/Turok:_Dinosaur_Hunter>
- [`Viewer_DAT_98_DATTEX`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/viewer/Viewer_DAT_98_DATTEX.java)
- [`Plugin_DAT_98`](https://github.com/wattostudios/GameExtractor/blob/1d3201e2fff3ba3a7fd0f72b12cb9d0738a89e6a/src/org/watto/ge/plugin/archive/Plugin_DAT_98.java)
- Date and maker: <https://en.wikipedia.org/wiki/Turok:_Dinosaur_Hunter>
