---
id: mythos-visage
name: "Mythos Visage (VGS, VDA, VDX)"
also_known_as: ["Visage Format", "Visage Animation Format", "VGS", "VDA", "LBV"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["vgs", "vda", "vdx", "lbv", "all", "pal"]
mime_types: []
platforms: ["MS-DOS"]
developers: ["Mythos Software"]
first_released: "<=1992"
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

# Mythos Visage (VGS, VDA, VDX)

The pictures, sprites and fonts of the games by Mythos Software: the two Lost Files of Sherlock Holmes adventures and Bodyworks Voyager. A VGS file is a row of 256-colour pictures of any size, with a palette as a special first picture. A pair of VDA and VDX files makes a full-screen animation out of small pieces.

## How to recognise it

There is no signature for the format as a whole. A file with a palette starts with the bytes `85 01 01 00 00 00 00 00` and then the text `VGA palette` with the byte 0x1A.

## Versions and variants

| Ending | Holds |
|---|---|
| `.vgs` | pictures, sprites, fonts |
| `.lbv` | the same, or in some files a plain screen: 64,000 pixels and 768 bytes of palette |
| `.all` | the same as `.vgs` |
| `.pal` | only the palette picture |
| `.vda` | the pieces of an animation, with a slightly different header |
| `.vdx` | which pieces make up each frame |

The packing has two kinds. The Case of the Serrated Scalpel and Bodyworks Voyager use a marker byte. The Case of the Rose Tattoo packs clear pixels. The 3DO version of Serrated Scalpel has its own files, see [Sherlock Holmes 3DO graphics (3DA, 3DX)](../s/sherlock-holmes-3do.md).

## What opens it

| Program | What it does |
|---|---|
| [Engie File Converter](https://github.com/Nyerguds/EngieFileConverter) | opens and saves pictures and animations |
| [ScummVM](https://www.scummvm.org/) | plays the two Sherlock Holmes games |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- ModdingWiki: [Visage Format](https://moddingwiki.shikadi.net/wiki/Visage_Format), [Visage Animation Format](https://moddingwiki.shikadi.net/wiki/Visage_Animation_Format) and the [RRM rooms](https://moddingwiki.shikadi.net/wiki/RRM_Format_%28Mythos_Software%29) that hold VGS pictures
- Engie File Converter: [`FileFramesMythosVgs.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Mythos/FileFramesMythosVgs.cs), [`FileFramesMythosVda.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Mythos/FileFramesMythosVda.cs) and [`FileImgMythosLbv.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Mythos/FileImgMythosLbv.cs)
- ScummVM: [`image_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/image_file.cpp) and [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/animation.cpp)

## Samples

None recorded yet.

## Original software

The Lost Files of Sherlock Holmes: The Case of the Serrated Scalpel (1992) and The Case of the Rose Tattoo, and Bodyworks Voyager: Missions in Anatomy.

## Related formats

- [Sherlock Holmes 3DO graphics (3DA, 3DX)](../s/sherlock-holmes-3do.md)

## Technical specification

Numbers are little-endian. Pictures follow one another until the end of the file. There is no count.

### Picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width − 1 |
| 2 | 2 | height − 1 |
| 4 | 1 | usually 0. Not 0: two pixels in a byte, low half first (ScummVM). ScummVM calls the number a base for the palette, but doesn't use it for more. |
| 5 | 1 | 1 = packed |
| 6 | 1 | x to add to the position |
| 7 | 1 | y to add to the position |
| 8 | | pixels, one byte each, top row first |

Colour 255 is clear.

### Palette

A picture of 390×2 that is not packed. Its 780 bytes are `VGA palette`, the byte 0x1A, and 256 colours of red, green and blue, 0 to 63.

### Packing

Packed pixels start with the size of the whole picture with its headers (2 bytes) and a marker byte. The packed data is that size minus 11 bytes long.

- **Marker:** the marker is followed by a colour and a count. Any other byte is a plain pixel. A pixel with the same value as the marker has to be written as a run.
- **Clear pixels (Rose Tattoo):** each row is pairs of counts: a number of clear pixels, a number of plain ones, and the plain ones. If the clear pixels reach the end of the row, no second count follows. The marker is there but not used.

### Animation

A VDA file starts with the palette. The pieces after it have this header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width − 1 |
| 2 | 2 | height − 1 |
| 4 | 1 | 0 = plain, 2 = packed with the marker |
| 5 | 2 | x on the screen |
| 7 | 1 | y on the screen |

The screen is 320×200. The first piece is normally a full screen. Other pieces are drawn over the frame before, and 255 leaves a pixel as it was. In the first piece 255 can be a real colour.

A VDX file is a list of 16-bit numbers:

| Value | Meaning |
|---|---|
| 0xFFFF | the frame is complete |
| 0xFFFE | end of the animation |
| below 0x8000 | draw this piece. The palette is not counted. |
| 0x8000 + n | draw piece n at another place. x and y follow, 2 bytes each. |

An animation can go on from the last frame of another file. It then has no full screen at the start.

## Open questions and notes

- For the byte at offset 4 of a VDA piece, ModdingWiki and Engie File Converter agree on the packing flag 2, seen in Bodyworks Voyager. ScummVM reads the same byte as in VGS: if it is not 0, it takes the piece as two pixels in a byte. The files of Serrated Scalpel are not packed, so both work there.
- Bodyworks Voyager also has separate `.pal` files. ModdingWiki found that the game does not seem to use them.

## Sources

- Date: <https://en.wikipedia.org/wiki/The_Lost_Files_of_Sherlock_Holmes:_The_Case_of_the_Serrated_Scalpel>
- [Visage Format](https://moddingwiki.shikadi.net/wiki/Visage_Format)
- [Visage Animation Format](https://moddingwiki.shikadi.net/wiki/Visage_Animation_Format)
- [RRM rooms](https://moddingwiki.shikadi.net/wiki/RRM_Format_%28Mythos_Software%29)
- [`FileFramesMythosVgs.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Mythos/FileFramesMythosVgs.cs)
- [`FileFramesMythosVda.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Mythos/FileFramesMythosVda.cs)
- [`FileImgMythosLbv.cs`](https://github.com/Nyerguds/EngieFileConverter/blob/215f3779028c653f50221e5cd0da04ecee76d054/EngieFileConverter/Domain/FileTypes/Mythos/FileImgMythosLbv.cs)
- [`image_file.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/image_file.cpp)
- [`animation.cpp`](https://github.com/scummvm/scummvm/blob/b2a3af88fa394bd56495f4a84a6785d2d296fa37/engines/sherlock/animation.cpp)
