---
id: psp-txg
name: "TXG, XGTL and CBG textures (PlayStation Portable)"
also_known_as: ["XGTL", "CBG"]
kinds: ["texture"]
extensions: ["txg"]
mime_types: []
platforms: ["PlayStation Portable"]
developers: ["Netchubiyori"]
first_released: "<=2013"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "original software"]
---

# TXG, XGTL and CBG textures (PlayStation Portable)

The pictures of the game Sakurasou no Pet na Kanojo on the PlayStation Portable. A TXG file is one texture. An XGTL file joins several of them to a larger picture, and a CBG file is a wrapper round an XGTL.

## How to recognise it

Begins with the text `TXG` and a zero byte, `XGTL`, or `CBG` and a zero byte.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Scarlet](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TXG.cs) (Windows) | converts all three to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Scarlet, [`TXG.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TXG.cs), [`XGTL.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/XGTL.cs) and [`CBG.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/CBG.cs): the only readers found

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched on 28 December 2026 for the game by its Japanese and English names. It has the books and the animated series, not the game.

## Related formats

None known.

## Technical specification

Numbers have 4 bytes, low byte first.

TXG:

| Offset | Meaning |
|---|---|
| 0x00 | `TXG` and zero |
| 0x04 | size of the file |
| 0x08 | where the picture data begins |
| 0x0C | size of the picture data |
| 0x10 | where the palette is, counted from the picture data |
| 0x14 | size of the palette, or 0 |
| 0x18 | where the pixels are, counted from the picture data |
| 0x1C | size of the pixels |
| 0x20 | format |
| 0x24 | not known, maybe 3 |
| 0x28 | width |
| 0x2C | height |

| Format | Pixels |
|---|---|
| 0 | 32 bits: red, green, blue, alpha, in the order of the graphics chip |
| 1 | 16 bits: from the top 5 of blue, 6 of green, 5 of red, in tiles |
| 4 | 8 bits with a palette of red, green, blue, alpha, in the order of the graphics chip |

The order of the graphics chip is blocks of 16 bytes by 8 rows.

XGTL: `XGTL`, size of the file, width, height, width and height of a piece, number of pieces across and down, where the first piece begins (from the start of the XGTL), size of a piece, and two numbers that aren't known. The pieces are complete TXG files one after the other, each row from left to right.

CBG: `CBG` and zero, a number that isn't known, where the XGTL begins, and five more numbers that aren't known.

## Open questions and notes

None recorded yet.

## Sources

- Date, maker: [Wikipedia: The Pet Girl of Sakurasou](https://en.wikipedia.org/wiki/The_Pet_Girl_of_Sakurasou)
- [`TXG.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/TXG.cs)
- [`XGTL.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/XGTL.cs)
- [`CBG.cs`](https://github.com/xdanieldzd/Scarlet/blob/8d9e9cd34f6563da4a0f9b8797c3a1dd35542a4c/Scarlet.IO.ImageFormats/CBG.cs)
