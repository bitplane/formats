---
id: impdraw-screen
name: "ImpDraw v2 screen (Amstrad CPC)"
also_known_as: ["iMPdraw v2", "iMP v2"]
kinds: ["raster"]
extensions: ["scr"]
mime_types: []
platforms: ["Amstrad CPC", "Amstrad CPC Plus"]
developers: ["AsT", "iMPact"]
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

# ImpDraw v2 screen (Amstrad CPC)

A picture for the Amstrad CPC that fills the whole display with the border, and shows itself when it is run. It is a BASIC program of 32 KB that holds a small loader, the colours and the video memory. ImpDraw v2 by AsT of the group iMPact made it.

## How to recognise it

The file has the 128-byte header of the CPC's disk system, with the ending `SCR`, the file type 0 (BASIC) and the load address `0170` (hexadecimal). The first line of the program is a remark with `iMP v2`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GrafX2](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/cpcformats.c) | reads it, and writes it when the picture is larger than 16 KB |
| [ConvImgCpc](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/Interfaces/Main.cs) | reads it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Le format ImpDraw v2](http://orgams.wikidot.com/le-format-impdraw-v2) (French), by the author: the addresses of all parts
- [ConvImgCpc: `Main.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/Interfaces/Main.cs) and [GrafX2: `cpcformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/cpcformats.c): two readers

## Samples

None recorded yet.

## Original software

Not found. The Internet Archive and GitHub were searched for the name, and the author's page has no link to the program.

## Related formats

- [ConvImgCpc screen (SCR, CMP)](../c/convimgcpc-screen.md): a later tool with its own loader
- [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md): the plain screen

## Technical specification

All positions are addresses in the computer's memory, in hexadecimal. The offset in the file is the address - `0170` + `80`. Nothing is packed.

| Address | Meaning |
|---|---|
| `0170` | two lines of BASIC and the loader |
| `0184` | screen mode + `0E` |
| `018D` | pairs of a register and its value for the video chip |
| `01AC` | 1 for the colours of a CPC Plus, 0 for the older kind |
| `01FC` | jump to the wait for a key; other programs may put their own jump here |
| `0200` to `7FFF` | the video memory |
| `0801` | 16 colours of the CPC Plus, 2 bytes each |
| `7F00` | 16 colours of the older CPC, 1 byte each |

The two sets of colours lie in gaps of the video memory that the display doesn't show. A colour of the Plus has red in the high half and blue in the low half of the first byte, and green in the second. The older colours are numbers for the video hardware, stored as the character with that code.

The usual size is 96 bytes by 272 lines: 384 × 272 pixels in mode 1. The order of the lines is told under [ConvImgCpc screen (SCR, CMP)](../c/convimgcpc-screen.md).

## Open questions and notes

- GrafX2 takes the size from the values for the video chip; ConvImgCpc always takes 96 bytes by 272 lines.

## Sources

- Date: no source
- [Le format ImpDraw v2](http://orgams.wikidot.com/le-format-impdraw-v2)
- [ConvImgCpc: `Main.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/Interfaces/Main.cs)
- [GrafX2: `cpcformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/cpcformats.c)
