---
id: multipaint
name: "Multipaint page"
also_known_as: ["Multipaint BIN"]
kinds: ["raster image"]
extensions: ["bin"]
mime_types: []
platforms: ["Windows", "Linux", "Mac OS X"]
developers: ["Tero Heikkinen"]
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "second reader"]
---

# Multipaint page

The working file of Multipaint, a paint program that keeps to the colour rules of old home computers, such as the Commodore 64, the ZX Spectrum, the MSX and the Amstrad CPC. It is a copy of the program's memory, 88,000 bytes long.

## How to recognise it

Newer files have `MP` at offset 10. Older ones have no signature: there, bytes 6 and 8 are 0, and bytes 5 and 7, the size in cells, are above 10.

## Versions and variants

- **By machine**: byte 3 tells for which computer the picture is made. See the table below
- **By kind of pixel**: byte 15 tells how the pixels are stored

## What opens it

| Program | What it does |
|---|---|
| [Multipaint](https://multipaint.kameli.net/) (Java, for several systems) | reads and writes them, and exports PNG and the native formats of the machines |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Multipaint](https://multipaint.kameli.net/), page of the program. Its source, in Processing, is offered there for download

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [KoalaPainter](../k/koalapainter.md) and [Sinclair QL screen](../s/sinclair-ql-screen.md): native picture formats of two of the machines

## Technical specification

From the program's own source, version of 8 June 2026. No second reader was found.

**Header:**

| Offset | Meaning |
|---|---|
| 0 | border colour |
| 1 | background colour |
| 2 | second background colour |
| 3 | machine, see below |
| 4 | number of colours − 1 |
| 5 | width in cells of 8 pixels |
| 7 | height in cells |
| 9 | palette |
| 10 | `MP` |
| 13 | colour rules, given as a machine number |
| 14 | bits per pixel |
| 15 | kind of pixel |
| 96 | width, height, x and y of the grid, a byte each |
| 256 | palette: 256 colours of red, green, blue |
| 1024 | pixels, up to offset 65,536 |
| 65536 | colours of the cells |

**Kinds of pixel:**

| Kind | Layout |
|---|---|
| 0 | a byte per pixel, 1 for the drawing colour and 0 for the background. Each strip of 8 × 1 pixels has a drawing colour, from offset 65,536 on. The background colours of the strips follow after all drawing colours |
| 1 | two bytes together are one wide pixel: first + 2 × second. 0 is the background of the page. 1, 2 and 3 take the colour of the cell from the lists at 65,536, 66,536 and 67,536. The size of a cell depends on the machine |
| 2 | a byte per pixel, the number of the colour |
| 3, 4 | packed: as many bits per pixel as byte 14 says, lowest bit first, without filling up rows. In kind 3 the pixels are twice as wide |

For kind 1 on the Plus/4 and the VIC-20, the value 3 is the second background colour, and on the VIC-20 the value 2 is the border colour.

**Machines:**

| Number | Machine |
|---|---|
| 0, 10 | Commodore 64, fine and multicolour. 20, 21: with new colours on each line. 32, 42: without limits |
| 5, 54 | MSX, MSX 2 |
| 6 | ZX Spectrum. 66: ULAplus. 68: Timex. 69: without limits. 70, 71: Spectrum Next |
| 7, 8 | Timex, JR-200 |
| 9, 19 | Commodore Plus/4, fine and multicolour |
| 2, 25 | Amstrad CPC. 26: full screen. 98: without limits. 27, 28: GX4000 |
| 11, 12 | Amiga, Atari ST |
| 22, 222 | VIC-20, fine and multicolour |
| 23, 24 | PC with CGA. 200: EGA. 201: AGI games. 255: VGA |
| 34, 35, 36 | CoCo 3, BBC Micro (two) |
| 43, 44 | Thomson TO8 |
| 50, 51, 52 | Atari 8-bit |
| 67 | Sinclair QL |
| 77, 79 | Apple II, SAM Coupé |
| 80, 88 | TIC-80, PICO-8 |
| 90, 91 | NES, Master System |
| 99 | BK-0010 |

## Open questions and notes

- The numbers of the machines come from names in the source, such as `C64M` or `CPC1`. This table says no more than these names do.

## Sources

- Date: no source
- [Multipaint](https://multipaint.kameli.net/)
