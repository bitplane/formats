---
id: uran-ncl
name: "Uran NCL picture"
also_known_as: ["NCL", "NCL/URAN"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["ncl"]
mime_types: []
platforms: ["Windows"]
developers: ["Uran"]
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
needs: ["date", "samples", "documentation"]
---

# Uran NCL picture

A container of the maker Uran that can hold one or more BMP pictures, plain or packed. It comes from Windows visual novels.

## How to recognise it

There is no signature. GARbro goes by the ending `.ncl` and by a file name ending in `.bmp` that stands at offset 10.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first picture, and opens the file as an archive |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageNCL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Uran/ImageNCL.cs): the first picture
- [GARbro, `ArcNCL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Uran/ArcNCL.cs): the container, the scramble and the packings, with the date

## Samples

None recorded yet.

## Original software

- [College Terra Story](https://archive.org/details/college-terra-story-1998-pc_202205), Uran, published by KID, 28 August 1998, Windows, disc image. Not checked that it has this format
- [College Terra Story](https://archive.org/details/college_terra_story), the same game, another copy of the disc

## Related formats

- [Powerd NCL picture](../p/powerd-ncl.md): another format with the same ending
- [Uran DAR picture](../u/uran-dar.md): another picture of this maker

## Technical specification

Numbers have the low byte first. The file is a chain of entries:

| Size | Meaning |
|---|---|
| 4 | length of the data. 0 = end of the chain |
| 4 | unpacked length |
| 2 | length of the name |
| | the name |
| 4 | not known |
| 2 | length of the next header |
| | a header. For a picture it has the width at offset 1 and the height at offset 5, 4 bytes each |
| | the data |

Take 10 away from every byte of the data. The first byte is then the method:

| Method | The rest of the data |
|---|---|
| 1 | plain |
| 2 | packed with [zlib](https://www.zlib.net/) |
| 3 | packed with bzip2 |

The result is a whole [BMP](../b/bmp.md) file.

## Open questions and notes

- GARbro's picture reader knows only the methods 1 and 2, its archive reader also 3.
- The year is that of the oldest game named in the source of GARbro.
- A search of public code found only ports of this reader.

## Sources

- [GARbro, `ImageNCL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Uran/ImageNCL.cs)
- [GARbro, `ArcNCL.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/Legacy/Uran/ArcNCL.cs)
