---
id: mink-packed-bmp
name: "Mink packed bitmap"
also_known_as: ["BMP/MINK"]
kinds: ["raster"]
extensions: ["dat", "bmp"]
mime_types: []
platforms: ["Windows"]
developers: ["Mink"]
first_released: "<=2003"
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

# Mink packed bitmap

A Windows bitmap in a small packing, from the visual novel maker Mink.

## How to recognise it

The first byte is 3, and the 4 bytes after it hold the length of the file less 9. The unpacked data start with `BM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageDAT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mink/ImageDAT.cs): header and packing

## Samples

None recorded yet.

## Original software

- [Mission of Murder, trial](https://web.archive.org/web/20030206194740/http://www.mink.co.jp:80/lineup/mm/mission_of_murder.exe) (Mink, Windows): from the maker's site, saved in February 2003
- [Izayoi, trial](https://web.archive.org/web/20040805073313/http://www.mink.co.jp:80/lineup/izayoi/izayoi_taiken_hontai.EXE) (Mink, Windows): from the maker's site, saved in August 2004
- [Danger Angel](https://archive.org/details/danger-angel) (Mink, 2003, Windows). Changed copy: patched and made to run without installing; no unchanged copy was found

These are games for adults. Whether they have pictures of this kind isn't known. None of them was opened for this page.

## Related formats

- [BMP](../b/bmp.md): the format inside
- [Mink DAT picture](../m/mink-dat-picture.md): another format of this maker
- [Mink GDF picture](../m/mink-gdf.md), [Mink FC picture](../m/mink-fc.md), [Mink FD and FE picture](../m/mink-fd.md): other formats of this maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 3 |
| 1 | 4 | length of the file less 9 |
| 5 | 4 | length of the unpacked data |
| 9 | 1 | number of bits of a place, p |
| 10 | 1 | number of bits of a length, q |
| 11 | | the packed data |

The bits are read from the highest one of each byte. A bit 1: a plain byte follows in 8 bits. A bit 0: a copy; p bits give the place, then q bits the length less 1. The place is counted from the start of the unpacked data; its first byte is 0.

The result is a whole [BMP](../b/bmp.md) file.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageDAT.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mink/ImageDAT.cs)
