---
id: tonkin-house-pfw
name: "Tonkin House PFW character picture"
also_known_as: ["PFW", "PFW3"]
kinds: ["game graphics, sprite or bitmap font", "document, catalogue or container"]
extensions: ["pfw"]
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
needs: ["date", "developer", "second reader"]
---

# Tonkin House PFW character picture

A container from the PlayStation 2 visual novels Missing Blue, D→A: Black and D→A: White. The figures of Missing Blue in it are made of tiles: a sheet with the tiles, a map and a palette. The reader files the games under the name Tonkin House.

## How to recognise it

The container begins with `PFW3`. The character picture has no signature that the reader checks.

## Versions and variants

The backgrounds are [TIM2](../t/tim2.md) pictures in the same container. Some pictures of Missing Blue have no head: 640 by 448 pixels in grey, one byte each.

## What opens it

| Program | What it does |
|---|---|
| [PS2 Visual Novel Tool](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/tonkinHouse.gd) (GDScript) | unpacks the container and converts the character pictures to TGA |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PS2 Visual Novel Tool, `tonkinHouse.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/tonkinHouse.gd)

## Samples

None recorded yet.

## Original software

The games themselves.

## Related formats

- [TIM2](../t/tim2.md): used for the backgrounds

## Technical specification

Numbers have the low byte first.

**Container.** `PFW3`, the number of files (4 bytes) at 6, the size of the container in units of 2,048 bytes at 12. The entries start at 16 and take 8 bytes: size, and start in units of 2,048 bytes.

**Packing.** First every byte of the packed file is turned 3 bits to the right; the bits that fall out come in again on the left. Then it is LZSS with a window of 1,024 bytes filled with zeroes, and writing starts at 0x3EE. A flag byte, lowest bit first, says for eight items whether each is a plain byte (1) or a copy (0). A copy has two bytes: the low 8 bits of the place in the window; then in the upper half the high 4 bits of the place, and in the lower half the length less 3. Of the 12 bits for the place only the low 10 count.

**Character picture**

| Offset | Size | Meaning |
|---|---|---|
| 4 | 1 | width of a tile |
| 5 | 1 | height of a tile |
| 6 | 4 | where the map starts |
| 10 | 2 | tiles in a row |
| 12 | 2 | rows of tiles |
| 14 | 4 | where the sheet starts |
| 18 | 2 | width of the sheet |
| 20 | 2 | height of the sheet |
| 22 | 4 | where the palette starts |
| 26 | 2 | number of colours |

The map has a number of 2 bytes for each tile, row by row. It counts the tiles of the sheet from the left and from the top, starting at 0. The sheet has one byte for each pixel. Bits 3 and 4 of it have changed places. The palette has red, green, blue and alpha. An alpha of 128 is solid.

## Open questions and notes

- No other reader was found under this name in GARbro or Verviewer.
- Still to find: proof of the maker

## Sources

- Date: no source
- [PS2 Visual Novel Tool, `tonkinHouse.gd`](https://github.com/punk7890/PS2-Visual-Novel-Tool/blob/e27f4f940af07f46ae1dbed7cdefd9e4be5cf667/src/scenes/tonkinHouse.gd)
