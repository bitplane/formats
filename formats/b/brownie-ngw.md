---
id: brownie-ngw
name: "Brownie NGW bitmap"
also_known_as: ["NGW"]
kinds: ["raster"]
extensions: ["ngw"]
mime_types: []
platforms: ["Windows"]
developers: ["Brownie"]
first_released: "<=1998"
date_basis: "sourced limit: the year of the game"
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

# Brownie NGW bitmap

A Windows bitmap whose first two letters were changed, so that normal programs don't open it. It comes from the visual novel maker Brownie.

## How to recognise it

The file starts with `NG`, and the rest is the header of a BMP file.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNGW.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Brownie/ImageNGW.cs): the check
- [GARbro, `ArcNAF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Brownie/ArcNAF.cs): the archive of the same games; the date comes from here

## Samples

None recorded yet.

## Original software

- [On Air](https://archive.org/details/brownie-on-air), Brownie, 1999, for Windows, a visual novel for adults. Changed copy: its description says that it was patched to run without its CD and without being installed, on newer versions of Windows and with some menus in English; no unchanged copy was found. Whether it holds files of this kind was not checked

It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md): the format inside
- [BMP with other first letters](../m/mb-bitmap.md): bitmaps with other letters in this place
- [Brownie NGC picture](../b/brownie-ngc.md): the packed format of the same maker

## Technical specification

The bytes 0 and 1 are `NG` in place of `BM`. Everything else is a [BMP](../b/bmp.md) file.

## Open questions and notes

- The year is that of the game named in GARbro's source for the archive.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageNGW.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Brownie/ImageNGW.cs)
- [GARbro, `ArcNAF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Brownie/ArcNAF.cs)
