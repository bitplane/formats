---
id: adviz-biz
name: "ADVIZ BIZ picture"
also_known_as: ["BIZ"]
kinds: ["raster"]
extensions: ["biz"]
mime_types: []
platforms: ["Windows"]
developers: ["ADVIZ"]
first_released: "<=1997"
date_basis: "sourced limit: the year of the game"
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

# ADVIZ BIZ picture

A picture with 256 colours of the visual novel engine ADVIZ. The pixels are scrambled in a simple way, and the palette is in another file.

## How to recognise it

There is no signature. The length is always width × height + 4, with the two sizes at the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it; needs the files with the palettes for the right colours |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageBIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageBIZ.cs): the scrambling, and how the palette is found

## Samples

None recorded yet.

## Original software

- [TAXI Genmutan: Strange World Act. 2](https://archive.org/details/taxi-genmutan), Sorciere, February 1997, for the PC-98
- [Strange World](https://archive.org/details/strange-world-pc98), Sorciere, May 1995, for the PC-98

Both are by the maker of Karei. The format is known from a game for Windows; whether these versions for the PC-98 use the engine was not checked. Karei itself was not found on archive.org in December 2026. The address of the maker's site was not found.

## Related formats

- [ADVIZ BIZ2 picture](../a/adviz-biz2.md): the later format in full colour
- [ADVIZ GIZ picture](../a/adviz-giz.md): the format with 16 colours

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | width |
| 2 | 2 | height |
| 4 | width × height | pixels, one byte each, the bottom row first |

**Scrambling.** Start with the key 0x39. For each byte: XOR it with the key. The result is the pixel. Then add the pixel to the key and keep the lowest 8 bits.

**Palette.** Two files in the folder above hold the palettes of all pictures.

- `GRP_TBL.SYS` is a list of names with 12 bytes each: 8 letters for the name, 3 for the ending, 1 more byte. Look up the name of the picture and count its place in the list.
- `PLT_TBL.SYS` holds palettes of 768 bytes: 256 colours of red, green, blue. In the simplest case the place in the list is the number of the palette. Some games use another order, and GARbro has rules for those that it knows.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageBIZ.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Adviz/ImageBIZ.cs)
