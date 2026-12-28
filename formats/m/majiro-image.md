---
id: majiro-image
name: "Majiro RCT and RC8 pictures"
also_known_as: ["RCT", "RC8"]
kinds: ["raster"]
extensions: ["rct", "rc8"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "<=2016"
date_basis: "sourced limit: the release of the game below, 27 January 2016"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "documentation"]
---

# Majiro RCT and RC8 pictures

The two picture formats of the Majiro Script Engine, which runs Japanese visual novels. RCT has 24-bit colours, RC8 has 8-bit pixels with a palette and also serves as the mask of an RCT picture.

## How to recognise it

The first four bytes are 98 5A 92 9A (hex), two Japanese characters. Four letters follow:

- `TC00`, `TC01`: RCT
- `TS00`, `TS01`: RCT with encrypted pixels
- `8_00`: RC8

## Versions and variants

| Kind | Contents |
|---|---|
| `TC00` | 24-bit picture |
| `TC01` | 24-bit picture that names another picture under it |
| `TS00`, `TS01` | the same two, encrypted |
| `8_00` | 8-bit picture with 256 colours |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds, adds the mask and the picture below; writes `TC00` |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns all kinds into PNG; needs the key for `TS` files |
| [FuckGalEngine, `rctpng`](https://github.com/Inori/FuckGalEngine/blob/c966c2bf82975d078beb3b9c0b53f7390d3618d9/Majiro/Majiro/rctpng/rct.cpp) | turns pictures into PNG and back |
| [majiro-emulator](https://github.com/jingyueyueyueyue/majiro-emulator/blob/92187986d1218c15711436ee3aa2efc5a0d3d7fc/scripts/convert/majiro_image.py) | plays the games on Android; its script reads all kinds |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageRCT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Majiro/ImageRCT.cs) and [`ImageRC8.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Majiro/ImageRC8.cs)
- [arc_unpacker, `rct_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/majiro/rct_image_decoder.cc) and [`rc8_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/majiro/rc8_image_decoder.cc)
- [FuckGalEngine, `rct.h`](https://github.com/Inori/FuckGalEngine/blob/c966c2bf82975d078beb3b9c0b53f7390d3618d9/Majiro/Majiro/rctpng/rct.h): the headers
- [majiro-emulator, `majiro_image.py`](https://github.com/jingyueyueyueyue/majiro-emulator/blob/92187986d1218c15711436ee3aa2efc5a0d3d7fc/scripts/convert/majiro_image.py): names GARbro as its source

## Samples

None recorded yet.

## Original software

A game that is said to use the engine:

- [Narcissu 10th Anniversary Anthology Project](https://store.steampowered.com/app/426690), by Stage-nana, Windows, at Steam, 2016

Perhaps a changed copy, because it has a starter program that is not from the maker; the unchanged game is the one at Steam:

- [Narcissu 10th Anniversary Anthology Project](https://archive.org/details/narcissu.-10th.-anniversary.-anthology.-project.-update), Windows, 2019; its page says that the game was moved to the Majiro engine, and its list shows the archives `data.arc`, `scenario.arc` and others

Neither was opened for this page.

## Related formats

None known.

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | 98 5A 92 9A (hex) |
| 0x04 | 4 | kind |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 4 | length of the packed pixels |
| 0x14 | | the rest |

- `TC00` and `TS00`: the packed pixels.
- `TC01` and `TS01`: the length of a file name (2 bytes), the name with a 0 at its end, then the packed pixels.
- `8_00`: 256 colours, three bytes each (red, green, blue), then the packed pixels.

**Packing.** The code works with units: three bytes (blue, green, red) in RCT, one byte in RC8. The first unit of the picture stands at the start without a control byte. Control bytes and their data follow. Copies come from the picture itself, which is unpacked from the top row down; they may run into themselves.

| Control byte | RCT | RC8 |
|---|---|---|
| 0x00 to 0x7E | this number + 1 plain units | the same |
| 0x7F | a 2-byte number + 128 plain units | the same |
| 0x80 to 0xFF | copy; five bits for the place (bits 2 to 6), two for the count | copy; four bits for the place (bits 3 to 6), three for the count |

- Count in RCT: 0 to 2 mean 1 to 3 pixels; 3 means a 2-byte number + 4.
- Count in RC8: 0 to 6 mean 3 to 9 pixels; 7 means a 2-byte number + 10.

The place comes from a fixed list. "Left 1" is the unit just before; in the rows above, the numbers go from right to left.

| RCT | RC8 | Where |
|---|---|---|
| 0 to 5 | 0 to 3 | left 1, 2, 3, 4 (RCT also 5 and 6) in the same row |
| 6 to 12 | 4 to 10 | one row above: 3 to the right, 2, 1, straight above, 1 to the left, 2, 3 |
| 13 to 19 | | two rows above: 3 to the right down to 3 to the left |
| | 11 to 15 | two rows above: 2 to the right down to 2 to the left |
| 20 to 26 | | three rows above: 3 to the right down to 3 to the left |
| 27 to 31 | | four rows above: 2 to the right down to 2 to the left |

**Encryption.** In `TS` files the packed pixels are combined by XOR with a key of 1,024 bytes, used again and again. The key is made from a password: C is the CRC-32 of the password, and the 256 four-byte numbers of the key are C XOR entry (n + C) AND 255 of the usual CRC-32 table. Each game has its own password, which stands in its script `start.mjo`. GARbro looks for it there. majiro-emulator found that some encrypted files have the letters `TS` after the pixels, inside the encrypted data.

**Picture below.** In `TC01` and `TS01`, pixels in pure red (red 255, green 0, blue 0) take the colour of the named picture, which has the same size.

**Mask.** The mask of `name.rct` is `name_.rc8`. Its grey values are inverted: black is opaque.

## Open questions and notes

- **RLdev:** the RC8 script of [pyrldev](https://github.com/Nightdavisao/pyrldev/blob/d21cefa03bb7c6a5d6201a8d7dc9e7f1c235e464/kprl/rc8.py) says it is a port of a reader in Haeleth's RLdev. Its README says that an LLM wrote it, so it isn't used as a source here.

## Sources

- Date: [the game at Steam](https://store.steampowered.com/app/426690)
- [GARbro, `ImageRCT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Majiro/ImageRCT.cs)
- [`ImageRC8.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Majiro/ImageRC8.cs)
- [arc_unpacker, `rct_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/majiro/rct_image_decoder.cc)
- [`rc8_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/majiro/rc8_image_decoder.cc)
- [FuckGalEngine, `rct.h`](https://github.com/Inori/FuckGalEngine/blob/c966c2bf82975d078beb3b9c0b53f7390d3618d9/Majiro/Majiro/rctpng/rct.h)
- [majiro-emulator, `majiro_image.py`](https://github.com/jingyueyueyueyue/majiro-emulator/blob/92187986d1218c15711436ee3aa2efc5a0d3d7fc/scripts/convert/majiro_image.py)
