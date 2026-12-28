---
id: overflow-crgb
name: "Overflow CRGB picture"
also_known_as: ["CGD", "EVD", "BGD"]
kinds: ["raster"]
extensions: ["crgb", "bgd", "evd", "cgd"]
mime_types: []
platforms: ["Windows"]
developers: ["Overflow"]
first_released: "<=1999"
date_basis: "sourced limit: the year of the game"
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

# Overflow CRGB picture

The full-colour background and event pictures of the Japanese visual novel maker Overflow. Four of its engines use the same packing, each with another header or none.

## How to recognise it

The packed data have no signature. In the first two engines there is no header either, so only the ending helps: `.crgb`, or `.bgd` in the first engine. An `.evd` file starts with the numbers 3, width and height.

## Versions and variants

| Engine | Year | Ending | Header |
|---|---|---|---|
| the first one | 1999 | `.crgb`, `.bgd` | none; 800 × 600 |
| OverflowADV2 | 2001 | `.crgb` | none; 800 × 600 |
| OverflowADV3 | 2001 | `.evd` | 12 bytes |
| MainSystem | 2002 | `.cgd` | 16 bytes |

The `.bgd` files of MainSystem are another format: [Overflow MainSystem BGD background](../o/overflow-mainsystem-bgd.md).

## What opens it

| Program | What it does |
|---|---|
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs) | turns the pictures of all four engines into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- VNTools-rs, format notes on the [first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md), [OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md), [OverflowADV3](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv3/FORMATS.md) and [MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md): written descriptions, worked out from the programs and checked with all files of one game each
- [VNTools-rs, `graphic.rs` of MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/src/graphic.rs): the `.cgd` header and codes in comments

## Samples

None recorded yet.

## Original software

No game is linked here. The titles on archive.org were searched. The maker's site refuses automated readers.

## Related formats

- [Overflow CHAR sprite](../o/overflow-char.md): the pictures with transparency of the same engines
- [Overflow CANM animation](../o/overflow-canm.md) and [Overflow ANIM animation](../o/overflow-anim.md): moving parts laid over these pictures
- [Overflow MainSystem BGD background](../o/overflow-mainsystem-bgd.md): the backgrounds of MainSystem

## Technical specification

**Headers.** All fields are 4-byte numbers, the low byte first.

| Ending | Fields |
|---|---|
| `.evd` | 3, width, height |
| `.cgd` | length of the file, width, height, place of an animation block or 0 |

In `.cgd` files without an animation block, the first field leaves out the 16 bytes of the header. The data are filled up to 4 bytes before the block. The block is described at [Overflow CHAR sprite](../o/overflow-char.md).

**Pixels.** One stream covers the whole picture, with the bottom row first. A pixel is blue, green, red. The current colour starts as black.

| Code | Meaning |
|---|---|
| 00–7F | with the next byte a number of 15 bits, the high byte first: three signed 5-bit differences are added to the current colour, red in the highest bits, then green, then blue; one pixel is written |
| 80–BF | the current colour, code − 0x7F times |
| C0–FE | code − 0xBF plain pixels follow; the last one becomes the current colour |
| FF | end |

In the first three engines the three differences are joined into one number and added to the colour as a whole. A difference below 0 can then borrow from the next colour. Only MainSystem adds each byte by itself.

In the archives of OverflowADV2 and OverflowADV3 the file is packed once more with LZSS: a window of 4,096 bytes filled with zeroes, writing from place 0xFEE, flags read from the highest bit, 1 = copy. A copy is a 2-byte number, the low byte first: the upper 12 bits are the place in the window, and the lower 4 bits plus 3 the length.

## Open questions and notes

- One search of public code found no other reader, apart from an engine rebuild by the same author.

## Sources

- [first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md)
- [OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md)
- [OverflowADV3](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv3/FORMATS.md)
- [MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md)
- [VNTools-rs, `graphic.rs` of MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/src/graphic.rs)
