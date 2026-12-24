---
id: to-heart-tpp
name: "To Heart TPP (PlayStation 2)"
also_known_as: ["TPP"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["tpp"]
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
needs: ["date", "maker of the format", "how the parts are arranged", "a second reader"]
---

# To Heart TPP (PlayStation 2)

Pictures from the PlayStation 2 game To Heart. A picture is made of parts whose sides are powers of two. It has 16 or 256 colours, or 32 bits for each pixel. The reader files the game under the name Sting.

## How to recognise it

No signature is known. A name of up to 8 letters stands at offset 4 after unpacking.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/sting.gd) (GDScript) | unpacks the container of the game and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `sting.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/sting.gd)

## Samples

None recorded yet.

## Original software

The game itself.

## Related formats

- [Routes PE TXX](../r/routes-pe-txx.md) and [To Heart 2 BM2](../t/to-heart-2-bm2.md): pictures of two more games that the reader files under Sting

## Technical specification

Numbers have the low byte first.

**Packing.** The unpacked size (4 bytes), a flag (4), the packed size (4), then the data. Each step begins with a control byte:

| Control byte | Meaning |
|---|---|
| 0 | end |
| 0x01 to 0x7F | this many plain bytes follow |
| 0x80 to 0xFF | copy low 6 bits + 3 bytes; the distance back is bit 6 (high part) and the next byte, plus 1 |

**Unpacked picture.** The number of parts (4 bytes), the name (8), and from 16 a head of 32 bytes for each part:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | where the palette starts; 0 means 32 bits for each pixel |
| 4 | 4 | where the pixels start |
| 0x16 | 2 | bits 6 to 9: width, bits 10 to 13: height, both as powers of two |

Palette and pixels each have a head of 32 bytes of their own before the data. If the byte at 16 in the head of the palette is 4, there are 16 colours and 4 bits for each pixel, with the left pixel in the low half. Otherwise there are 256 colours and one byte for each pixel, and in the palette the entries 8 to 15 and 16 to 23 of every 32 have changed places. The colours are red, green, blue and alpha.

## Open questions and notes

- The file doesn't seem to say how the parts are arranged. The reader has a list of rows and columns by folder and name.
- The reader divides alpha by 127, so 127 is solid for it. In other games of the console it is 128.
- No other reader was found under this name in GARbro or Verviewer.

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `sting.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/sting.gd)
