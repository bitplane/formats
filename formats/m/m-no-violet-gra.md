---
id: m-no-violet-gra
name: "M no Violet GRA picture"
also_known_as: ["MAS", "DIF"]
kinds: ["raster"]
extensions: ["gra", "mas", "dif"]
mime_types: []
platforms: ["Windows"]
developers: ["M no Violet"]
first_released: "<=2002"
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

# M no Violet GRA picture

The packed pictures of the Japanese visual novel maker M no Violet: colour pictures (GRA), grey masks (MAS) and changes to another picture (DIF).

## How to recognise it

A picture starts with `gra`, `mas` or `dif` and a zero byte. Later files start with the number 1 or 2 in four bytes instead, so they can only be told by checking the width, height and depth that follow.

## Versions and variants

| First four bytes | Contents |
|---|---|
| `gra`, 0 | 24-bit picture |
| `mas`, 0 | 8-bit grey picture, used as a mask |
| `dif`, 0 | changes to another picture, which is named in the file |
| number 1 | picture; the depth is in the header: 8, 24 or 32 bits |
| number 2 | changes to another picture, without a name in the file |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows all kinds but the one with the number 2; for a `dif` file the other picture must be in the same folder |
| [exmnvdat](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exmnvdat.html) by asmodean | unpacks archives and turns the pictures into BMP, with the changes applied; came with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MnoViolet/ImageGRA.cs) and [`ImageDIF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MnoViolet/ImageDIF.cs)
- [asmodean, `exmnvdat`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exmnvdat.html): an archived page with the tool and a list of the products it was tried with, the oldest from April 2002

## Samples

None recorded yet.

## Original software

Not found: archive.org was searched for the maker and its games. The web archive's list for mno-violet.com, the likely address of the maker, has no program.

## Related formats

None known.

## Technical specification

Numbers have the low byte first and four bytes each.

**Pictures**

| Field | In |
|---|---|
| `gra`, `mas` or the number 1 or 2 | all |
| width | all |
| height | all |
| bits per pixel | only after the number 1 or 2 |
| packed length | all |
| length after unpacking | all |

The packed data comes next. The pixels are blue, green, red (and alpha), or one grey byte. The bottom row comes first, and each row is filled up to a multiple of four bytes.

LZSS uses a window of 4,096 bytes, filled with zeroes, with writing started at 0xFEE. A flag byte, read from the lowest bit, says for eight items whether each is a plain byte (1) or a copy (0). A copy is two bytes: the low 8 bits of the place in the window, then the high 4 bits of the place (upper half) and the length less 3 (lower half).

**Changes, `dif`**

| Offset | Size | Meaning |
|---|---|---|
| 0x00 | 4 | `dif` and a zero |
| 0x04 | 100 | name of the other picture, without its ending |
| 0x68 | 4 | packed length of the list |
| 0x6C | 4 | length of the list |
| 0x70 | 4 | packed length of the new bytes |
| 0x74 | 4 | length of the new bytes |
| 0x78 | 4 | number of entries in the list |
| 0x7C | | the list, packed, then the new bytes, packed |

Both parts are packed as above, each with a fresh window. An entry of the list has two numbers: a place and a count. For each entry, so many of the new bytes are written over the other picture at this place. The place is counted in the unpacked pixels of the other picture as 24-bit colours, bottom row first, with filled rows.

**Changes, number 2.** After the picture header there are five numbers: packed length of the new bytes, their length, packed length of the list, its length, number of entries. The list comes first, then the new bytes. asmodean's tool takes the picture whose name has a 1 as its last character as the other picture.

## Open questions and notes

- GARbro takes the rows of `dif` pictures from the picture file it finds under the name; a missing file is an error.

## Sources

- [GARbro, `ImageGRA.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MnoViolet/ImageGRA.cs)
- [`ImageDIF.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/MnoViolet/ImageDIF.cs)
- [asmodean, `exmnvdat`](https://web.archive.org/web/2012id_/http://asmodean.reverse.net/pages/exmnvdat.html)
