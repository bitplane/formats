---
id: switch-xtx
name: "XTX (Nintendo Switch)"
also_known_as: ["NvFD"]
kinds: ["texture"]
extensions: ["xtx"]
mime_types: []
platforms: ["Nintendo Switch"]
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
needs: ["date", "developer", "samples", "original software"]
---

# XTX (Nintendo Switch)

A file for loose textures of the Nintendo Switch. It is built like the GTX of the Wii U: a header, then blocks for the description of each texture and for its pixels.

## How to recognise it

Begins with the text `DFvN`, and each block with `HBvN`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Switch Toolbox](https://github.com/KillzXGaming/Switch-Toolbox) (Windows) | shows, exports and replaces the textures |
| [XTX-Extractor](https://github.com/aboood40091/XTX-Extractor) (Python) | converts to DDS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Switch Toolbox, [`XTX.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/XTX.cs)
- [`xtx_extract.py`](https://github.com/aboood40091/XTX-Extractor/blob/66489b373faa96e65bd0a0e87c266b6756f10567/xtx_extract.py) of XTX-Extractor: a second reader that agrees

## Samples

None recorded yet.

## Original software

Not found. The ending was looked for in the titles of archive.org, together with "texture" and "Switch". No program given out by the maker of the format was found.

## Related formats

- [GTX (Wii U)](../w/wii-u-gtx.md): the file of this kind on the console before
- [Nintendo Switch BNTX](../n/nintendo-switch-bntx.md): the usual texture file of the Switch

## Technical specification

Numbers have the low byte first, and 4 bytes if nothing else is said.

The header is `DFvN`, size of the header and version (two numbers; the first is 1). Each block has:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `HBvN` |
| 0x04 | 4 | size of this header |
| 0x08 | 8 | size of the data |
| 0x10 | 8 | where the data begins, counted from the start of this block |
| 0x18 | 4 | kind: 2 describes a texture, 3 holds the pixels |
| 0x1C | 4 | number of the block |
| 0x20 | 4 | number among the blocks of this kind |

The first block of kind 2 belongs to the first block of kind 3, and so on.

**Description of a texture:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 8 | size of the pixels |
| 0x08 | 4 | alignment |
| 0x0C | 4 | width |
| 0x10 | 4 | height |
| 0x14 | 4 | depth |
| 0x18 | 4 | target: the kind of texture |
| 0x1C | 4 | format |
| 0x20 | 4 | number of mipmaps |
| 0x24 | 4 | size of one slice. The size of the pixels divided by it is the number of slices |
| 0x28 | 68 | 17 places of mipmaps in the pixels |
| 0x6C | 8 | layout. The lowest 3 bits say how many blocks are stacked, as a power of 2 |
| 0x74 | 4 | not known |

| Format | Pixels |
|---|---|
| 0x01 | 8 bits |
| 0x0D | 8 and 8 |
| 0x25, 0x38 | 8, 8, 8, 8, plain and sRGB |
| 0x39 | 4, 4, 4, 4 |
| 0x3B | 5, 5, 5, 1 |
| 0x3C | 5, 6, 5 |
| 0x3D | 10, 10, 10, 2 |
| 0x42, 0x43, 0x44 | DXT1, DXT3, DXT5 |
| 0x49 to 0x4C | BC4 and BC5, each without and with sign |
| 0x4D, 0x50 | BC7, BC6H |
| 0x6D | blue, green, red, alpha |
| 0x79 to 0x86 | ASTC from 4x4 to 12x12 |
| 0x87 to 0x94 | the same as sRGB |

The pixels are in the tiles of the graphics chip, like those of the usual Switch textures.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [`XTX.cs`](https://github.com/KillzXGaming/Switch-Toolbox/blob/70aae263da606733e720c97c7dd0e0ae24131594/File_Format_Library/FileFormats/Texture/XTX.cs)
- [`xtx_extract.py`](https://github.com/aboood40091/XTX-Extractor/blob/66489b373faa96e65bd0a0e87c266b6756f10567/xtx_extract.py)
