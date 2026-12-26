---
id: zero-system-tex
name: "Zero System TEX and EXT"
also_known_as: ["TEX", "EXT", "PAC", "LZS"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["tex", "ext", "pac"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "second reader"]
---

# Zero System TEX and EXT

Pictures of PlayStation 2 visual novels: 3LDK, Double Wish, Tenohira wo Taiyou ni, Final Approach and others. The reader files the games under the name Zero System. A `.tex` file is a bundle of pictures with names that end in `.ext`.

## How to recognise it

The bundle begins with `TEX`, the container of the game with `PAC`, a packed file with `LZS`. The picture itself has no signature that the reader checks.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/zeroSystem.gd) (GDScript) | unpacks the containers and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `zeroSystem.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/zeroSystem.gd), and [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd) for the packing

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [TIM2](../t/tim2.md): used for most pictures in the same games

## Technical specification

Numbers have the low byte first.

**Picture.** The kind is at 4 (4 bytes):

| Kind | Pixels | Palette | Width and height | Pixels start |
|---|---|---|---|---|
| 3 | red, green, blue, alpha | none | at 0x10 and 0x12 | 0x14 |
| 8 | 4 bits, left pixel in the low half | 16 colours at 0x14 | at 0x5C and 0x5E | 0x60 |
| 9 | one byte | 256 colours at 0x14 | at 0x41C and 0x41E | 0x420 |

Width and height take 2 bytes each. The palettes have red, green, blue and alpha in plain order. An alpha of 128 is solid. In kind 3 the size of the data is at 8.

**`TEX` bundle.** The place of the table of names is at 12. That table begins with the number of pictures. The entries start at 20: start and size, 4 bytes each.

**`PAC` container.** The place of the table of names at 4, the number of files at 8, and from 12 the start and the size of each. A name takes 64 bytes.

**Packing.** `LZS`, the unpacked size at 4, then the data from 8: LZSS with a window of 4,096 bytes, where writing starts at 0xFEE. A flag byte, lowest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3.

## Open questions and notes

- For the files of the `PAC` container the reader fills the window with 0x20, for loose `.tex` files with zeroes. It isn't clear whether that matters.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `zeroSystem.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/zeroSystem.gd)
- [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd)
