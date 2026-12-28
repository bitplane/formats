---
id: snowdrop-sdf
name: "SDF package with textures (Snowdrop engine)"
also_known_as: ["SDFTOC", "SDFDATA"]
kinds: ["document, catalogue or container", "texture"]
extensions: ["sdftoc", "sdfdata"]
mime_types: []
platforms: ["Windows", "Nintendo Switch"]
developers: ["Ubisoft"]
first_released: "<=2016"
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

# SDF package with textures (Snowdrop engine)

The package of games made with Ubisoft's Snowdrop engine, such as Tom Clancy's The Division. The textures in it are DDS files without their header. All different headers are stored once, in the table of contents, and a texture has only the number of its header.

## How to recognise it

The `.sdftoc` file begins with the text `WEST`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | takes files out and shows the textures |
| [rouge_sdf](https://github.com/GoldFarmer/rouge_sdf) (Windows) | takes the files of The Division out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [`main.cpp`](https://github.com/GoldFarmer/rouge_sdf/blob/1376c75116046e8f68fdeab43be48713660b7cd0/main.cpp) of rouge_sdf
- Switch Toolbox, [`SDF.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Archives/SDF.cs): built on the first, with later versions added

## Samples

None recorded yet.

## Original software

- [Tom Clancy's The Division](https://store.steampowered.com/app/365590), Windows, for sale at Steam
- [Tom Clancy's The Division](https://archive.org/details/thedivision), Windows, an unpacked copy uploaded in 2025

## Related formats

- [DirectDraw Surface](../d/directdraw-surface.md): the textures after joining

## Technical specification

The low byte comes first.

**`.sdftoc`**: `WEST`, version, size of the list after unpacking, packed size, zero, number of packages, number of DDS headers (4 bytes each). From version 0x17 on another number stands before the packed size. If it isn't 0, Switch Toolbox adds 0x51 to it and finds the packed list there.

1. an identifier of 48 bytes
2. one byte. If it isn't 0, 0x140 more bytes follow
3. 4 bytes for each package
4. an identifier of 48 bytes for each package
5. the DDS headers: how many bytes are in use (4 bytes) and 0x94 bytes of data, or 0xC8 in version 22
6. the packed list: zlib, and in later versions LZ4 or Zstandard

**The list** is a tree. A byte says what comes next:

- 1 to 31: so many letters, to be added to the name
- `A` to `Z`: a file. Take away `A`. The lowest 3 bits are the number of pieces, and bit 3 says that extra bytes follow at the end
- anything else: a branch. 4 bytes give the place of the second branch, and the first one follows. Both go on with the name so far

A file with pieces has 4 bytes that aren't known, and a byte whose lowest 2 bits say how many bytes the number of the DDS header has. If they are 0, the file has no such header. Each piece has:

1. a byte: bits 0 and 1, plus 1, are the length of the sizes, bits 2 to 4 the length of the place, bit 5 says that it is packed
2. the size, the packed size if it is packed, and the place in the package
3. the number of the package, 2 bytes
4. if it is packed and longer than 65536 bytes, the packed size of each part of 65536 bytes, 2 bytes each
5. 4 bytes that aren't known, in versions below 0x16

If bit 3 of the first byte was set, a count and 2 bytes for each follow.

The packages have names such as `sdf-A-0001.sdfdata`, with the letter `A` for numbers below 1000, `B` below 2000 and so on. A part whose packed size is 0 or equal to its real size isn't packed. The others are packed with zlib in The Division and with Zstandard in later games.

The first piece of a texture gets the DDS header in front: 0x94 bytes if it has the longer kind (`DX10`), 0x80 if not. If the stored header is longer than that, the program takes the pixels to be in the tiles of the Switch.

## Open questions and notes

- Other pieces of a texture don't get a header. What they hold isn't said, but the larger mipmaps would fit.

## Sources

- Date: <https://en.wikipedia.org/wiki/Tom_Clancy%27s_The_Division>
- [`main.cpp`](https://github.com/GoldFarmer/rouge_sdf/blob/1376c75116046e8f68fdeab43be48713660b7cd0/main.cpp)
- [`SDF.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Archives/SDF.cs)
