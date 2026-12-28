---
id: glib2-pgx
name: "Glib2 PGX picture"
also_known_as: ["PGX"]
kinds: ["raster"]
extensions: ["pgx"]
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
needs: ["date", "samples", "documentation"]
---

# Glib2 PGX picture

Packed pictures from Glib2, an engine for Japanese visual novels on Windows. Some of them are pieces that are laid over another picture.

## How to recognise it

The file starts with `PGX` and a zero byte. A second kind is a JPEG picture that has a PGX file hidden in its application segments.

## Versions and variants

| Kind | What is in it |
|---|---|
| Plain PGX | header and packed pixels |
| PGX with layer data | flag 0x1000; a second packed part comes before the pixels |
| JPEG with PGX | a JPEG file whose `FF E3` segments, put together, make a PGX file; arc_unpacker reads it |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows PGX files |
| [arc_unpacker](https://github.com/vn-tools/arc_unpacker) | turns PGX files, also those inside JPEG files, into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImagePGX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Glib2/ImagePGX.cs) and [`ArcG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GLib/ArcG.cs): the picture and the packing
- [arc_unpacker, `pgx_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/glib/pgx_image_decoder.cc) and [`jpeg_pgx_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/glib/jpeg_pgx_image_decoder.cc): the picture, alone and inside a JPEG file

## Samples

None recorded yet.

## Original software

- [Hitozuma Net Auction](https://archive.org/details/Hitozuma_Net_Auction_Japan), Windows, a game for adults that GARbro names for this engine; two discs

It was not opened for this page.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `PGX` and a zero byte |
| 0x04 | 4 | meaning not known |
| 0x08 | 4 | width |
| 0x0C | 4 | height |
| 0x10 | 2 | the picture has alpha: GARbro looks at bit 0, arc_unpacker takes every value but 0 |
| 0x12 | 2 | flags; 0x1000 = layer data first |
| 0x14 | 4 | packed size |
| 0x18 | 8 | meaning not known |
| 0x20 | | data |

arc_unpacker takes the pixels from the end of the file: the last bytes, as many as the packed size says.

Unpacked, there are always four bytes for a pixel: blue, green, red, alpha, top row first. Without the mark at 0x10 the alpha byte is to be ignored.

**Packing.** LZSS with a window of 4,096 zeroes that is filled from 0xFEE. A flag byte serves eight steps, lowest bit first: 1 is a plain byte, 0 a copy. A copy is two bytes: the first and the high half of the second give the place in the window. The low half of the second gives the length, counted backwards: 15 less this value, plus 3.

**Layer data.** With flag 0x1000, 16 bytes come at 0x20 with some of the bytes changed around: 13 with 9, 15 with 11, 4 with 8, 6 with 10. After that the unpacked size stands at 12. The packed part behind them has every bit inverted. GARbro skips it. The place of a layer on the screen comes from a separate file named `info`.

**Inside a JPEG file.** The file starts with `FF D8` and `FF E0`. The contents of all segments with the mark `FF E3` are joined; the result is the PGX file. If it has no alpha, a block of 16 bytes and a packed part come before the pixels here too.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImagePGX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Glib2/ImagePGX.cs)
- [`ArcG.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/GLib/ArcG.cs)
- [arc_unpacker, `pgx_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/glib/pgx_image_decoder.cc)
- [`jpeg_pgx_image_decoder.cc`](https://github.com/vn-tools/arc_unpacker/blob/215154430ec138e7228b138c57940538017520a0/src/dec/glib/jpeg_pgx_image_decoder.cc)
