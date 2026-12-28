---
id: hunex-mf
name: "huneX MF"
also_known_as: ["MF", "IMG"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["img"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["HuneX"]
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
needs: ["date", "specification", "second reader"]
---

# huneX MF

A container from the PlayStation 2 game Komorebi no Namikimichi. It also serves as the picture format: the first file in it is a short text, the others hold the parts of the picture. The reader files the game under the name huneX.

## How to recognise it

The container begins with `MF`. The text in a picture has `IMG`, `STD`, `0`, `1` or `2` on its first line.

## Versions and variants

The game also has simple pictures with the ending `.img`, with one head and one palette.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd) (GDScript) | unpacks the container and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `huneX.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd), and [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd) for the packing

## Samples

None recorded yet.

## Original software

The game itself.

## Related formats

- [huneX HEP](../h/hunex-hep.md): another picture that the reader files under huneX, with the same `LZSS` blocks

## Technical specification

Numbers have the low byte first.

**`MF` container**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `MF` |
| 4 | 4 | number of files |
| 8 | 4 | where the data starts |
| 16 | 16 each | entries: packed size, start (counted from the start of the container), packed or not, size |

A packed file has a head of 16 bytes with `LZSS` and the unpacked size at 8. The window has 4,096 bytes, and writing starts at 0xFEE. A flag byte, lowest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3.

**Picture.** The second line of the text in the first file gives width and height, with a comma between them. Each of the other files has the number of pictures at 4 and then their heads, from 28 on, of 32 bytes each. A head holds five numbers of 4 bytes:

| Number | Meaning |
|---|---|
| 1 | 0x13: one byte for each pixel; 0x14: 4 bits |
| 2 | width |
| 3 | height |
| 4 | where the palette starts |
| 5 | where the pixels start |

**Picture with the ending `.img`.** The same code for the kind at 12, the width (2 bytes) at 16, the height (2 bytes) at 20, the palette from 32, then the pixels.

The palettes have red, green, blue and alpha for each colour. In one of 256 colours the entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

## Open questions and notes

- The reader guesses how the parts lie next to each other. The place may be in the text or in a part of the heads that it skips.
- No other reader was found under this name in GARbro or Verviewer.
- Wikipedia lists Komorebi no Namikimichi among the games of HuneX
- Still to find: how the parts are arranged

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `huneX.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd)
- [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd)
- Maker: [Wikipedia: HuneX](https://en.wikipedia.org/wiki/HuneX)
