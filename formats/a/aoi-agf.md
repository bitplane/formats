---
id: aoi-agf
name: "Aoi AGF"
also_known_as: ["AGF"]
kinds: ["raster"]
extensions: ["agf"]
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

# Aoi AGF

Pictures with 32 bits a pixel from visual novels with the Aoi engine. Version 2 can hold only what differs from another picture. Eushully's AGF files have the same ending but are a different format, which starts with `ACGF`.

## How to recognise it

Starts with `AGF` and a zero byte, then 1 or 2 in the next four bytes.

## Versions and variants

| Version | What differs |
|---|---|
| 1 | the place of the pixels is at offset 12 |
| 2 | it is at offset 16; flags and the name of a base picture. Only GARbro reads it |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows both versions, with the base picture if it is there |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns version 1 into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageAGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Aoi/ImageAGF.cs)
- [arc_unpacker, `agf_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/aoi/agf_image_decoder.cc): version 1; it reads the size of the file at offset 8

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for games that GARbro names, among them Mamono Daitai, Planet Dragon and Level Justice.

## Related formats

None known.

## Technical specification

Little-endian, 4 bytes each.

| Offset | Meaning |
|---|---|
| 0 | `AGF` and a zero |
| 4 | version |
| 8 | size of the file (version 1) |
| 12 | where the pixels start (version 1) |
| 16 | where the pixels start (version 2) |
| 28 | width |
| 32 | height |
| 84 | flags (version 2); 16 means that there is a base picture |
| 108 | where its name stands, counted from the start of the pixels (version 2) |

Pixels are blue, green, red and alpha, with the top row first. They are packed in items that start with a number of 4 bytes. Its lowest byte is the kind; n is the other 24 bits.

| Kind | Meaning |
|---|---|
| 1 | n plain pixels follow |
| 2 | one pixel follows, repeated n times |
| 3 | a group of (n / 256) pixels follows, repeated (n mod 256) times |
| 4 | copy: the low 12 bits of n say how many pixels back, the others how many pixels |
| 5 | with m = (n / 256) mod 256: skips (m - m / 4) × 4 bytes of the data, with m / 4 rounded down, and leaves m pixels empty; only in GARbro |

**Base picture:** its name is written in UTF-16 with a zero at the end. Pixels that are 0 in all four bytes are taken from it.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageAGF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Aoi/ImageAGF.cs)
- [arc_unpacker, `agf_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/aoi/agf_image_decoder.cc)
