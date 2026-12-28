---
id: liar-soft-lim
name: "Liar-soft LIM picture"
also_known_as: ["LM"]
kinds: ["raster"]
extensions: ["lim"]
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

# Liar-soft LIM picture

A 16-bit or 32-bit picture from the engine of the Japanese maker Liar-soft, which tools call LiosGame or codeX RScript. It uses the packing of the [WCG](../l/liar-soft-wcg.md) format.

## How to recognise it

The file starts with `LM`. In the next 16-bit number the low four bits are 2 or 3.

## Versions and variants

- **16-bit:** colours with 5, 6 and 5 bits, and an alpha plane of its own if there is one.
- **32-bit:** four planes, each packed for itself.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both kinds |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns the 16-bit kind into PNG |
| [LiarsoftTool](https://github.com/Love-in-idleness/LiarsoftTool) | turns both kinds into PNG or WebP; writes the 32-bit kind |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives; it lists `.lim` among its files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageLIM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Liar/ImageLIM.cs)
- [arc_unpacker, `lim_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/liar_soft/lim_image_decoder.cc) and [`cg_decompress.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/liar_soft/cg_decompress.cc)
- [LiarsoftTool, `lim_decoder.cpp`](https://github.com/Love-in-idleness/LiarsoftTool/blob/c1c21fe77f9661616ee9572d4cd553ce0d99527f/src/lim_decoder.cpp): its comments give the places in a game's program that were checked. Its repository has files for AI agents (`AGENTS.md`)
- [Crass, `LiosGame.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/LiosGame/LiosGame.cpp): dated April 2009

## Samples

None recorded yet.

## Original software

- [Sekien no Inganock, full voice edition](https://archive.org/details/sekien-no-inganock-fvr) (Liar-soft, 2007, Windows)
- [Shikkoku no Sharnoth, full voice edition](https://archive.org/details/shikkoku-no-sharnoth-fvr-what-a-beautiful-tomorrow) (Liar-soft, 2008, Windows)

Both are games for adults, and GARbro names both among the games of this engine. None of them was opened for this page.

## Related formats

- [Liar-soft WCG picture](../l/liar-soft-wcg.md): the sister format; its page describes the packing

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `LM` |
| 0x02 | 2 | flags |
| 0x04 | 2 | 16 = 16-bit colours; anything else is the 32-bit kind (LiarsoftTool writes 24) |
| 0x06 | 2 | arc_unpacker takes it as the bits per colour and wants 8; the others don't use it |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | | blocks |

| Bits of the flags | Meaning |
|---|---|
| 0 to 3 | 2 or 3 |
| 4 | there are colours |
| 5 to 7 | in the 16-bit kind: any set = the colours are packed |
| 8 | in the 16-bit kind: there is an alpha plane |
| 9 to 11 | in the 16-bit kind: any set = the alpha plane is packed |

Packed blocks are built as in [Liar-soft WCG picture](../l/liar-soft-wcg.md). Where a block is for one plane, the values of its table have one byte instead of two and the table always counts as small.

**16-bit kind:** the colours come first, as a plain or a packed block of 16-bit values with blue in the low bits. The alpha plane follows, one byte per pixel, with its bits inverted.

**32-bit kind:** four packed planes in the order alpha, red, green, blue. The alpha bytes are inverted.

The top row comes first.

## Open questions and notes

- **Colours missing:** after a game's program, LiarsoftTool skips the three colour planes of the 32-bit kind if bit 4 of the flags isn't set. GARbro always reads all four.
- **Transparent green:** without an alpha plane, LiarsoftTool makes the pure green 0x07E0 transparent, after a game's program. GARbro doesn't.

## Sources

- [GARbro, `ImageLIM.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Liar/ImageLIM.cs)
- [arc_unpacker, `lim_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/liar_soft/lim_image_decoder.cc)
- [`cg_decompress.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/liar_soft/cg_decompress.cc)
- [LiarsoftTool, `lim_decoder.cpp`](https://github.com/Love-in-idleness/LiarsoftTool/blob/c1c21fe77f9661616ee9572d4cd553ce0d99527f/src/lim_decoder.cpp)
- [Crass, `LiosGame.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/LiosGame/LiosGame.cpp)
