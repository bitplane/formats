---
id: mink-fc
name: "Mink FC picture"
also_known_as: ["FC", "BMP/FC"]
kinds: ["raster"]
extensions: ["bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Mink"]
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

# Mink FC picture

A packed picture with 24 or 32 bits per pixel from the visual novel maker Mink. Each pixel is a copy of a neighbour, a neighbour plus a difference, or new.

## How to recognise it

The file starts with `FC` or `Fc`, then the byte 24 or 32, then the byte 0 or 1. The ending is often that of a Windows bitmap.

## Versions and variants

- `FC`: as described below.
- `Fc`: the same with a check byte at the end of the file.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |
| [arc_conv](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_mink.asm) | turns it into a TGA picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageFC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mink/ImageFC.cs): the packing and the check byte
- [arc_conv, `arc_mink.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_mink.asm): the same in assembly language

## Samples

None recorded yet.

## Original software

- [Mission of Murder, trial](https://web.archive.org/web/20030206194740/http://www.mink.co.jp:80/lineup/mm/mission_of_murder.exe) (Mink, Windows): from the maker's site, saved in February 2003
- [Izayoi, trial](https://web.archive.org/web/20040805073313/http://www.mink.co.jp:80/lineup/izayoi/izayoi_taiken_hontai.EXE) (Mink, Windows): from the maker's site, saved in August 2004
- [Danger Angel](https://archive.org/details/danger-angel) (Mink, 2003, Windows). Changed copy: patched and made to run without installing; no unchanged copy was found

These are games for adults. Whether they have pictures of this kind isn't known. None of them was opened for this page.

## Related formats

- [Mink FD and FE picture](../m/mink-fd.md): the maker's later formats with a similar header
- [Mink packed bitmap](../m/mink-packed-bmp.md), [Mink DAT picture](../m/mink-dat-picture.md), [Mink GDF picture](../m/mink-gdf.md): other formats of this maker

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `FC` or `Fc` |
| 0x02 | 1 | bits per pixel, 24 or 32 |
| 0x03 | 1 | flag, 0 or 1 |
| 0x04 | 2 | width, low byte first |
| 0x06 | 2 | height, low byte first |
| 0x08 | | packed pixels |

The bottom row comes first.

**Bits** are read from the highest one of each byte.

**Numbers.** Count the 1 bits up to the next 0 bit; call the count n. Then read n + 1 bits. The number is 2^(n + 1) − 2 plus these bits. So `00` is 0, `01` is 1, `1000` is 2.

**Signed numbers.** The numbers 0, 1, 2, 3, 4 stand for 0, −1, 1, −2, 2 and so on.

**Pixels.** "Above" means the row stored just before. A row follows the one before without a gap, so left of the first pixel of a row stands the last pixel of the row before.

| Code | Meaning |
|---|---|
| 00 | the pixel to the left, plus differences |
| 010 | the pixel above and one to the right, plus differences |
| 011 | the pixel above, plus differences |
| 100 | the pixel above and one to the left, plus differences |
| 101 | the start colour, changed by three signed numbers |
| 1100 | 24 plain bits: red, green, blue |
| 1101 | a number N follows: the last pixel is repeated N times |
| 1110 | copy of the pixel above and one to the right |
| 11110 | copy of the pixel above |
| 11111 | copy of the pixel above and one to the left |

- Differences are three signed numbers for blue, green and red, in this order. Each channel is reckoned for itself, modulo 256.
- The start colour is 0, 0, 0 without the flag and 128, 128, 128 with it. Its three signed numbers have the order blue, green, red. GARbro joins them with an exclusive or.

**Opacity.** With 32 bits, runs of opacity follow in the same stream of bits when all colours are done: 8 bits of value, then a number N. The value holds for N + 1 pixels.

**Flag.** If the flag is 1, a last step follows. From the second stored row on, add the finished pixel of the row before to each pixel and take away 128, for each channel for itself, modulo 256.

**Check byte of `Fc`.** Add up all whole numbers of 4 bytes in the file, low byte first, and 8801 hex, in 32 bits. The four bytes of the sum, joined with an exclusive or, give the last byte of the file. GARbro has the sum in its source but doesn't check it.

## Open questions and notes

- The two readers agree on the packing.

## Sources

- Date: no source
- [GARbro, `ImageFC.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mink/ImageFC.cs)
- [arc_conv, `arc_mink.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_mink.asm)
