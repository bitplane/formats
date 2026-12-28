---
id: flight-simulator-bitmap
name: "Flight Simulator texture (BMP with FS70 header, R8)"
also_known_as: ["Extended Bitmap", "FS70 bitmap"]
kinds: ["texture"]
extensions: ["bmp", "r8"]
mime_types: []
platforms: ["Windows"]
developers: ["Microsoft"]
first_released: "<=1999"
date_basis: "sourced limit: a converter wrote R8 textures in November 1999, its own list of changes"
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

# Flight Simulator texture (BMP with FS70 header, R8)

Pictures for the ground, buildings and aircraft of Microsoft Flight Simulator. The newer kind is a BMP file with an extra header, `FS70`, and often with DXT compression, so ordinary programs refuse it. The older kind, R8, is only the pixels, with no header at all.

## How to recognise it

- **BMP kind:** starts with `BM` like every [BMP](../b/bmp.md). The letters `FS70` follow the usual headers, at offset 54. With compressed pixels the compression field at offset 30 holds `DXT1`, `DXT3` or `DXT5`.
- **R8 kind:** no signature. A picture of 256 x 256 pixels has 65,536 bytes.

The endings can't be trusted: Flight Simulator 2002 has files named `.r8` that are bitmaps. According to a user, the game itself looks for `BM` in the first two bytes and takes everything else for R8.

## Versions and variants

| Pixels | Known from |
|---|---|
| R8, 8 bits | Flight Simulator 2000 and 2002 |
| R8, compressed | one converter reads it; layout not known |
| BMP, 8, 16, 24 or 32 bits | the converter DXTBmp; it knows 565, 555-1 and 444-4 for 16 bits |
| BMP, DXT1, DXT3 or DXT5 | Flight Simulator 2002 and later |

The simulator's 2002, 2004 and FSX versions use the BMP kind. Microsoft ESP, another simulator product, asks for [DDS](../d/directdraw-surface.md) files for its aircraft instead.

## What opens it

| Program | What it does |
|---|---|
| [DXTBmp](https://www.mwgfx.co.uk/programs/dxtbmp.htm) (free, Windows) | opens and saves the BMP kind, with transparency and smaller copies |
| [Texconv](https://github.com/microsoft/DirectXTex/wiki/Texconv) (open source, Windows) | reads the BMP kind with DXT1, DXT3 or DXT5, only the largest picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [BMP](https://www.fsdeveloper.com/wiki/index.php/BMP), FSDeveloper Wiki: the extra header
- [ExtendedBMP.cpp](https://github.com/microsoft/DirectXTex/blob/95231b6eec2af31d74ef71454059efcac9402849/Texconv/ExtendedBMP.cpp), the reader in Microsoft's Texconv. It calls the extension unofficial
- [DXT compression explained](https://www.fsdeveloper.com/wiki/index.php/DXT_compression_explained), FSDeveloper Wiki
- [How do I open r8 files?](https://www.avsim.com/forums/topic/76699-how-do-i-open-r8-files/), AVSIM forum: what an R8 file is
- Articles in the magazine Full Throttle: [February and March 1999](https://archive.org/details/Full_Throttle_V6N1), how to change `.R8` textures by way of BMP; [February and March 2000](https://archive.org/details/full-throttle-v-7-n-1), on the converter EZTexture

## Samples

None recorded yet.

## Original software

ImageTool, from Microsoft's development kits for the simulator, wrote these files.

## Related formats

- [BMP](../b/bmp.md): the format that this one extends
- [DirectDraw Surface](../d/directdraw-surface.md): the other way to keep DXT pixels
- [Dune 2000 R8 and R16](../d/dune-2000-r8.md): another format with the ending `.r8`

## Technical specification

**BMP kind.** Numbers are little endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 14 | BMP file header; the number at 10 says where the pixels start |
| 14 | 40 | BMP information header |
| 54 | 4 | `FS70` |
| 58 | 4 | 20, called the version |
| 62 | 1 | not known |
| 63 | 1 | 1 if the picture has transparency |
| 64 | 2 | not known |
| 66 | 1 | 1 if the picture has a border one pixel wide |
| 67 | 1 | filling, see below |
| 68 | 2 | number of smaller copies (mipmaps) |
| 70 | 4 | not known |
| 74 | | pixels |

The wiki prints this header as a C structure. Its fields add up to 19 bytes. A compiler would normally put one byte of filling before the 2-byte number, which makes 20. That is also the value of the "version", so this field is probably the length of the header. The offsets from 67 on rest on this.

With DXT compression the information header says 16 bits per pixel, the compression field holds the four letters, and the size field counts the bytes of the largest picture alone. DXT1 takes 8 bytes for each block of 4 x 4 pixels, DXT3 and DXT5 take 16. Texconv copies the blocks as they are and doesn't turn the picture over, though an ordinary BMP with a positive height starts with the bottom row.

Without compression, the wiki gives the size as height x width x bits / 32 x 4.

**R8 kind.** One byte per pixel, no header and no palette. The bytes are numbers in the palette of the simulator, which it keeps in a file of its own, `FS5.pal`. The order of the rows isn't stated in the sources.

## Open questions and notes

- The place of the smaller copies isn't described. The sources only say that they are in the same file.
- An old thread on the AVSIM forum gives 43 KB for compressed ground textures and 192 KB for uncompressed ones. 43 KB fits a DXT1 picture of 256 x 256 pixels with all its smaller copies.
- The FSDeveloper article says that some of the unknown fields may have a meaning that nobody has found yet.
- No file was opened to test this.

## Sources

- Date: [changes of Martin Wright's graphics programs](https://www.mwgfx.co.uk/graphix.htm)
- DDS in Microsoft ESP: [texture guide](https://learn.microsoft.com/en-us/previous-versions/microsoft-esp/cc526975(v=msdn.10))
- [BMP textures from the Scenery/World/Texture folder](https://www.avsim.com/forums/topic/78387-bmp-textures-from-the-sceneryworldtexture-folder/), AVSIM forum: sizes
- [BMP](https://www.fsdeveloper.com/wiki/index.php/BMP)
- [ExtendedBMP.cpp](https://github.com/microsoft/DirectXTex/blob/95231b6eec2af31d74ef71454059efcac9402849/Texconv/ExtendedBMP.cpp)
- [DXT compression explained](https://www.fsdeveloper.com/wiki/index.php/DXT_compression_explained)
- [How do I open r8 files?](https://www.avsim.com/forums/topic/76699-how-do-i-open-r8-files/)
- Full Throttle, [volume 6 number 1](https://archive.org/details/Full_Throttle_V6N1) and [volume 7 number 1](https://archive.org/details/full-throttle-v-7-n-1)
