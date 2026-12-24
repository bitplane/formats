---
id: cvns-pb2
name: "CVNS engine picture PB2"
also_known_as: ["PB2", "PB2A"]
kinds: ["raster"]
extensions: ["pb2"]
mime_types: []
platforms: ["Windows"]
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
needs: ["date", "samples", "documentation", "original software"]
---

# CVNS engine picture PB2

Pictures from the visual novel engine CVNS (later CMVS), which the Japanese maker Purple Software uses. Six types share one header: packed in planes or blocks, packed like a JPEG, or as several frames or parts in one file.

## How to recognise it

Starts with `PB2A`. The rest of the header is scrambled with bytes from the end of the file.

## Versions and variants

| Type | Contents |
|---|---|
| 1 | channel after channel in blocks of 8 × 8, in one packed stream |
| 2 | each channel on its own; blocks of one value are stored as one byte |
| 3, 4 | JBP1, a coding like JPEG, with alpha in runs |
| 5 | a first picture in four planes, then frames that replace blocks of it |
| 6 | several parts with names |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows types 1 to 4, and the first part of type 6 |
| [ExtractData](https://github.com/lioncash/ExtractData) | unpacks the archives and turns all six types into BMP |
| [CrySirror](https://github.com/xmoezzz/CrySirror) | plays the games again and shows all six types |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePB2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cmvs/ImagePB2.cs)
- [ExtractData, `PB2A.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/cpz/PB2A.cpp): an older reader, with all six types
- [CrySirror, `pb2.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-cmvs-native/src/format/pb2.rs): notes say it was checked against the analysed program. Its repository has files for Claude (`CLAUDE.md`), and some commits are marked as written with it

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CMVS engine picture PB3](../c/cvns-pb3.md): the later format, with the description of JBP1
- [Cvns engine mask (MSK0)](../c/cvns-msk0.md): masks
- [CVNS engine picture PSB](../c/cvns-psb.md): another picture format of the engine

## Technical specification

Numbers are little-endian. Bytes 8 to 31 are scrambled. The key is the last 27 bytes of the file: 24 bytes, then two more for a XOR, then one that isn't used. Each byte is first XORed with the 25th key byte (even places) or the 26th (odd places); then the key byte for that place, counted from offset 8, is taken away.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `PB2A` |
| 4 | 4 | size of the data |
| 8 | 4 | number of frames or parts |
| 12 | 4 | place of the differences (type 5) |
| 16 | 2 | type |
| 18 | 2 | width |
| 20 | 2 | height |
| 22 | 2 | bits per pixel, 24 or 32 |
| 24 | 4 | place of the flags |
| 28 | 4 | place of the data |

**Packing.** LZSS with a window of 2,048 bytes of zeroes, with writing started at 0x7DE. The flags stand in one part of the file and the data in another. Flags are read from the highest bit: 0 is a plain byte, 1 a copy. A copy is a 16-bit number: the upper 11 bits are the place in the window, the lower 5 the length less 3.

**Type 1.** One stream with all of blue, then green, red and alpha, each in blocks of 8 × 8 pixels from left to right and top to bottom.

**Type 2.** The parts of each channel are found through tables of sizes at the two places. A mask has one bit for each block of 8 × 8. Blocks of a single value take one byte from a list; the others come from the packed stream.

**Types 3 and 4.** A JBP1 picture starts at 32. With 32 bits, alpha stands at the place of the flags: a byte of alpha, and after 0 and 255 a byte with the number of pixels.

**Type 5.** At 32 are four pairs of places, for flags and data of four planes, counted from 64. With the four unpacked bytes *a*, *b*, *c*, *d* of a pixel, the last one is alpha; red is *c* XOR *d*, green is *b* XOR red, blue is *a* XOR green. Each further frame has its own packed stream: a mask of the 8 × 8 blocks that change (bit 0), then their pixels.

**Type 6.** Each part has a name and its own packed stream. The first is stored like the first picture of type 5; the others replace blocks of 8 × 8 with pixels of four bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePB2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Cmvs/ImagePB2.cs)
- [ExtractData, `PB2A.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/cpz/PB2A.cpp)
- [CrySirror, `pb2.rs`](https://github.com/xmoezzz/CrySirror/blob/fa82e8bacf09db898fb776bca1ec2e3f7bfbde54/crates/crysirror-cmvs-native/src/format/pb2.rs)
