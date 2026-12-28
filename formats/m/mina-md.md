---
id: mina-md
name: "Mina MD picture"
also_known_as: ["MD"]
kinds: ["raster"]
extensions: ["md"]
mime_types: []
platforms: ["Windows"]
developers: ["Mina"]
first_released: "<=2000"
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

# Mina MD picture

A Windows bitmap packed with LZSS, from the visual novel maker Mina.

## How to recognise it

The file starts with `MD`, and the unpacked data start with `BM`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | unpacks and shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageMD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mina/ImageMD.cs): the header and where the data start
- [GARbro, `ArcML2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mina/ArcML2.cs): an archive of this maker, with the date

## Samples

None recorded yet.

## Original software

- [Storia: Ouma no Mori no Himegimi-tachi](https://archive.org/details/storia-ouma-no-mori-no-himegimi-tachi) (Mina, 2001, Windows). Changed copy: patched and made to run without installing; no unchanged copy was found

This is a game for adults. It isn't the game that the sources name for this format, and whether it has such pictures isn't known. It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md): the format inside

## Technical specification

- 0x00, 2 bytes: `MD`
- 0x02, 8 bytes: not known
- 0x0A: the packed data

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

The result is a whole [BMP](../b/bmp.md) file.

## Open questions and notes

- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageMD.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mina/ImageMD.cs)
- [GARbro, `ArcML2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Mina/ArcML2.cs)
