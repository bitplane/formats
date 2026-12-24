---
id: routes-pe-txx
name: "Routes PE TXX"
also_known_as: ["TXX"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["txx", "txx0"]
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
needs: ["date", "maker of the format", "a second reader"]
---

# Routes PE TXX

Pictures from the PlayStation 2 game Routes PE. A picture is cut into parts, and each part is packed on its own. It has 256 colours or 24 bits for each pixel. The reader files the game under the name Sting.

## How to recognise it

No signature is known. The first number is the size of the table, so it is a multiple of 16.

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

- [To Heart TPP (PlayStation 2)](../t/to-heart-tpp.md) and [To Heart 2 BM2](../t/to-heart-2-bm2.md): pictures of two more games that the reader files under Sting

## Technical specification

Numbers have the low byte first. The file begins with a table of 16 bytes for each part. The first number, divided by 16, is the number of parts.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | where the part starts |
| 4 | 4 | low 16 bits: width; a flag in the high bits (0x20000000) says that there are two columns |
| 8 | 4 | low 16 bits: height |
| 12 | 4 | packed size; highest bit: 24 bits for each pixel |

**Unpacked part.** With 24 bits it has red, green and blue for each pixel. The height is filled up to a multiple of 64. Otherwise it begins with a palette of 256 times red, green, blue and alpha, followed by one byte for each pixel. In the palette the entries 8 to 15 and 16 to 23 of every 32 have changed places.

**Packing.** LZSS with a window of 1,024 bytes filled with zeroes; writing starts at 0x3EE. A flag byte, lowest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3. Of the 12 bits for the place only the low 10 count.

## Open questions and notes

- The reader works out the number of columns from the number of parts and the flag. It says itself that it doesn't know all the flags.
- No other reader was found under this name in GARbro or Verviewer.

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `sting.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/sting.gd)
