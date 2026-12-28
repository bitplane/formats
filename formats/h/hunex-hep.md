---
id: hunex-hep
name: "huneX HEP"
also_known_as: ["HFU2"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: []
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
needs: ["date", "extension", "second reader"]
---

# huneX HEP

Pictures made of parts from PlayStation 2 visual novels, such as Wind: A Breath of Heart, Mizuiro and Thread Colors. The reader files the games under the name huneX. The file says where each part belongs on the screen.

## How to recognise it

Each part begins with `HEP`. The containers begin with `HFU2` or `PACK`, packed files in them with `LZSS`.

## Versions and variants

In Mizuiro and Thread Colors the parts have no table of places, and the palette is in plain order. Canaria has pictures without any head: 640 by 448 pixels with one byte or half a byte each, then the palette.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd) (GDScript) | unpacks the containers and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `huneX.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd), and [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd) for the packing

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [Black Jack HTD](../b/black-jack-htd.md): pictures in another container that begins with `PACK`, also with `LZSS` blocks
- [huneX M2D and MGrp](../h/hunex-m2d.md), [huneX MF](../h/hunex-mf.md) and [huneX 1tex](../h/hunex-1tex.md): other pictures that the reader files under huneX

## Technical specification

Numbers have the low byte first.

**Part**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 3 | `HEP` |
| 4 | 4 | size of this part, counted from its start |
| 0x10 | 4 | 0x10: one byte for each pixel; 0x20: 4 bits, left pixel in the low half |
| 0x14 | 4 | width |
| 0x18 | 4 | height |
| 0x20 | | pixels, then the palette: 256 or 16 colours of red, green, blue, alpha |

In a palette of 256 colours the entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

**Places.** Behind each part follow 192 bytes with 48 numbers in floating point, in groups of four, and then 16 bytes. The first two numbers are the place of the part from the left and from the top. −1 means that the parts have no places. The largest numbers of all groups give the size of the whole picture. The next part starts 208 bytes after the end of the one before.

**`HFU2` container.** The number of files at 4 and the start of the data at 8. The entries start at 16 and take 16 bytes: start (counted from the start of the data), packed size, unpacked size, check sum.

**`PACK` container.** The number of files at 4, the start of the data at 8, the kind at 12. The entries start at 16 and take 8 bytes: start and size. Kind 2 means that the data is one packed file.

**Packing.** `LZSS`, the packed size at 4, the unpacked size at 8, and the data from 16. The window has 4,096 bytes, and writing starts at 0xFEE. A flag byte, lowest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3.

## Open questions and notes

- The first of the 16 bytes behind the places holds a number that the reader uses to choose how the parts are put together. The values 2 and 6 are known to it.
- No other reader was found under this name in GARbro or Verviewer.
- Wikipedia lists Wind: A Breath of Heart, Mizuiro and Thread Colors among the games of HuneX

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `huneX.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/huneX.gd)
- [`comFuncs.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/comFuncs.gd)
- Maker: [Wikipedia: HuneX](https://en.wikipedia.org/wiki/HuneX)
