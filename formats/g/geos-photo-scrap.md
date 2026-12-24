---
id: geos-photo-scrap
name: "GEOS photo scrap and photo album"
also_known_as: ["Photo Scrap", "Photo Album"]
kinds: []
extensions: [".cvt"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# GEOS photo scrap and photo album

A photo scrap is a piece of a picture that was cut out in GEOS, the desktop system for the Commodore 64 and 128. A photo album is a file with many of them.

## How to recognise it

In the GEOS file header the class name begins with `Photo Scrap` or `photo album`. On other computers these files are found in disk images or in the transfer format CONVERT, whose files end in `.cvt`.

## Versions and variants

| Class name | Kind |
|---|---|
| `Photo Scrap V1.0`, `V1.1` | one picture |
| `photo album V1.0` | many pictures |
| `photo album V2.1` | many pictures, with names |

## What opens it

| Program | What it does |
|---|---|
| [geosLib](https://github.com/karstenw/geosLib) | converts scraps and albums in CVT files and disk images to PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GEOS Programmer's Reference Guide, by Alexander Donald Boyce](http://zimmers.net/anonftp/pub/cbm/geos/programming/documents/geostechref.txt): chapter "File Formats"; a text file not by the maker of GEOS
- [geosLib.py](https://github.com/karstenw/geosLib/blob/95cf762acd4da26e86ead9dab582b51039d6b2c0/geosLib.py), functions `expandScrapStream`, `photoScrap` and `convertPhotoAlbumFile`
- [bitmapup.s](https://github.com/mist64/geos/blob/617efdc7191eda14eaf699d317e66d5bda68c039/kernal/graph/bitmapup.s): the unpacking routine of GEOS itself, worked out by Maciej Witkowiak and Michael Steil

## Samples

None recorded yet.

## Original software

GEOS. geoPaint makes scraps, and geoWrite documents can hold them as well.

## Related formats

- [GeoPaint](../g/geopaint.md): whole pages from the same system, with another order of the pixels

## Technical specification

**Picture**. Offsets are from the start of the scrap:

| Offset | Size | Content |
|---|---|---|
| 0 | 1 | width in bytes, that is pixels divided by 8 |
| 1 | 2 | height in pixels, low byte first |
| 3 | | packed data |

The unpacked data are:

1. The pixels, 1 bit each, line by line from the top. This differs from geoPaint, which goes by squares of 8 × 8 pixels.
2. In geosLib: 8 bytes that are not used. The text by Boyce does not mention them. geosLib also accepts pictures without them.
3. One colour byte for each square of 8 × 8 pixels, row by row. This part can be missing; geosLib then takes `BF` for all squares.

**Packing**. A code byte says what follows:

| Code | Meaning |
|---|---|
| 1 to 127 | repeat the next byte this many times |
| 129 to 219 | copy the next (code − 128) bytes |
| 221 to 255 | a pattern of (code − 220) bytes: next comes a byte with the number of repeats, then the pattern |

The routine in GEOS reads the pattern as packed data again, so it can contain codes of the first two kinds. The text by Boyce says so too. geosLib copies the pattern as it is.

**Album**. The file is a VLIR file, the GEOS kind of file with up to 127 separate parts. Each part holds one scrap. In version 2.1 the last part has the names: one byte with their number, then 17 bytes for each name, with room for one name more than the number says.

## Open questions and notes

- Boyce's text says to subtract 219 from the third kind of code. The routine in GEOS and geosLib both subtract 220.

## Sources

- Date: no source
- [GEOS Programmer's Reference Guide, by Alexander Donald Boyce](http://zimmers.net/anonftp/pub/cbm/geos/programming/documents/geostechref.txt)
- [geosLib.py](https://github.com/karstenw/geosLib/blob/95cf762acd4da26e86ead9dab582b51039d6b2c0/geosLib.py)
- [bitmapup.s](https://github.com/mist64/geos/blob/617efdc7191eda14eaf699d317e66d5bda68c039/kernal/graph/bitmapup.s)
