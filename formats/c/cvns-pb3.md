---
id: cvns-pb3
name: "CMVS engine picture PB3"
also_known_as: ["PB3", "PB3B", "JBP1"]
kinds: ["raster"]
extensions: ["pb3", "jbp"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2008"
date_basis: "sourced limit: the date of the oldest program that has it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# CMVS engine picture PB3

Pictures from the visual novel engine CMVS, which the Japanese maker Purple Software uses. It follows PB2. Eight types are known, among them two that hold only the changes from another picture. Types 2 and 3 use JBP1, a coding much like JPEG.

## How to recognise it

Starts with `PB3B`. The rest of the header is scrambled with bytes from the end of the file. A JBP1 picture can also be a file of its own, which starts with `JBP1`.

## Versions and variants

| Type | Contents |
|---|---|
| 1 | each channel on its own; blocks of one value are stored as one byte |
| 2, 3 | JBP1, with alpha in runs |
| 4 | not described in the sources read here |
| 5 | four packed planes of differences |
| 6, 8 | blocks that replace those of another picture |
| 7 | one packed stream of whole pixels |

JBP1 also stands on its own, with the ending `.jbp`, in a visual novel engine that GARbro calls SVIU System.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows types 1 to 3, 5, 6 and 8; for the last two it needs the other picture. It also shows JBP1 files |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the pictures into PNG |
| [ExtractData](https://github.com/lioncash/ExtractData) | unpacks the archives and turns the picture into a BMP |
| [CrySirror](https://github.com/xmoezzz/CrySirror) | plays the games again; shows types 1 to 3 and 5 to 8 and writes type 1 |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks the archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePB3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cmvs/ImagePB3.cs)
- [GARbro, `ImageJBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sviu/ImageJBP.cs): JBP1 as a file of its own
- [arc_unpacker, `pb3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/purple_software/pb3_image_decoder.cc) and [`jbp1.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/purple_software/jbp1.cc)
- [CMVS-Engine, `PB3B.cpp`](https://github.com/xmoezzz/CMVS-Engine/blob/a6bc9501d82264e228943f894af1b969ab98bee5/Pb3Decoder/Pb3Decoder/PB3B.cpp) and [`JBP1.cpp`](https://github.com/xmoezzz/CMVS-Engine/blob/a6bc9501d82264e228943f894af1b969ab98bee5/Pb3Decoder/Pb3Decoder/JBP1.cpp): from a rebuild of the engine
- [ExtractData, `PB3B.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/cpz/PB3B.cpp) and [`JBP1.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/cpz/JBP1.cpp)
- [CrySirror, `pb3.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-cmvs-native/src/format/pb3.rs): the only one of these with type 7. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it
- [Crass, `cmvs.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/cmvs/cmvs.cpp): dated August 2008

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CVNS engine picture PB2](../c/cvns-pb2.md): the format before it
- [SVIU GBP](../s/sviu-gbp.md) and [SVIU KBP](../s/sviu-kbp.md): other pictures of the engine that uses JBP1 files
- [CVNS engine picture PSB](../c/cvns-psb.md): another picture format of the engine
- [Cvns engine mask (MSK0)](../c/cvns-msk0.md): masks

## Technical specification

Numbers are little-endian. Bytes 8 to 0x33 are scrambled. The key is the last 47 bytes of the file: 44 bytes, then two for a XOR, then one that isn't used. Each byte is first XORed with the first of the two (even places) or the second (odd places); then the key byte for that place, counted from offset 8, is taken away.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `PB3B` |
| 0x04 | 4 | size of the data |
| 0x0C | 4 | types 6 and 8: place of the flags, counted from 0x20 |
| 0x18 | 4 | type 1: a kind (0x10); types 6 and 8: unpacked size |
| 0x1C | 2 | type |
| 0x1E | 2 | width |
| 0x20 | 2 | height |
| 0x22 | 2 | bits per pixel, 24 or 32 |
| 0x2C | 4 | place of the first part (flags, or alpha) |
| 0x30 | 4 | place of the second part (data) |

The packing is the LZSS of [PB2](../c/cvns-pb2.md): a window of 2,048 bytes, with flags and data in separate parts.

**Type 1.** Like type 2 of PB2, with blocks of 16 × 16 pixels.

**Types 2 and 3.** A JBP1 picture starts at 0x34. With 32 bits, alpha stands at the first place: a byte of alpha, and after 0 and 255 a byte with the number of pixels.

**Type 5.** At 0x34 are four pairs of places, for flags and data of blue, green, red and alpha, counted from 0x54. Every byte is the difference from the one before, through the whole plane.

**Type 7.** One packed stream of blue, green, red, alpha.

**Types 6 and 8.** At 0x34 stands the name of the other picture without ending, 32 bytes, XORed with 16 bytes that are the same in all files (they stand in the source). The unpacked stream has a mask with one bit for each block of 8 × 8 pixels, then the pixels of the blocks whose bit is 0. The other blocks come from the other picture.

**JBP1.**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `JBP1` |
| 0x04 | 4 | place of the tables |
| 0x08 | 4 | flags: bit 27 says that quantisation tables are there, bits 28 and 29 give the layout of the blocks |
| 0x10 | 2 | width |
| 0x12 | 2 | height |
| 0x1C | 4 | size of the coded DC values |
| 0x20 | 4 | size of the coded AC values |

At the place of the tables stand 16 frequencies of 32 bits for the DC values, 16 for the AC values, and 16 bytes used to read the runs. The Huffman codes are built from the frequencies. Then come two quantisation tables of 64 bytes, for brightness and colour, and the two streams of bits, read from the lowest bit. As in JPEG, blocks of 8 × 8 go through a cosine transform, and colour is stored at half the size.

## Open questions and notes

- Type 4: ExtractData knows the number but only copies the file, and GARbro and CrySirror refuse it.

## Sources

- [GARbro, `ImagePB3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cmvs/ImagePB3.cs)
- [arc_unpacker, `pb3_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/purple_software/pb3_image_decoder.cc)
- [`jbp1.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/purple_software/jbp1.cc)
- [CMVS-Engine, `PB3B.cpp`](https://github.com/xmoezzz/CMVS-Engine/blob/a6bc9501d82264e228943f894af1b969ab98bee5/Pb3Decoder/Pb3Decoder/PB3B.cpp)
- [`JBP1.cpp`](https://github.com/xmoezzz/CMVS-Engine/blob/a6bc9501d82264e228943f894af1b969ab98bee5/Pb3Decoder/Pb3Decoder/JBP1.cpp)
- [ExtractData, `PB3B.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/cpz/PB3B.cpp)
- [`JBP1.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/cpz/JBP1.cpp)
- [CrySirror, `pb3.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-cmvs-native/src/format/pb3.rs)
- [Crass, `cmvs.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/cmvs/cmvs.cpp)
- [GARbro, `ImageJBP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Sviu/ImageJBP.cs)
