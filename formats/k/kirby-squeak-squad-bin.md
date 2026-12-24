---
id: kirby-squeak-squad-bin
name: "Kirby: Squeak Squad picture (BIN)"
also_known_as: ["Kirby: Mouse Attack picture"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["bin"]
mime_types: []
platforms: ["Nintendo DS"]
developers: ["HAL Laboratory", "Flagship"]
first_released: "<=2006"
date_basis: "sourced limit: the year of the game, [Wikipedia](https://en.wikipedia.org/wiki/Kirby:_Squeak_Squad)"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "a second reader"]
---

# Kirby: Squeak Squad picture (BIN)

Pictures of the game Kirby: Squeak Squad for the Nintendo DS. One file holds the palette, the tiles and often a tile map.

## How to recognise it

There is no signature. The first number is the length of the head. It is 24 if there is a map.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Tinke](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/KIRBY%20DRO/KIRBY%20DRO/Bin.cs) (Windows, C#) | shows them. The program is no longer maintained |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Tinke: [`Bin.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/KIRBY%20DRO/KIRBY%20DRO/Bin.cs)

## Samples

None recorded yet.

## Original software

- Kirby: Squeak Squad

## Related formats

- [Nintendo DS NCGR / NCLR / NSCR](../n/nintendo-ds-ncgr-nclr-nscr.md): the usual pictures of the console

## Technical specification

Numbers have the low byte first and are 4 bytes long.

| Offset | Meaning |
|---|---|
| 0 | length of the head |
| 4 | bytes of the palette |
| 8 | bytes of the tiles |
| 12 | bytes of the map |
| 16 | width, only if the head has 24 bytes |
| 20 | height, only if the head has 24 bytes |

After the head come the palette, the tiles and the map. A palette of 512 bytes or more means 256 colours and 8 bits for each pixel. A shorter one is a row of palettes with 16 colours each, and a pixel has 4 bits.

Colours have 2 bytes with 5 bits each, red lowest. Tiles have 8×8 pixels. With 4 bits the left pixel is in the low half of the byte. A map entry has 2 bytes: bits 0 to 9 tile number, bit 10 mirrored left to right, bit 11 mirrored top to bottom, bits 12 to 15 palette.

## Open questions and notes

- Tinke shows files without a map with 512×192 pixels. This size isn't in the file.

## Sources

- [Tinke: `README.md`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/README.md): the game
- [Wikipedia: Kirby: Squeak Squad](https://en.wikipedia.org/wiki/Kirby:_Squeak_Squad): makers and year
- [`Bin.cs`](https://github.com/pleonex/tinke/blob/3263fc2baeea40c847e5267f826730210864fb8c/Plugins/KIRBY%20DRO/KIRBY%20DRO/Bin.cs)
