---
id: cpc-imp-animation
name: "IMP animation (Amstrad CPC)"
also_known_as: ["imp animation", "imp tiles"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["imp"]
mime_types: []
platforms: ["Windows", "Amstrad CPC"]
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
needs: ["date", "samples", "documentation"]
---

# IMP animation (Amstrad CPC)

A row of small pictures of one size for the Amstrad CPC: the frames of an animation, or tiles. The three bytes at the end tell the size and the number.

## How to recognise it

A file with the 128-byte header of the CPC's disk system and the ending `IMP`. The length must fit: file length - 131 = number of pictures × width in bytes × height.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ConvImgCpc](https://github.com/IMPact-Scene/ConvImgCpc) | reads and writes it, as an animation or as tiles of 16 × 16, 32 × 16 or 32 × 32 pixels |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ConvImgCpc: `ImageCpc.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/Interfaces/ImageCpc.cs), `SauveImp` and `SauveTiles`, and [`Main.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/Interfaces/Main.cs): writer and reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [ConvImgCpc screen (SCR, CMP)](../c/convimgcpc-screen.md): the screens of the same program

## Technical specification

After the disk header come the pictures without gaps. A picture is stored line by line from the top, unlike a CPC screen, and each line has its bytes from left to right. The pixels in a byte are as in the [CPC screens](../c/convimgcpc-screen.md). Nothing is packed.

The last three bytes are the width in bytes, the height in lines and the number of pictures.

The file has neither the screen mode nor the colours.

## Open questions and notes

- One search of public code found no other reader.

## Sources

- Date: no source
- [ConvImgCpc: `ImageCpc.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/Interfaces/ImageCpc.cs)
- [`Main.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/Interfaces/Main.cs)
