---
id: kid-prt
name: "KID PRT picture"
also_known_as: ["PRT", "CPS"]
kinds: ["raster"]
extensions: ["prt", "cps"]
mime_types: []
platforms: ["Windows"]
developers: ["KID"]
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

# KID PRT picture

The picture file of the Windows visual novels of the Japanese company KID. It is a bitmap without packing, with an alpha channel if needed. In the games' archives it is often wrapped as a CPS file, which is packed and scrambled.

## How to recognise it

A PRT file starts with `PRT` and a zero byte; the u16 at 4 is 101 or 102. A CPS file starts with `CPS` and a zero byte, and has `bmp` and a zero byte at 16.

## Versions and variants

| Version | Difference |
|---|---|
| 101 | header of 20 bytes |
| 102 | the header also has a place and a second size |

CPS is a wrapper around a PRT file, not another picture format.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows PRT files, and opens CPS files from the games' archives |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | converts PRT, and unwraps CPS |
| [kidfile](https://github.com/malucard/kidfile) | decodes PRT with 8 and 24 bits |
| [CrySirror](https://github.com/xmoezzz/CrySirror) | decodes both; checked by its author against the program of one game. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unwraps CPS |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePRT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImagePRT.cs)
- [arc_unpacker, `prt_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kid/prt_image_decoder.cc) and [`cps_file_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kid/cps_file_decoder.cc); the packing is in [`lnd_file_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kid/lnd_file_decoder.cc)
- [kidfile, `prt.rs`](https://github.com/malucard/kidfile/blob/5e8d31ce89a42f5ae6f4007840dfd8620061359b/kidfile/src/image_formats/prt.rs)
- [CrySirror, `prt.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/prt.rs) and [`cps.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/cps.rs): says what the game's own program reads
- [Crass, `kid.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/kid/kid.cpp): the CPS wrapper

## Samples

None recorded yet.

## Original software

- [Ever17, demo](https://archive.org/details/ever17-us-demo-trial), Hirameki, for Windows, in English
- [Ever17](https://archive.org/details/ever-17-3), for Windows, in English
- [Memories Off](https://archive.org/details/memooffpc), February 2001, for Windows
- [Memories Off 2nd](https://archive.org/details/MO2NDJap), December 2002, for Windows

None of them was opened for this page.

## Related formats

- [KID BIP picture](../k/kid-bip.md): the pictures of the console versions
- [BMP](../b/bmp.md): the pixels are stored in the same way

## Technical specification

All numbers have the low byte first.

**PRT.**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PRT`, 0 |
| 4 | 2 | version, 101 or 102 |
| 6 | 2 | bits for each pixel: 8, 24 or 32 |
| 8 | 2 | place of the palette |
| 10 | 2 | place of the pixels |
| 12 | 2 | width |
| 14 | 2 | height |
| 16 | 4 | not 0 = there is an alpha channel |
| 20 | 4 | version 102: left edge |
| 24 | 4 | version 102: top edge |
| 28 | 4 | version 102: width of the stored pixels, or 0 |
| 32 | 4 | version 102: height of the stored pixels, or 0 |

If the second size is set and differs from the first, the pixels cover only a part of the picture: the first size is the whole surface, and the pixels go to the given place in it. This is how CrySirror describes the game's own program. arc_unpacker and kidfile return just the stored part.

The palette has 256 entries of B, G, R and an unused byte. The rows are stored from the bottom up, each filled to a multiple of 4 bytes; with 24 and 32 bits the order is B, G, R. The alpha channel follows the pixels: one byte for each pixel, from the top row down, without filling.

**CPS.** A header of 20 bytes, then the data, then a last u32:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `CPS`, 0 |
| 4 | 4 | size of the file |
| 8 | 2 | version, 102 |
| 10 | 2 | bit 0 = packed |
| 12 | 4 | unpacked size |
| 16 | 4 | `bmp`, 0 |

The last u32 less 7534682 (hex) is the place *p* of a word that is part of the key, or 0 if the file is not scrambled. The key starts as the word at *p* plus *p* plus 3786425 (hex). From offset 16 on, each u32 but the one at *p* is reduced by the key and by the size of the file; after each word the key becomes key x 41C64E6D + 9B06 (hex). The key thus stands in the file, and nothing more is needed.

The packed data are a row of commands. The first byte *b* says what to do:

| Highest bits of *b* | Command |
|---|---|
| 11 | repeat one byte: (*b* and 31) + 2 times; if bit 5 is set, 32 x the next byte is added to the number. The byte to repeat comes last |
| 10 | copy ((*b* >> 2) and 15) + 2 bytes from what is already unpacked; the distance is 256 x (*b* and 3) + the next byte + 1 |
| 01 | repeat a pattern: the next byte + 1 is the number of times, (*b* and 63) + 2 the length of the pattern, which follows |
| 00 | (*b* and 31) + 1 plain bytes; if bit 5 is set, 32 x the next byte is added to the number |

## Open questions and notes

- GARbro, arc_unpacker and Crass treat 32 bits; kidfile and CrySirror refuse it, and CrySirror says that the game's program does so too.
- Bit 1 of the value at 10 in a CPS file stands for a second packing. GARbro calls it Lnd16, but neither GARbro nor Crass can unpack it.

## Sources

- Date: no source
- [GARbro, `ImagePRT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Kid/ImagePRT.cs)
- [arc_unpacker, `prt_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kid/prt_image_decoder.cc)
- [`cps_file_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kid/cps_file_decoder.cc)
- [`lnd_file_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/kid/lnd_file_decoder.cc)
- [kidfile, `prt.rs`](https://github.com/malucard/kidfile/blob/5e8d31ce89a42f5ae6f4007840dfd8620061359b/kidfile/src/image_formats/prt.rs)
- [CrySirror, `prt.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/prt.rs)
- [`cps.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-kid/src/cps.rs)
- [Crass, `kid.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/kid/kid.cpp)
