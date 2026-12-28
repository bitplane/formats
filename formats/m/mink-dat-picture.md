---
id: mink-dat-picture
name: "Mink DAT picture"
also_known_as: []
kinds: ["raster"]
extensions: ["dat"]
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

# Mink DAT picture

A plain or see-through picture packed with LZSS, from the visual novel maker Mink.

## How to recognise it

There is no signature. The first 4 bytes hold the number 1, and the number at offset 0x10 is the length of the file less 24.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [arc_conv](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_mink_dat.asm) | turns it into a TGA picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [arc_conv, `arc_mink_dat.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_mink_dat.asm): the header, in assembly language

## Samples

None recorded yet.

## Original software

- [Mission of Murder, trial](https://web.archive.org/web/20030206194740/http://www.mink.co.jp:80/lineup/mm/mission_of_murder.exe) (Mink, Windows): from the maker's site, saved in February 2003
- [Izayoi, trial](https://web.archive.org/web/20040805073313/http://www.mink.co.jp:80/lineup/izayoi/izayoi_taiken_hontai.EXE) (Mink, Windows): from the maker's site, saved in August 2004
- [Danger Angel](https://archive.org/details/danger-angel) (Mink, 2003, Windows). Changed copy: patched and made to run without installing; no unchanged copy was found

These are games for adults. Danger Angel has many `.dat` files; whether they are of this kind isn't known, nor is it for the trials. None of them was opened for this page.

## Related formats

- [Mink packed bitmap](../m/mink-packed-bmp.md), [Mink GDF picture](../m/mink-gdf.md), [Mink FC picture](../m/mink-fc.md), [Mink FD and FE picture](../m/mink-fd.md): other formats of this maker

## Technical specification

All numbers have 4 bytes, the low byte first.

| Offset | Meaning |
|---|---|
| 0x00 | 1 |
| 0x04 | width |
| 0x08 | height |
| 0x0C | bits per pixel: 8, 24 or 32 |
| 0x10 | length of the packed data |
| 0x14 | not known |
| 0x18 | the packed data |

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

arc_conv puts the unpacked bytes into a TGA picture as they are. So the bottom row comes first, without padding, and the colours stand as blue, green, red and opacity. Pictures with 8 bits are shown in greys.

## Open questions and notes

- GARbro doesn't know this kind. A search of the other readers of visual novel files found none either.

## Sources

- Date: no source
- [arc_conv, `arc_mink_dat.asm`](https://github.com/amayra/arc_conv/blob/d620a97eda557e74f3ae50cc39826da2e23fd9fe/arc_conv/arc_mink_dat.asm)
