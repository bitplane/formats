---
id: tose-p2ig
name: "Tose P2IG"
also_known_as: ["P2IG", "P2I"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2008"
date_basis: "sourced limit: [Wikipedia, Princess Maker 5](https://en.wikipedia.org/wiki/Princess_Maker_5): the PlayStation 2 version of this game came out in 2008"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "extension", "second reader"]
---

# Tose P2IG

Pictures from the PlayStation 2 games Canvas 2: Akaneiro no Palette, Princess Maker 5 and Natural 2: Duo. The reader files the games under the name Tose. The sides of a picture are powers of two.

## How to recognise it

The file begins with `P2IG`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/tose.gd) (GDScript) | converts the pictures; it can also find them in any file by their signature |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `tose.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/tose.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [TIM2](../t/tim2.md): Sony's own picture format for the console

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `P2IG` |
| 0x0C | 2 | 0x0E: the pixels are in mixed order |
| 0x10 | 8 | name in Shift JIS |
| 0x20 | 2 | width as a power of two |
| 0x22 | 2 | height as a power of two |
| 0x24 | 1 | kind |
| 0x40 | 4 | where the palette starts |
| 0x44 | 4 | size of the palette in bytes |
| 0x48 | 4 | where the pixels start |
| 0x4C | 4 | size of the pixels in bytes |

| Kind | Pixels |
|---|---|
| 0 | red, green, blue, alpha |
| 0x13 | one byte, with a palette of 256 colours |
| 0x14 | 4 bits, with a palette of 16 colours; left pixel in the low half |

The mixed order is the one that the graphics chip of the PlayStation 2 uses when a picture of 8 bits is sent to it as one of 32 bits. The reader uses it only for kind 0x13.

The palette has red, green, blue and alpha for each colour. In a palette of 256 colours the entries 8 to 15 and 16 to 23 of every 32 have changed places. An alpha of 128 is solid.

## Open questions and notes

- In Canvas 2 the names and places of the pictures are in a table inside the program. One of them has only a palette.
- Another container of Canvas 2 begins with `Wpbb`: the number of files at 4, then the start and the size of each from 8.
- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- [PS2 Visual Novel Tool, `tose.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/tose.gd)
