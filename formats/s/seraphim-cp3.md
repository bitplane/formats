---
id: seraphim-cp3
name: "Seraphim CP picture with several frames"
also_known_as: ["CP3", "CP3X"]
kinds: ["raster", "animation"]
extensions: ["cp3"]
mime_types: []
platforms: ["Windows"]
developers: ["Assemblage"]
first_released: "<=2007"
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

# Seraphim CP picture with several frames

A set of plain 32-bit pictures in one file, from the Japanese visual novel engine Seraphim. An older kind has frames of one size, the newer one frames of different sizes.

## How to recognise it

The newer kind starts with `CP3X`. The older one starts with `CP`, followed by the number of bytes per pixel.

## Versions and variants

| First bytes | Frames |
|---|---|
| `CP` | all of one size, given once |
| `CP3X` | each with its own size |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the frames of the newer kind |
| [asmodean's exutsudat](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exutsudat.html) | unpacks the archives and turns the older kind into BMP; it came with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageCP3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Seraphim/ImageCP3.cs) and [`ArcCP3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Seraphim/ArcCP3.cs): the newer kind, first frame and all frames
- [asmodean's page on exutsudat](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exutsudat.html): the older kind, in the source of the tool

## Samples

None recorded yet.

## Original software

Not found. The titles and makers on archive.org have no copy of the games that the tools name: Trouble Outsiders (Petit, 1996), Happening Journey (Euphony Production, 1998) and Utsusemi ni Fureru Mono (Carmine, 2007).

## Related formats

- [Seraphim picture (CF, CT, CB, CX)](../s/seraphim-picture.md): the packed pictures of the same engine
- [Atari ST Picworks](../a/atari-st-picworks.md): another format with the ending `.cp3`

## Technical specification

Numbers have the low byte first.

The newer kind:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `CP3X` |
| 0x04 | 4 | not known |
| 0x08 | 4 | number of frames |
| 0x0C | 32 | not known |
| 0x2C | | the frames, one after another |

A frame has a header of 16 bytes: two 4-byte numbers that aren't explained, then the width and the height, 4 bytes each. The pixels follow, 4 bytes each: blue, green, red, alpha, with the bottom row first. A frame with a width or height of 0 is empty.

The older kind:

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 2 | `CP` |
| 0x02 | 2 | bytes per pixel |
| 0x04 | 8 | not known |
| 0x0C | 4 | width |
| 0x10 | 4 | height |
| 0x14 | 4 | number of frames |
| 0x18 | | the frames |

## Open questions and notes

None recorded yet.

## Sources

- [GARbro, `ImageCP3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Seraphim/ImageCP3.cs)
- [`ArcCP3.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/Seraphim/ArcCP3.cs)
- [asmodean's page on exutsudat](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exutsudat.html)
