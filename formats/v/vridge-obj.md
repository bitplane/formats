---
id: vridge-obj
name: "Vridge OBJ"
also_known_as: ["OBJ"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2005"
date_basis: "sourced limit: [Wikipedia, Futakoi Alternative](https://en.wikipedia.org/wiki/Futakoi_Alternative): the PlayStation 2 game, one of those with this format, came out on 23 June 2005"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "extension", "developer", "second reader"]
---

# Vridge OBJ

Pictures of PlayStation 2 visual novels, such as Shuffle! On the Stage, Shakugan no Shana, Futakoi Alternative, Shine and Nogizaka Haruka no Himitsu. The reader files the games under the name Vridge. Each picture is cut into sections that are packed one by one.

## How to recognise it

No signature is known. In some files `MAP` stands at 0x400.

## Versions and variants

The place of the table differs between the games:

| Games | Table | Pixels |
|---|---|---|
| Shakugan no Shana, Nogizaka Haruka, Gakuen Utopia | 0x1800 | 256 colours |
| Shine, Guardian Angel | 0 | 16 bits, without a palette |
| Guardian Angel, files that start with `BU_` | 0x400 | 256 colours |
| the others | 0x800 | 256 colours |

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/vridge.gd) (GDScript) | converts to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `vridge.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/vridge.gd), and [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd) for the packing and the 16-bit colours

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [Alpha Unit NBP](../a/alpha-unit-nbp.md): the picture format of the first Futakoi game

## Technical specification

Numbers have the low byte first. The file begins with the palette, if there is one: 256 times red, green, blue and alpha. The entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

If `MAP` stands at 0x400, the width is at 0x41C and the height at 0x41E (2 bytes each). Otherwise the file doesn't say its size. The reader takes 640 by 448 pixels; 512 by 448 for files of Shuffle! that start with `SG`; and 512 by 512 for the `BU_` files of Guardian Angel.

**Table.** The number of sections (4 bytes, at most 32), then the start of each section, counted from the start of the table. One more number after the last gives the end.

**Section.** The unpacked size (4 bytes), then LZSS: a window of 4,096 bytes filled with zeroes, and writing starts at 0xFEE. A flag byte, lowest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3.

The sections together give the pixels, from the top row down: one byte each, or 2 bytes with 5 bits each for red (lowest), green and blue, and the top bit for solid.

## Open questions and notes

- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- [PS2 Visual Novel Tool, `vridge.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/vridge.gd)
- [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd)
