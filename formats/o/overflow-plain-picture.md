---
id: overflow-plain-picture
name: "Overflow plain pictures"
also_known_as: ["PRGB", "TEXB", "ALP", "ALPF", "ALPM", "SANM", "EDG", "CGG", "CGM"]
kinds: ["raster"]
extensions: ["prgb", "img", "sanm", "texb", "alp", "alpf", "alpa", "alpm", "msk", "map", "cmap", "rol", "edg", "cgg", "cgm", "dib"]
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

# Overflow plain pictures

Pictures without packing from the engines of the Japanese visual novel maker Overflow. Many have no header at all; others start with their size.

## How to recognise it

None of them has a signature. The ending and the length of the file have to do.

## Versions and variants

**With a header.** Numbers have the low byte first.

| Ending | Engine | Header | Pixels |
|---|---|---|---|
| `.prgb` | the first one | number of pictures and place of each, 4 bytes each; every picture starts with width and height, 2 bytes each | blue, green, red, the top row first |
| `.img` | OverflowADV3 | 0, width, height, 4 bytes each | blue, green, red |
| `.sanm` | OverflowADV2, a later version | left, top, right, bottom, 4 bytes each; the last two are inside | blue, green, red |
| `.texb` | MainSystem | width, height, 4 bytes each | blue, green, red, alpha |
| `.alp` | MainSystem | width, height, 4 bytes each | one byte: a mask for changing scenes |
| `.cmap` | MainSystem | width, height, 4 bytes each | one byte: the number of an area to click, the top row first |

**Without a header.** The size is fixed by the program.

| Ending | Engine | Size | Pixels |
|---|---|---|---|
| `.edg` | OverflowADV2 | 460 × 345 | blue, green, red |
| `.cgg`, `.cgm` | OverflowADV2 | 160 × 120 | blue, green, red |
| `.img` | OverflowADV2 | differs by file, from 11 × 10 to 423 × 55 | blue, green, red |
| `.dib` | OverflowADV2 | 800 wide | blue, green, red |
| `.alpf` | the first one, OverflowADV2, OverflowADV3 | 200 × 150 | one byte |
| `.alpa` | OverflowADV2, OverflowADV3 | 250 × 200 | one byte |
| `.alpm` | the first one, OverflowADV2 | 800 × 600 | one byte: a mask for changing scenes |
| `.msk`, `.map` | OverflowADV2 | 800 × 600 | one byte; `.map` holds areas to click |
| `.rol` | OverflowADV2 | 608 bytes per row | see below |

## What opens it

| Program | What it does |
|---|---|
| [VNTools-rs](https://github.com/Yamato6/VNTools-rs) | turns the pictures into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- VNTools-rs, format notes on the [first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md), [OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md), [OverflowADV3](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv3/FORMATS.md) and [MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md): written descriptions, worked out from the programs and checked with all files of one game each

## Samples

None recorded yet.

## Original software

No game is linked here. The titles on archive.org were searched. The maker's site refuses automated readers.

## Related formats

- [Overflow CRGB picture](../o/overflow-crgb.md) and [Overflow CHAR sprite](../o/overflow-char.md): the packed pictures of the same engines
- [Overflow P256 thumbnails](../o/overflow-p256.md): small pictures with palettes

## Technical specification

The tables above give the header, the size and the bytes of a pixel. The bottom row comes first, except for `.prgb` and `.cmap`. Rows aren't filled up.

**`.rol`** holds the names at the end of a game, for scrolling. Each row starts with eight bytes. If the first isn't 0, nothing is drawn in that row. Then come 200 pixels, each stored as three equal bytes. The program subtracts them from the picture behind.

**`.alp`** is a quarter of the screen in both directions, so one byte counts for 4 × 4 pixels.

In the archives of OverflowADV2 and OverflowADV3 the files are packed with the LZSS described at [Overflow CRGB picture](../o/overflow-crgb.md).

## Open questions and notes

None recorded yet.

## Sources

- [first engine](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-lpp/FORMATS.md)
- [OverflowADV2](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv2/FORMATS.md)
- [OverflowADV3](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-adv3/FORMATS.md)
- [MainSystem](https://github.com/Yamato6/VNTools-rs/blob/fc7766292349abfa99fb58bd58acc003ce7ace06/overflow-mainsystem/FORMATS.md)
