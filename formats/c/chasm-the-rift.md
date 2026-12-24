---
id: chasm-the-rift
name: "Chasm: The Rift sprites and floor tiles"
also_known_as: ["floors.xx"]
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: ["obj"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Action Forms"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# Chasm: The Rift sprites and floor tiles

The sprites and floor pictures of the game Chasm: The Rift for DOS and Windows. Its `.cel` pictures are ordinary [Animator CEL](../a/animator-pic-cel.md) files.

## How to recognise it

There is no signature. A file with floor pictures is called `floors.` with two characters after it, and has 64 + 64 × 5,504 = 352,320 bytes.

## Versions and variants

| File | Content |
|---|---|
| `.obj` | a sprite with one or more frames |
| `floors.xx` | 64 floor pictures |
| `CHASM2.PAL` | the 256 colours for both |

## What opens it

| Program | What it does |
|---|---|
| [PanzerChasm](https://github.com/Panzerschrek/Chasm-Reverse) (open source) | shows them in the game |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [format sprajtov.txt](https://github.com/Panzerschrek/Chasm-Reverse/blob/f3a80d70ecde2e76ee07384fd47f889bd60e9615/docs/format%20sprajtov.txt), the sprites (in Russian)
- [floors.xx format.txt](https://github.com/Panzerschrek/Chasm-Reverse/blob/f3a80d70ecde2e76ee07384fd47f889bd60e9615/docs/floors.xx%20format.txt), the floors (in Russian)
- [images.hpp](https://github.com/Panzerschrek/Chasm-Reverse/blob/f3a80d70ecde2e76ee07384fd47f889bd60e9615/src/images.hpp), the reader of the `.cel` files
- [README](https://github.com/Panzerschrek/Chasm-Reverse/blob/f3a80d70ecde2e76ee07384fd47f889bd60e9615/README.md), on the game

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Animator PIC/CEL](../a/animator-pic-cel.md): the game's other pictures

## Technical specification

From the notes of the PanzerChasm project. No second reader was found. Numbers are little-endian. A pixel is one byte, a number in the colour list.

**Sprite:** the number of frames (2 bytes). Each frame has its width, its height and an unknown number (2 bytes each), then the pixels, column by column.

**Floors:** 64 bytes that seem to be flags, one per picture. Then 64 pictures of 5,504 bytes each:

| Bytes | Content |
|---|---|
| 4,096 | 64 × 64 pixels |
| 1,024 | the same at 32 × 32 |
| 256 | 16 × 16 |
| 64 | 8 × 8 |
| 64 | not known |

**Colours:** `CHASM2.PAL` has 768 bytes: 256 times red, green and blue, each from 0 to 63.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [format sprajtov.txt](https://github.com/Panzerschrek/Chasm-Reverse/blob/f3a80d70ecde2e76ee07384fd47f889bd60e9615/docs/format%20sprajtov.txt)
- [floors.xx format.txt](https://github.com/Panzerschrek/Chasm-Reverse/blob/f3a80d70ecde2e76ee07384fd47f889bd60e9615/docs/floors.xx%20format.txt)
- [images.hpp](https://github.com/Panzerschrek/Chasm-Reverse/blob/f3a80d70ecde2e76ee07384fd47f889bd60e9615/src/images.hpp)
- [README](https://github.com/Panzerschrek/Chasm-Reverse/blob/f3a80d70ecde2e76ee07384fd47f889bd60e9615/README.md)
