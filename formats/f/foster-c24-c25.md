---
id: foster-c24-c25
name: "Foster C24 and C25 pictures"
also_known_as: ["C24", "C25"]
kinds: ["raster"]
extensions: ["c24", "c25"]
mime_types: []
platforms: ["Windows"]
developers: ["Foster"]
first_released: "<=2009"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# Foster C24 and C25 pictures

Pictures from the engine of the Japanese maker Foster, which the label BeF used too. Crass calls the engine gbyFlagGame. A file holds one or more pictures, whose transparent parts are stored as runs. GARbro's source calls both formats forerunners of the S25 picture of the engine ShiinaRio.

## How to recognise it

The file starts with `C24` or `C25` and a zero byte.

## Versions and variants

| Name | Pixels |
|---|---|
| C24 | 24 bits; places without a pixel stay white |
| C25 | 24 bits, and 32 bits where a pixel is partly transparent |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | opens both; a C24 file with several pictures appears as a folder |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns C24 into BMP |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageC24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Foster/ImageC24.cs), [`ArcC24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Foster/ArcC24.cs) and [`ImageC25.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Foster/ImageC25.cs): both formats
- [Crass, `gbyFlagGame.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/gbyFlagGame/gbyFlagGame.cpp): C24; the plugin is dated 2009-01-29

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Foster" together with "C24", and for "Akirame" and "Mania na Onna". No site of the maker is known.

## Related formats

None known.

## Technical specification

All numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `C24` or `C25`, and zero |
| 4 | 4 | number of pictures |
| 8 | 4 for each | place of each picture; 0 for none |

At the place of a picture stand its width, its height, the x and the y position, four bytes each. After them comes the place of each row in the file, four bytes each. So rows can share their data.

**A row of C24** has two kinds of runs in turn, until it is full:

1. A count of empty pixels in one byte. 255 means that the count follows in two bytes.
2. A count of stored pixels in one byte. 0 means that the count follows in two bytes. The pixels follow with blue, green, red.

**A row of C25** has a count byte before each run:

- 0x00 to 0x7F: that many transparent pixels.
- 0x80 to 0xEF: the value less 0x80 is a count of solid pixels with blue, green, red.
- 0xF0 to 0xFF: the value less 0xF0 is a count of pixels with blue, green, red, alpha.

In all three cases a count of 0 means that the count follows in two bytes.

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageC24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Foster/ImageC24.cs)
- [`ArcC24.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Foster/ArcC24.cs)
- [`ImageC25.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Foster/ImageC25.cs)
- [Crass, `gbyFlagGame.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/gbyFlagGame/gbyFlagGame.cpp)
