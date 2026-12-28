---
id: pb53-tile-compression
name: "PB53 and PB8 packed tiles"
also_known_as: ["PB53", "PB8", "PB16", "PB12", "PKB"]
kinds: ["raster", "game graphics, sprite or bitmap font"]
extensions: ["pb53", "pkb"]
mime_types: []
platforms: ["NES", "Game Boy", "Super NES"]
developers: ["Damian Yerrick"]
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PB53 and PB8 packed tiles

A small family of packings for the tiles of 8-bit consoles, made by Damian Yerrick for new home-made games. PB53 was written for Action 53, a collection of NES games on one cartridge. It works on one tile of 16 bytes at a time, so a program can unpack a little during every picture. PB8, PB16 and PB12 are relatives, and `.pkb` is a file with plain PackBits data.

## How to recognise it

None of them has a signature, and the packed data doesn't tell how long it is. A `.pkb` file starts with the size after unpacking.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| PB53 | codes for whole tiles and planes of one colour | [Action 53: PB53 compression](https://github.com/pinobatch/action53/blob/3b379027db2cb8eb1412925f04f2fd9acd798d6e/docs/pb53%20compression.txt) |
| PB8 | only the simple mode; bit 7 of the control byte has no special meaning | [NESdev Wiki](https://www.nesdev.org/wiki/Tile_compression) |
| PB16 | as PB8, but a set bit repeats the byte two places back | the same |
| PB12 | by Jakub Kądziołka, for the starting logo of the SameBoy emulator; codes of 2 and 4 bits | [SameBoy: pb12.c](https://github.com/LIJI32/SameBoy/blob/ea667ad79aa28409f034b1fd6da7304e1844750d/BootROMs/pb12.c) |
| PKB | two bytes with the size, high byte first, then PackBits | [nrom-template: pilbmp2nes.py](https://github.com/pinobatch/nrom-template/blob/d5ce5d898a32b8ef8b20b2d417f1f32b0530faa8/tools/pilbmp2nes.py) |

## What opens it

| Program | What it does |
|---|---|
| [Action 53: pb53.py](https://github.com/pinobatch/action53/blob/3b379027db2cb8eb1412925f04f2fd9acd798d6e/tools/pb53.py) | packs and unpacks PB53 |
| [retro-image](https://github.com/emoon/retro-image/blob/b6fa515f35c55508a1593f64953b8b8807c6d462/crates/retro-image/src/platform/nes/pkb.rs) | draws the tiles of a `.pkb` file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Action 53: PB53 compression](https://github.com/pinobatch/action53/blob/3b379027db2cb8eb1412925f04f2fd9acd798d6e/docs/pb53%20compression.txt): the author's own description
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression): tables of the codes of PB53, PB8, PB16 and PB12

## Samples

None recorded yet.

## Original software

- [Action 53](https://archive.org/details/action-53-volume-4homebrews-and-extras.-7z): four volumes of this collection of NES games, the first of March 2013
- [Action 53, source](https://github.com/pinobatch/action53/tree/3b379027db2cb8eb1412925f04f2fd9acd798d6e) (Damian Yerrick): with the programs that pack the tiles
- [NES programs by Damian Yerrick](https://pineight.com/nes/): the author's own page

## Related formats

- [NES CHR](../n/nes-chr.md): the tiles after unpacking
- [Game Boy tile data (2bpp)](../g/game-boy-tile-data.md)
- [RLEINC packed tiles](../r/rleinc-packed-tiles.md), [Konami packed tiles (NES)](../k/konami-rle-tiles.md), [Tokumaru tile compression](../t/tokumaru-tile-compression.md): other packings for NES tiles

## Technical specification

A tile of the NES has 16 bytes: eight for the low bits of its pixels, then eight for the high bits. Each half is a "plane" and starts with a control byte.

**PB53, first plane**

| Control byte | Meaning |
|---|---|
| 00h to 7Fh | copy the next byte; then, for each bit from 6 down to 0: 1 repeats the byte before, 0 copies the next byte |
| 80h | eight bytes 00h |
| 81h | eight bytes FFh |
| 82h | the whole tile is the same as the one before |
| 83h | the whole tile is the same as the one a segment earlier, usually 4,096 bytes back |
| 84h to 87h | the whole tile has one colour, 0 to 3 |

After 82h to 87h the tile is complete and the next control byte belongs to a new tile.

**PB53, second plane:** 00h to 81h as above. 82h copies the first plane, 83h copies it with all bits inverted.

**PB8:** a control byte and eight bytes to write, one for each bit from 7 down to 0: 1 repeats the byte before, 0 copies the next byte. In the first program that used it, a repeat at the very start of a group writes 00h.

**PB16:** the same, but 1 repeats the byte two places back.

**PB12:** the control bytes are a stream of codes, highest bits first. The bytes that a control byte calls for follow directly after it.

| Code | Byte to write |
|---|---|
| 00 | the next byte of the data |
| 0100 | the last byte, combined by "or" with itself moved left by one bit |
| 0101 | the same with "and" |
| 0110 | the last byte, combined by "or" with itself moved right by one bit |
| 0111 | the same with "and" |
| 10 | the byte two places back |
| 11 | the last byte |

The control byte 01h ends the data. The packer leaves out zeros at the end of the source.

**PKB:** the size is that of the unpacked data, modulo 65,536.

## Open questions and notes

For the PB12 code 0111 the NESdev Wiki says "shifted left"; the packer in SameBoy shifts right, which also fits the order of the other three codes.

## Sources

- Date: 2011 for PB8, the first of the family, from the author's description
- [Action 53: PB53 compression](https://github.com/pinobatch/action53/blob/3b379027db2cb8eb1412925f04f2fd9acd798d6e/docs/pb53%20compression.txt)
- [NESdev Wiki: Tile compression](https://www.nesdev.org/wiki/Tile_compression)
