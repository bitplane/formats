---
id: convimgcpc-screen
name: "ConvImgCpc screen (SCR, CMP)"
also_known_as: ["ConvImgCPC", "PKSL", "PKS3", "PKSP", "PKVL", "PKVP"]
kinds: ["raster"]
extensions: ["scr", "cmp"]
mime_types: []
platforms: ["Windows", "Amstrad CPC", "Amstrad CPC Plus"]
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
needs: ["date", "samples"]
---

# ConvImgCpc screen (SCR, CMP)

Pictures from ConvImgCpc, a Windows program that turns pictures into screens for the Amstrad CPC. A `.scr` file is a copy of the video memory with the colours and a small program for the display hidden in its gaps. A `.cmp` file is a packed screen.

## How to recognise it

There is no signature at the start of a `.scr` file. After the 128-byte header of the CPC's disk system, its own reader looks at four bytes of the display program (hexadecimal):

| Offset | Bytes | Kind |
|---|---|---|
| `07D0` | `3A D0 D7 CD` | normal screen, older colours |
| `07D0` | `F3 01 11 BC` | normal screen, CPC Plus |
| `0611` | `21 47 08 CD` | large screen, older colours |
| `0621` | `F3 01 11 BC` | large screen, CPC Plus |

A packed screen may start with `PKSL`, `PKS3`, `PKSP`, `PKVL` or `PKVP`.

## Versions and variants

| Mark | What it holds | Source |
|---|---|---|
| `PKSL` | normal screen, older colours | [`BitmapCpc.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/BitmapCpc.cs) |
| `PKS3` | normal screen in mode 3 | as above |
| `PKSP` | normal screen, CPC Plus | as above |
| `PKVL` | large screen, older colours | as above |
| `PKVP` | large screen, CPC Plus | as above |
| `PKUL`, `PKUP` | small screen, 256 × 192 pixels | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |

## What opens it

| Program | What it does |
|---|---|
| [ConvImgCpc](https://github.com/IMPact-Scene/ConvImgCpc) | reads and writes both kinds |
| [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) | reads both kinds |
| [GrafX2](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/cpcformats.c) | reads the plain kind with its colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ConvImgCpc: `BitmapCpc.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/BitmapCpc.cs) and [`SauveImage.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/SauveImage.cs): reader, and writer with the display programs
- [ConvImgCpc: `PackModule.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/PackModule.cs): the packing
- [GrafX2: `cpcformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/cpcformats.c): the display program of the large screen, line by line
- [RECOIL: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `UnpackConvImgCpc` and `DecodeAmstradScrPk`: a second reader of the packed kind

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Amstrad CPC screen dump](../a/amstrad-cpc-screen-dump.md): the plain screen without colours
- [ImpDraw v2 screen (Amstrad CPC)](../i/impdraw-screen.md): another screen that shows itself
- [Amstrad plus SCR + KIT](../a/amstrad-plus-scr-kit.md): colours of the CPC Plus in a second file

## Technical specification

Offsets are after the disk header and in hexadecimal; numbers are low byte first.

**Order of the lines.** A normal screen has 80 bytes by 200 lines: the byte at column x of line y is at (y / 8, rounded down) × 80 + (y modulo 8) × `0800` + x. A large screen has 96 bytes by 272 lines, with 96 in place of 80, and from line 128 on `3800` is added.

**Pixels.** The bits of a colour are spread over the byte.

| Mode | Pixels in a byte | Bits, for colour bit 0 first |
|---|---|---|
| 0 | 2 | left pixel: bits 7, 3, 5, 1; right pixel: bits 6, 2, 4, 0 |
| 1 | 4 | first pixel: bits 7, 3; then 6, 2; 5, 1; 4, 0 |
| 2 | 8 | the top bit is the left pixel |

In the modes called EGX the lines take turns: modes 0 and 1 (mode byte 3) or modes 1 and 2 (mode byte 4).

**Colours.** They start at `17D0` in a normal screen and at `0600` in a large one. First comes a byte with the mode; for a CPC Plus it also has the bits `8C` set. Then come 16 colours. An older colour is one byte with a number from 0 to 26: green × 9 + red × 3 + blue, each 0 (dark), 1 (half) or 2 (full). A colour of the CPC Plus is 2 bytes: red in the high half and blue in the low half of the first, green in the second.

**Packed screens.** With `PKSL`, a mode byte and 16 older colours follow the mark, and the packed data starts at `15`. With the other marks it starts at 4, and the colours are in the unpacked screen at the places above. The bytes of a `PKSL` screen run down a column from line 0 to 199, then the next column. In the others they are in the order of the video memory. A `.cmp` file can also be the packed data alone, with or without the code to unpack it on the CPC.

The packing named "Standard" has flag bytes for 8 steps each, lowest bit first. A flag 0 means that one byte follows as it is. A flag 1 is a copy of bytes that are already out:

| First byte, in bits | More bytes | Length | Distance |
|---|---|---|---|
| `1LLLDDDD` | 1 | LLL + 3 | 12 bits (D, next byte) + 1 |
| `01DDDDDD` | 0 | 2 | D + 1 |
| `001LLLLL` | 1 | L + 2 | next byte + 1 |
| `0001DDDD` | 2 | third byte + 1 | 12 bits (D, second byte) + 1 |
| `00001111` | 1 | next byte + 1 | the same as the length |
| `0000NNNN`, N from 2 to 14 | 0 | N | N |
| `00000001` | 0 | 256 | 256 |
| `00000000` | 0 | end of the data | |

Distances count bytes back from the place that is written next. The program can also pack with ZX0 and ZX1, and those files don't name their method.

## Open questions and notes

- For the third letter ConvImgCpc also accepts `O`, and takes it as CPC Plus.
- ConvImgCpc and RECOIL know different sets of marks: `PKUL` and `PKUP` are only in RECOIL.
- The same program writes the frames of [IMP animation (Amstrad CPC)](../c/cpc-imp-animation.md).

## Sources

- Date: no source
- [ConvImgCpc: `BitmapCpc.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/BitmapCpc.cs)
- [`SauveImage.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/SauveImage.cs)
- [ConvImgCpc: `PackModule.cs`](https://github.com/IMPact-Scene/ConvImgCpc/blob/41c5f80f0044fde795d64d652aef7cfd5e34c3f5/ConvImgCpc/PackModule.cs)
- [GrafX2: `cpcformats.c`](https://github.com/miniupnp/grafx2/blob/94b1babf194ad681c9b7ae8e4965bcdbb25ce981/src/cpcformats.c)
- [RECOIL: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
