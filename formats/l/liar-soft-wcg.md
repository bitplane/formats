---
id: liar-soft-wcg
name: "Liar-soft WCG picture"
also_known_as: ["WG"]
kinds: ["raster"]
extensions: ["wcg"]
mime_types: []
platforms: ["Windows"]
developers: ["Liar-soft"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# Liar-soft WCG picture

A 32-bit picture from the engine of the Japanese maker Liar-soft, which tools call LiosGame or codeX RScript. The picture is stored in two halves, each as numbers into a table of 16-bit values.

## How to recognise it

The file starts with `WG`. In the next 16-bit number the low four bits are 1. Bytes 4 and 5 are 0x20 and 0.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows and writes it |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns it into PNG |
| [LiarsoftTool](https://github.com/Love-in-idleness/LiarsoftTool) | turns it into PNG and back |
| [VisualNoveltools](https://github.com/yy487/VisualNoveltools/tree/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/liar-soft) | its `liar-soft` folder has a reader in Rust |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageWCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Liar/ImageWCG.cs): with a writer
- [arc_unpacker, `cg_decompress.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/liar_soft/cg_decompress.cc) for the packing and [`wcg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/liar_soft/wcg_image_decoder.cc)
- [LiarsoftTool, `cg_decompress.cpp`](https://github.com/Love-in-idleness/LiarsoftTool/blob/c1c21fe77f9661616ee9572d4cd553ce0d99527f/src/cg_decompress.cpp): a comment gives the place in a game's program where the big table was checked. Its repository has files for AI agents (`AGENTS.md`)
- [VisualNoveltools, `wcg.rs`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/liar-soft/src/wcg.rs)
- [Crass, `LiosGame.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/LiosGame/LiosGame.cpp): dated April 2009, names the engine

## Samples

None recorded yet.

## Original software

- [Sekien no Inganock, full voice edition](https://archive.org/details/sekien-no-inganock-fvr) (Liar-soft, 2007, Windows)
- [Shikkoku no Sharnoth, full voice edition](https://archive.org/details/shikkoku-no-sharnoth-fvr-what-a-beautiful-tomorrow) (Liar-soft, 2008, Windows)

Both are games for adults, and GARbro names both among the games of this engine. None of them was opened for this page.

## Related formats

- [Liar-soft LIM picture](../l/liar-soft-lim.md): the sister format, with the same packing

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `WG` |
| 0x02 | 2 | flags; the low four bits are 1 |
| 0x04 | 2 | bits per pixel, 32 |
| 0x06 | 2 | meaning not known; GARbro writes 0x4000 |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | | two packed blocks |

The first block gives the red and alpha bytes of all pixels, the second the blue and green bytes. A pixel in memory is blue, green, red, alpha; the alpha byte is stored with its bits inverted. The top row comes first.

**A block:**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | unpacked size, 2 × the number of pixels |
| 0x04 | 4 | packed size |
| 0x08 | 2 | number of values in the table |
| 0x0A | 2 | meaning not known |
| 0x0C | 2 each | the table |
| | | the packed bits |

**Packed bits**, read from the top bit. A small table has numbers with *a* = 3 and a limit of 6, a big table *a* = 4 and a limit of 14.

1. Read *a* bits, the length *n*. If *n* is 0, read 4 bits and add 2: that is how often the value is repeated. Then read *n* again.
2. If *n* is 1, the next bit is the number of the value in the table.
3. If *n* − 1 is below the limit, the number is a 1 bit followed by the next *n* − 1 bits.
4. If not, count 1 bits up to the next 0 bit and add them to *n* − 1. The number is then a 1 bit followed by as many bits.

GARbro's writer sorts the table so that the most common values come first and get the shortest numbers.

## Open questions and notes

- **Where a table counts as big:** GARbro says from 0x1002 values on (0x1001 in its reader for LIM), arc_unpacker from 0x1000, LiarsoftTool from 0x1001, after a look into a game's program.
- arc_unpacker also asks for certain bits of the flags (0x40 set, 0x80 and 0x100 not set).

## Sources

- [GARbro, `ImageWCG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Liar/ImageWCG.cs)
- [arc_unpacker, `cg_decompress.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/liar_soft/cg_decompress.cc)
- [`wcg_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/liar_soft/wcg_image_decoder.cc)
- [LiarsoftTool, `cg_decompress.cpp`](https://github.com/Love-in-idleness/LiarsoftTool/blob/c1c21fe77f9661616ee9572d4cd553ce0d99527f/src/cg_decompress.cpp)
- [VisualNoveltools, `wcg.rs`](https://github.com/yy487/VisualNoveltools/blob/d5df8524610d11c08ee8f5c4aa42a7e8772d8fd9/liar-soft/src/wcg.rs)
- [Crass, `LiosGame.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/LiosGame/LiosGame.cpp)
