---
id: itunes-cover-flow-itc
name: "iTunes artwork (ITC)"
also_known_as: ["iTunes Cover Flow data", "ITC2"]
kinds: ["raster", "document, catalogue or container"]
extensions: ["itc", "itc2"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["Apple"]
first_released: "<=2007"
date_basis: "sourced limit: the article about the format that ExifTool names; 2007-01"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# iTunes artwork (ITC)

The store in which iTunes keeps the covers of albums, for example for the view called Cover Flow. One file can hold a cover in several sizes. In older files each of them is a whole JPEG or PNG picture.

## How to recognise it

The file starts with a 32-bit big-endian size and then `itch`. The size is often 00 00 01 1C. At offset 24 stands `artw`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [ExifTool](https://exiftool.org/TagNames/ITC.html) | reads the fields and takes out the pictures |
| [itc-grammar](https://github.com/ivan3bx/itc-grammar) | a description for the hex editor Synalyze It! |

## Documentation

- [`ITC.pm`](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/ITC.pm), the reader of ExifTool
- [Fields that ExifTool knows](https://exiftool.org/TagNames/ITC.html)
- [`README.md` of itc-grammar](https://github.com/ivan3bx/itc-grammar/blob/883e42e767bd0b8ed6066bf4dd87b601f1167ba3/README.md): files of iTunes 11 and later
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/itc2.trid.xml), from 21 files

## Samples

None recorded yet.

## Original software

[iTunes 7.0.2.16](https://archive.org/details/itunes-first-iphone) for Windows. It was not opened for this page.

## Related formats

- [iPod Photo Database](../i/ipod-photo-database.md): the pictures that iTunes puts on an iPod

## Technical specification

From ExifTool. The file is a row of blocks. Each has a 32-bit big-endian size, which counts the whole block, and a name of 4 letters.

The first block is `itch`. In its data, `artw` at offset 16 says that the file holds covers. Each `item` block holds one picture:

| Part | Content |
|---|---|
| 4 bytes | length of the block's own header |
| a few words of 4 bytes | not known; the last one is 0 |
| 8 bytes | number of the music library |
| 8 bytes | number of the song |
| 4 bytes | `down` for a cover that was fetched, `locl` for one from a music file on this computer |
| 4 bytes | `PNGf` for PNG, or 13 as a number for JPEG |
| 4 bytes | not known |
| 4 bytes | width |
| 4 bytes | height |

After the header comes the picture itself.

iTunes 11 and later also store plain pixels, with 4 values each for alpha, red, green and blue, by itc-grammar.

## Open questions and notes

None recorded yet.

## Sources

- Date: ExifTool's list of references in [`ITC.pm`](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/ITC.pm)
- [Fields that ExifTool knows](https://exiftool.org/TagNames/ITC.html)
- [`README.md` of itc-grammar](https://github.com/ivan3bx/itc-grammar/blob/883e42e767bd0b8ed6066bf4dd87b601f1167ba3/README.md)
- [TrID's definition](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/i/itc2.trid.xml)
