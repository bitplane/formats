---
id: circus-crx
name: "Circus CRX picture"
also_known_as: ["CRX", "CRXG", "CRXD"]
kinds: ["raster"]
extensions: ["crx"]
mime_types: []
platforms: ["Windows"]
developers: ["Circus"]
first_released: "<=2002"
date_basis: "sourced limit: the dates of the files on the D.C. Da Capo Corasto Disc"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "documentation"]
---

# Circus CRX picture

Pictures from visual novels by the Japanese maker Circus. Three versions pack the pixels in different ways. A second kind of file holds only the differences from another picture.

## How to recognise it

A picture starts with `CRXG`. A file of differences starts with `CRXD`.

## Versions and variants

| Version | Packing |
|---|---|
| 1 | an LZSS of its own |
| 2 | zlib, with a filter for each row |
| 3 | as 2, with a list of rectangles after the header |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the pictures and joins differences to their base |
| [msg-tool](https://github.com/lifegpc/msg-tool) | turns the pictures into PNG and back |
| [ExtractData](https://github.com/lioncash/ExtractData) | unpacks the archives and turns versions 1 and 2 into BMP |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks the archives and turns the picture into a BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCRX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Circus/ImageCRX.cs) and [`ImageCRXD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Circus/ImageCRXD.cs): all versions, and the differences
- [msg-tool, `crx.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/circus/image/crx.rs) and [`crxd.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/circus/image/crxd.rs): reader and writer. The repository has notes for AI tools (`AGENTS.md`); its commits carry no such mark
- [ExtractData, `Circus.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/Circus.cpp): versions 1 and 2
- [Crass, `CIRCUS.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/CIRCUS/CIRCUS.cpp): dated April 2008
- [arc_conv, `conv_crx.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_crx.asm): a reader in assembly language
- [asmodean, excrxb](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/excrxb.html) (archived): tools `excrxb` and `crx2bmp` with source, from June 2012

## Samples

- [D.C. Da Capo Corasto Disc](https://archive.org/details/CORASTO): `CoraData/char/BLACK.CRX` of 2 June 2002 and `CoraData/char/back/KabeCg01.CRX` in `CORASTO.iso`, which has 309 such files (not opened)

## Original software

- [D.C. Da Capo Corasto Disc](https://archive.org/details/CORASTO), Circus, 2002, for Windows, with a trial of Da Capo
- [D.C. III](https://archive.org/details/d.-c.-iii), 2013, for Windows

None of them was opened for this page.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning in `CRXG` |
|---|---|---|
| 0 | 4 | `CRXG` |
| 4 | 2 | place from the left, signed |
| 6 | 2 | place from the top, signed |
| 8 | 2 | width |
| 10 | 2 | height |
| 12 | 2 | version, 1 to 3 |
| 14 | 2 | flags; bit 4 says that the packed size stands before the data |
| 16 | 2 | 0: 24 bits a pixel; 1: 32 bits; else 8 bits, and the number of colours in the palette |
| 18 | 2 | how alpha is stored, see below |
| 20 | | palette, for 8 bits: red, green, blue for each colour |
| | | version 3: a 32-bit count, then 16 bytes for each rectangle |
| | 4 | packed size, if the flag says so |
| | | packed pixels, top row first |

The palette before the rectangles is GARbro's order; msg-tool only reads palettes in version 1, which has no rectangles. With 0x102 colours a palette entry has four bytes. GARbro turns the colour FF 00 FF into white. In msg-tool a rectangle is a 32-bit number, then the width and height of the picture and x, y, width and height of the part, 16 bits each.

**Version 1.** LZSS with a window of 65,536 bytes. The window starts out full of zeroes and writing starts at place 0. Flags are read from the lowest bit: 1 is a plain byte, 0 a copy that starts with a control byte *c*. A copy names a distance back: 1 is the byte just before. The window goes round, so a distance can reach back over its start. Rows are filled up to 4 bytes.

| *c* | Distance | Length |
|---|---|---|
| C0 to FF | the low 2 bits of *c* times 256, plus the next byte | 4 + (bits 2 to 5 of *c*) |
| 80 to BF | the low 5 bits of *c*; if 0, the next byte | 2 + (bits 5 and 6 of *c*) |
| 7F | 16 bits, after the 16 bits of the length | 2 + a 16-bit number |
| 00 to 7E | 16 bits | 4 + *c* |

**Versions 2 and 3.** One zlib stream. With 8 bits it holds plain rows. With 24 or 32 bits each row starts with a filter byte:

| Filter | Bytes of the row |
|---|---|
| 0 | difference from the pixel to the left |
| 1 | difference from the pixel above |
| 2 | difference from the pixel above and to the left |
| 3 | difference from the pixel above and to the right |
| 4 | each channel on its own in runs: a byte, and if the next byte is the same, a third byte that says how many more pixels get it. The two equal bytes are one pixel. After the run a new byte is read |

The differences are taken byte by byte. The first pixel of a row with filter 0 or 2, and the last one with filter 3, stand as they are. The rows aren't filled up here.

A 24-bit pixel is blue, green, red. A 32-bit pixel is alpha, blue, green, red, with alpha turned round (0 is opaque). If the field at 18 is 1, the order is blue, green, red, alpha instead; if it is 2, alpha isn't turned round, which is used for pictures of differences.

**Differences (`CRXD`).** The place of the base picture in the archive stands at 8 (32 bits), its name at 12 (20 bytes). At 32 follows either a whole `CRXG` picture, or `CRXJ` and at 40 the place of another `CRXD`. The colours of the picture are added to those of the base, and alpha is taken away from it.

## Open questions and notes

- What the fields at 4 in `CRXD` and after `CRXJ` hold isn't known.

## Sources

- [GARbro, `ImageCRX.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Circus/ImageCRX.cs)
- [`ImageCRXD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Circus/ImageCRXD.cs)
- [msg-tool, `crx.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/circus/image/crx.rs)
- [`crxd.rs`](https://github.com/lifegpc/msg-tool/blob/a0e131cf0d9642fdd5d59c9edc4cd013a4b842a0/src/scripts/circus/image/crxd.rs)
- [ExtractData, `Circus.cpp`](https://github.com/lioncash/ExtractData/blob/e42dde4e96f00be68ac36f1b5b09b4a3211bd10a/Extract/Circus.cpp)
- [Crass, `CIRCUS.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/CIRCUS/CIRCUS.cpp)
- [arc_conv, `conv_crx.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/conv_crx.asm)
- [asmodean, excrxb](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/excrxb.html)
