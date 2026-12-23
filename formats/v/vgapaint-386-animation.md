---
id: vgapaint-386-animation
name: "VGAPaint 386 animation"
also_known_as: ["VPAN", "VP386 animation"]
kinds: ["animation"]
extensions: ["van"]
mime_types: []
platforms: ["DOS"]
developers: ["Avery Lee"]
first_released: "<=1996"
date_basis: "sourced"
registry_ids:
  just_solve: "VGAPaint 386 Animation"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# VGAPaint 386 animation

Animations from VGAPaint 386, a drawing program for DOS by Avery Lee, who later wrote VirtualDub. The program was modelled on Deluxe Paint IV for the Amiga.

## How to recognise it

Begins with `VPAN`, followed by the size of the header, which should be 837 (`45 03 00 00`). TrID also finds `VPFR` in all the files, and `VPAD` in those with sound.

## Versions and variants

There are files with and without sound. A frame can be packed in four ways, listed below. The program writes all four, but its own loader only opens the first two. The two others are probably meant for its separate players, Athena and Apollo.

## What opens it

| Program | What it does |
|---|---|
| VGAPaint 386 (open source) | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [VGAPaint 386 source code, `vp386src.zip`](https://www.bttr-software.de/products/vp386/vp386src.zip), release 1.4, 5 July 1998. The structures are in `ANIMIO.H`, the reader and writer in `ANIMIO.C`, the run-length packing in `PICTURE.C` and the Huffman code in `LOSSYLZ.C`

## Samples

None found yet.

## Original software

- [VGAPaint 386 at BTTR Software](https://www.bttr-software.de/products/vp386/): the full program with its source code, free under the GNU GPL version 2

## Related formats

- [VGAPaint 386 font](../v/vgapaint-386-font.md)
- [VGAPaint 386 COM program](../v/vgapaint-386-com-program.md)

## Technical specification

From the program's source. All numbers are 4 bytes, low byte first, unless it says otherwise. The structures have no padding.

The file is a header and then a row of blocks. Every block starts with a name of 4 letters and a length. A reader should skip blocks that it doesn't know.

**Header, `VPAN`, 837 bytes:**

| Offset | Size | What it is |
|---|---|---|
| 0 | 4 | `VPAN` |
| 4 | 4 | size of this header |
| 8 | 4 | number of frames |
| 12 | 4 | speed: the time for a frame, in 1/65536 of a second |
| 16 | 4 | width |
| 20 | 4 | height |
| 24 | 4 | flags, 0 |
| 28 | 768 | palette: 256 colours |
| 796 | 32 | one bit for each palette colour, a setting of the program |
| 828 | 4 | size of the sound, or 0 |
| 832 | 4 | samples a second; the program writes 11025 |
| 836 | 1 | sound channels |

**Frame, `VPFR`:** the length of this block header (16), flags, and the size of the packed frame, which follows. The length does not count the packed data. The low byte of the flags is the packing:

- **0:** not packed, one byte a pixel, rows from the top.
- **1:** run-length. Each row is packed by itself. `80 nn` fills the whole row with colour `nn`. Otherwise it is as in [ILBM](../i/ilbm.md): 0 to 127 means that one more than this many bytes follow as they are, and 129 to 255 means that the next byte is repeated 257 minus this many times.
- **2:** changes from the last frame ("Temporal 1"), in tiles of 4 × 4 pixels, by row from the top left. The frame starts with the size of the codes, 4 bytes; then come the codes, and then the new tiles, 16 bytes each. The codes are read from the highest bit:

| Code | Where the tile comes from |
|---|---|
| `00` | the next new tile |
| `01` | the last frame, same place |
| `100` | this frame, the tile to the left |
| `101` | this frame, the tile above |
| `1100` | the last frame, the tile above |
| `1101` | the last frame, the tile below |
| `1110` | the last frame, the tile to the left |
| `1111` | the last frame, the tile to the right |

- **3:** differences with a Huffman code. Each pixel is stored as the difference from the one to its left, and then those are stored as the difference from the one above. The frame starts with 16 code lengths of 4 bits each, low half first. They unpack the 256 code lengths of the second code, which unpacks the pixels. Codes are at most 12 bits long, and are given out in order of length and then of value. The bits are kept in words of 2 bytes, low byte first, read from the highest bit. The unpacked lengths and the pixels are each padded to a whole word.

**Palette, `VPPL`:** the length, 776, and 768 bytes with the palette for the frames that follow. With a length of 0, the frames go back to the palette of the header.

**Sound, `VPAD`:** the length with the samples, a sequence number, one byte each for channel, position from left to right (-127 to 127), volume and padding, the number of bytes of sound, and the sound.

## Open questions and notes

- The size of the header, 837, is worked out from the source. It has not been seen on a real file.
- The source also has a test of a lossy packing for single pictures, with the signature `VPLZ`. It is only reached through a hidden debug key and writes to `DUMP.BIN`.

## Sources

- Date: <https://fileformats.archiveteam.org/wiki/VGAPaint_386_Animation> (1996 or earlier)
- <https://www.bttr-software.de/products/vp386/>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `VGAPaint 386 Animation`, `VGAPaint 386 Animation (with audio)`
- [VGAPaint 386 source code, `vp386src.zip`](https://www.bttr-software.de/products/vp386/vp386src.zip), release 1.4, 5 July 1998, read 2026-12-23
