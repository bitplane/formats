---
id: kingdom-hearts-2-imgd
name: "IMGD picture (Kingdom Hearts II)"
also_known_as: ["IMGZ", "FAC"]
kinds: ["texture"]
extensions: ["imd", "imz", "fac"]
mime_types: []
platforms: ["PlayStation 2"]
developers: ["Square Enix"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the game"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# IMGD picture (Kingdom Hearts II)

The flat pictures of Kingdom Hearts II, such as menus. The header holds the numbers for the graphics chip of the PlayStation 2, much as in TIM2. Several pictures can stand in one file, either as `IMGZ` or simply one after the other (`.fac`).

## How to recognise it

Begins with the text `IMGD`, or `IMGZ` for a package.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [khkh_xldM](https://github.com/krokettenkoal/khkh_xldM) | shows the files of the game |
| [OpenKh](https://github.com/OpenKH/OpenKh) (Windows) | shows and converts the pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- khkh_xldM, [`ParseIMGD.cs`](https://github.com/krokettenkoal/khkh_xldM/blob/e545017f81fe0e928dc5b6e2ff0ce910205104a7/khiiMapv/ParseIMGD.cs)
- [OpenKh: Kingdom Hearts II, Image](https://openkh.dev/kh2/file/type/image.html)
- OpenKh, [`Imgd.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Kh2/Imgd.cs) and [`Imgz.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Kh2/Imgz.cs): the reader

## Samples

None recorded yet.

## Original software

- [Kingdom Hearts II, Japanese edition](https://archive.org/details/kingdom-hearts-ii-japan-rom), December 2005, for the PlayStation 2; image of the disc
- [Kingdom Hearts II, American edition](https://archive.org/details/kingdom-hearts-ii-ps2-classics-slus-21005), 2006, for the PlayStation 2

None of them was opened for this page.

## Related formats

- [TIM2](../t/tim2.md): the usual picture file of this console

## Technical specification

The low byte comes first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `IMGD` |
| 0x04 | 4 | version, 0x100 |
| 0x08 | 4 | place of the pixels |
| 0x0C | 4 | size of the pixels |
| 0x10 | 4 | place of the palette |
| 0x14 | 4 | size of the palette |
| 0x18 | 4 | −1 |
| 0x1C | 2 | width |
| 0x1E | 2 | height |
| 0x20 | 2 | power of two that holds the width: 7 for 128 |
| 0x22 | 2 | the same for the height |
| 0x24 | 2 | width divided by 64 |
| 0x26 | 2 | format: 0 is 32 bits, 0x13 is 8 bits, 0x14 is 4 bits |
| 0x28 | 4 | −1 |
| 0x2C | 2 | width of the palette: 8 for 4 bits, else 16 |
| 0x2E | 2 | height of the palette: 2 for 4 bits, else 16 |
| 0x30 | 2 | 1 |
| 0x32 | 2 | format of the palette: 19 with 32 bits, else 0 |
| 0x34 | 2 | 3, 5 or 4 for 32, 8 or 4 bits |
| 0x36 | 2 | 0 for 32 bits, else 3 |
| 0x38 | 4 | 0 |
| 0x3C | 4 | flags. Bit 2 (value 4) means mixed order |

A colour has red, green, blue and alpha, where 128 is full alpha. In a palette of 256 colours, 8 to 15 change places with 16 to 23 in each group of 32, as in TIM2.

With mixed order, the pixels were sent to the chip as 32 bits and are read as 8 or 4 bits. With 4 bits and no mixed order, the lower half of a byte is the pixel on the left, as usual on this console.

**`IMGZ`**: signature, 0x100, 16, number of pictures, then the place and the size of each. **`.fac`**: each picture begins at a multiple of 0x800.

## Open questions and notes

- The document and the first reader are by the same project. khkh_xldM is an older reader of its own and agrees about the places, the formats, the palette, the mixed order (it looks for the value 7 at 0x3C) and `IMGZ`.

## Sources

- Date: <https://en.wikipedia.org/wiki/Kingdom_Hearts_II>
- [`ParseIMGD.cs`](https://github.com/krokettenkoal/khkh_xldM/blob/e545017f81fe0e928dc5b6e2ff0ce910205104a7/khiiMapv/ParseIMGD.cs)
- [OpenKh: Kingdom Hearts II, Image](https://openkh.dev/kh2/file/type/image.html)
- [`Imgd.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Kh2/Imgd.cs)
- [`Imgz.cs`](https://github.com/OpenKH/OpenKh/blob/8623094673ff9bd1c685c34f1a6afd495f099326/OpenKh.Kh2/Imgz.cs)
