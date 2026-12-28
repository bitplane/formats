---
id: digimix-cpx
name: "Digimix CPX"
also_known_as: ["CPX"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Sega", "3D Ages"]
first_released: "<=2004"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader"]
---

# Digimix CPX

Packed pictures from the PlayStation 2 game Sega Ages 2500 Series Vol. 12: Puyo Puyo Tsuu Perfect Set. They lie one after another in files such as `IMAGE_MD.BIN`. Their size isn't in the picture: it is in a table inside the program.

## How to recognise it

Each picture begins with `CPXa0100`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/digimix.gd) (GDScript) | unpacks the pictures and converts them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `digimix.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/digimix.gd)

## Samples

None recorded yet.

## Original software

- [Sega Ages 2500 Series Vol. 12: Puyo Puyo Tsuu Perfect Set](https://archive.org/details/slpm62400), 2004, PlayStation 2, Japanese disc

## Related formats

None known.

## Technical specification

Numbers have the low byte first. `CPXa0100` is followed by the unpacked size (4 bytes). The packed data starts at 16. Each step begins with a control byte:

| Control byte | Meaning |
|---|---|
| 0 | end |
| 0x01 to 0x0F | copy low half + 2 bytes; the distance back is the next byte |
| 0x10 to 0x1F | copy low half + 2 bytes; the distance is in the next two bytes |
| 0x20 to 0x2F | copy; the length is the low half (high 4 bits) and the next byte (low 8 bits); then one byte with the distance |
| 0x30 to 0x3F | as 0x20, with two bytes for the distance |
| 0x40 to 0x5F | as many plain bytes as the low 5 bits say |
| 0x60 to 0x7F | plain bytes; the number is the low 5 bits (high part) and the next byte (low 8 bits) |
| 0x80 to 0xFF | bits 4 to 6: number of plain bytes that follow; then copy low half + 2 bytes, with the distance in the next byte |

The result has one byte for each pixel, in the mixed order that the graphics chip of the PlayStation 2 uses when a picture of 8 bits is sent to it as one of 32 bits. The palettes are separate, 1,024 bytes each: red, green, blue and alpha for every colour. The entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

## Open questions and notes

- No other reader was found under this name in GARbro or Verviewer.
- The reader calls the format Digimix. What the name stands for is not known

## Sources

- Date: [the disc](https://archive.org/details/slpm62400), 24 May 2004. The item also names the makers
- [PS2 Visual Novel Tool, `digimix.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/digimix.gd)
