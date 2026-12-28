---
id: overflow-char
name: "Overflow CHAR sprite"
also_known_as: ["CHR", "CHD"]
kinds: ["raster"]
extensions: ["char", "chd", "chr", "pchr", "icon"]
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

# Overflow CHAR sprite

Figures and other pictures with transparency from visual novels of the Japanese maker Overflow. Four of its engines use the same packing by rows.

## How to recognise it

The packed data have no signature. `.chd` files start with the number 1 in 4 bytes. The others are known by their endings.

## Versions and variants

| Engine | Ending | Contents |
|---|---|---|
| the first one (1999) | `.char` | one picture of 800 × 600, no header |
| | `.pchr`, `.icon` | several pictures, 800 × 600 or 32 × 32, behind a table |
| OverflowADV2 (2001) | `.char` | one picture of 800 × 600, no header |
| OverflowADV3 (2001) | `.chd` | a header of 20 bytes, then a picture of 800 × 600 |
| MainSystem (2002) | `.chr` | a header of 32 bytes, then a picture of any size, then moving parts |

## What opens it

| Program | What it does |
|---|---|
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs) | turns the pictures of all four engines into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- VNTools-rs, format notes on the [first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md), [OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md), [OverflowADV3](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv3/FORMATS.md) and [MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md): written descriptions, worked out from the programs and checked with all files of one game each
- [VNTools-rs, `graphic.rs` of MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/src/graphic.rs): the `.chr` header and codes in comments

## Samples

None recorded yet.

## Original software

No game is linked here. The titles on archive.org were searched. The maker's site refuses automated readers.

## Related formats

- [Overflow CRGB picture](../o/overflow-crgb.md): the pictures without transparency
- [Overflow ANIM animation](../o/overflow-anim.md) and [Overflow MANP animation](../o/overflow-manp.md): animations with such pictures inside

## Technical specification

All numbers in headers have 4 bytes, the low byte first.

**`.pchr` and `.icon`.** The number of pictures, then the place of each one from the start of the file.

**`.chd`.** Five numbers: 1, x, y, width, height. They give the box around the visible pixels, but the packed picture is always 800 × 600. y is the top of the box, or in some files its bottom row (599). If y and height add up to more than 600, it is the bottom.

**`.chr`.** Eight numbers: length of the whole picture, place where the rows end, width, height, x, y, 0, 0.

**Pixels.** The bottom row comes first, and each row is packed by itself:

| Code | Meaning |
|---|---|
| 00–7E | blue, green, red of one pixel follow; the code is its opacity |
| 7F–9E | blue, green, red follow, for code − 0x7E solid pixels |
| 9F–FE | skip code − 0x9E clear pixels |
| FF | end of the row; the rest of it is clear |

The opacity of a pixel with code a is (a + 1) ÷ 128. In MainSystem the colour of such a pixel is already multiplied by its opacity; the program lays it over the picture behind, weighted with (254 − 2a) ÷ 256.

**Moving parts.** After the rows of a `.chr`, and after the pixels of a `.cgd` ([Overflow CRGB picture](../o/overflow-crgb.md)), there can be a list of parts. They are mouths that move with the voice. The list ends with a 4-byte 0.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | length of the part with this field |
| 0x04 | 2 | number of the character |
| 0x06 | 2 | variant, 0 in the files seen |
| 0x08 | 2 | number of frames, 3 in the files seen |
| 0x0A | 2 | 0 |
| 0x0C | 8 | x, y, width, height, 2 bytes each |
| 0x14 | | frames: blue, green, red, opacity (0 to 128), the bottom row first |

In the archives of OverflowADV2 and OverflowADV3 the files are packed once more with the LZSS described at [Overflow CRGB picture](../o/overflow-crgb.md).

## Open questions and notes

- The notes on OverflowADV3 say that the program doesn't use x and y of a `.chd` when it draws a figure. Some of its menu screens do.

## Sources

- [first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md)
- [OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md)
- [OverflowADV3](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv3/FORMATS.md)
- [MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md)
- [VNTools-rs, `graphic.rs` of MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/src/graphic.rs)
