---
id: ikura-gdl-ygp
name: "Ikura GDL YGP picture"
also_known_as: ["YGP"]
kinds: ["raster"]
extensions: ["ygp"]
mime_types: []
platforms: ["Windows"]
developers: ["D.O."]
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

# Ikura GDL YGP picture

Pictures with 32 bits per pixel, plain or packed, that GARbro lists for IKURA GDL, a Windows engine for Japanese visual novels that was mostly used by the maker D.O.

## How to recognise it

The file starts with `YGP` and a zero byte; byte 6 is 1 or 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageYGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageYGP.cs). A search of public code found no other reader

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for games made with IKURA GDL, by the titles that GARbro and ikuradroid name. No game with this format is linked yet.

## Related formats

- [Ikura GDL GGD picture](../i/ikura-gdl-ggd.md), [Ikura GDL GGA picture](../i/ikura-gdl-gga.md), [Ikura GDL GGP picture](../i/ikura-gdl-ggp.md): other pictures of the engine

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `YGP` and a zero byte |
| 0x04 | 2 | place of a mask, by its name in GARbro, which doesn't read it |
| 0x06 | 1 | type, 1 or 2 |
| 0x07 | 1 | flags: bit 0 = packed, bit 2 = has a place on the screen |
| 0x08 | 4 | size of the header |
| 0x14 | 2 + 2 | place on the screen, x and y, if bit 2 is set |

Behind the header come the size of the data (4 bytes), the width and the height (2 bytes each) and then the pixels: blue, green, red and alpha, top row first.

The packing works in whole pixels. n stands for the low bits of the code:

| Code | Then follow | Meaning |
|---|---|---|
| 00 to 3F | (n + 1) pixels | plain pixels |
| 40 to 7F | | repeat the last pixel n + 1 times |
| 80 to 9F | distance | copy n + 1 pixels from so many back (1 is the pixel just before) |
| A0 to BF | distance in 2 bytes | the same |
| C0 to FF | | not used |

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageYGP.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Ikura/ImageYGP.cs)
