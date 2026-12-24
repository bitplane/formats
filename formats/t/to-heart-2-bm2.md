---
id: to-heart-2-bm2
name: "To Heart 2 BM2"
also_known_as: ["BM2"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bm2"]
mime_types: []
platforms: ["PlayStation 2"]
developers: []
first_released: "<=2004"
date_basis: "sourced limit: [Wikipedia, To Heart 2](https://en.wikipedia.org/wiki/To_Heart_2): the PlayStation 2 game came out on 28 December 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["exact date", "maker of the format", "a second reader"]
---

# To Heart 2 BM2

Pictures from the PlayStation 2 game To Heart 2. They are bitmaps as in Windows, with small changes that suit the console: red and blue have changed places, and a palette is in the order of the graphics chip.

## How to recognise it

The head has the fields of a Windows bitmap at the usual places, but the palette or the pixels start at 64.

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

- [BMP](../b/bmp.md): the format of Windows it comes from
- [Routes PE TXX](../r/routes-pe-txx.md) and [To Heart TPP (PlayStation 2)](../t/to-heart-tpp.md): pictures of two more games that the reader files under Sting

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 10 | 2 | where the pixels start |
| 0x12 | 4 | width |
| 0x16 | 4 | height; it may be negative |
| 0x1C | 2 | bits for each pixel: 8, 24 or 32 |
| 0x40 | | palette with 8 bits, else the pixels |

With 8 bits the palette has 256 times red, green, blue and alpha, where Windows has blue first. The entries 8 to 15 and 16 to 23 of every 32 have changed places. The rows are then read from the top.

With 24 and 32 bits red comes first, too. Each row is filled up to a multiple of 4 bytes. For these the reader writes the rows in the opposite order into a bitmap whose rows go from the bottom up.

## Open questions and notes

- The container is `TH2DATA.000` with the names and places, and `TH2DATA.001` with the data.
- No other reader was found under this name in GARbro or Verviewer.

## Sources

- [PS2 Visual Novel Tool, `sting.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/sting.gd)
