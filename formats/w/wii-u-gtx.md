---
id: wii-u-gtx
name: "GTX (Wii U)"
also_known_as: ["Gfx2", "GSH"]
kinds: ["texture"]
extensions: ["gtx", "gsh"]
mime_types: []
platforms: ["Wii U"]
developers: ["Nintendo"]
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
needs: ["date", "samples", "original software"]
---

# GTX (Wii U)

The file for loose textures and shaders of the Wii U. It is a row of blocks. A texture takes two or three of them: a description in the words of the graphics chip, the picture, and the mipmaps. The files with shaders often have the ending `.gsh`.

## How to recognise it

Begins with the text `Gfx2`, and each block with `BLK{`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows, exports and replaces the textures |
| [GTX-Extractor](https://github.com/aboood40091/GTX-Extractor) (Python) | converts to DDS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Switch Toolbox, [`GTXFile.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/GTXFile.cs)
- [`gtx_extract.py`](https://github.com/aboood40091/GTX-Extractor/blob/b3c79c189c19e5e627b82fec6e121750e0ce84e4/gtx_extract.py) of GTX-Extractor: a second reader that agrees
- [Kaitai description](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/nw4c/gtx.ksy) of the blocks

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the developer kit of the Wii U and for its program TexConv2.

## Related formats

- [BFRES textures (FTEX)](../n/nintendo-bfres.md) and [NUT texture package (NTP3, NTWU, NTWD)](../n/nut-ntp3-ntwu.md): hold the same description of a texture
- [XTX (Nintendo Switch)](../s/switch-xtx.md): the file of this kind on the next console

## Technical specification

All numbers have 4 bytes, high byte first.

The header is `Gfx2`, size of the header (32), version (two numbers), version of the graphics chip (2), a number about alignment, and 8 unused bytes.

Each block has a header of 32 bytes: `BLK{`, size of the header, version (1 and 0), kind, size of the data, a number to identify it, and its number among the blocks of this kind. The data comes after it.

| Block | Version 6.0 | Version 6.1 and 7 |
|---|---|---|
| description of a texture | 0x0A | 0x0B |
| picture | 0x0B | 0x0C |
| mipmaps | 0x0C | 0x0D |

Kind 1 ends the file, and kind 2 is filler so that the next picture begins at a good place. Kinds 3 to 9 are shaders.

**Description of a texture** (156 bytes):

| Offset | Meaning |
|---|---|
| 0x00 | dimension |
| 0x04 | width |
| 0x08 | height |
| 0x0C | depth |
| 0x10 | number of mipmaps, the full picture included |
| 0x14 | format |
| 0x18 | samples for smoothing |
| 0x1C | use |
| 0x20 | size of the picture |
| 0x24 | filled in by the console |
| 0x28 | size of the mipmaps |
| 0x2C | filled in by the console |
| 0x30 | tile mode |
| 0x34 | swizzle |
| 0x38 | alignment |
| 0x3C | pitch: length of a row in memory |
| 0x40 | 13 places of mipmaps |
| 0x74 | first mipmap, number of mipmaps, first slice, number of slices |
| 0x84 | 4 bytes: which part of the pixel goes to red, green, blue and alpha. 0 to 3 are the parts, 4 is always zero, 5 always one |
| 0x88 | 5 registers of the graphics chip |

| Format | Pixels |
|---|---|
| 0x01, 0x07, 0x02 | 8 bits; 8 and 8; 4 and 4 |
| 0x08 | 5, 6, 5 |
| 0x0A, 0x0C | 5, 5, 5, 1 and 1, 5, 5, 5 |
| 0x0B | 4, 4, 4, 4 |
| 0x19 | 10, 10, 10, 2 |
| 0x1A | 8, 8, 8, 8 |
| 0x31 to 0x35 | BC1 to BC5 |

Add 0x400 for the sRGB kind, and 0x200 for values with a sign. The list in Switch Toolbox has more formats.

The first of the 13 places counts from the start of the picture, the others from the start of the mipmaps (this is said in the [NUT reader of Smash Forge](https://github.com/jam1garner/Smash-Forge/blob/5021771aba6266d42ae0b6e81c0bd7a7712d7c34/Smash%20Forge/Filetypes/Textures/NUT.cs)). The pixels aren't in rows but in the tiles of the graphics chip, and the swizzle number moves the tiles around. The two readers have the full steps.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`GTXFile.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/GTXFile.cs)
- [`gtx_extract.py`](https://github.com/aboood40091/GTX-Extractor/blob/b3c79c189c19e5e627b82fec6e121750e0ce84e4/gtx_extract.py)
- [Kaitai description](https://github.com/quatric/Wii-Kaitai/blob/9d31c7f8fc7ddc7d778cd903cead1658cb349041/nw4c/gtx.ksy)
