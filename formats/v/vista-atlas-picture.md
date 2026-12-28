---
id: vista-atlas-picture
name: "American Vista Atlas / World Vista Atlas picture"
also_known_as: ["AOM_Raw"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Amiga", "Amiga CDTV"]
developers: ["Applied Optical Media Corporation"]
first_released: "<=1995"
date_basis: "sourced limit: the date of the files in the Amiga datatype that reads it, March 1995"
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

# American Vista Atlas / World Vista Atlas picture

The pictures on two discs for Commodore's CDTV, "American Vista Atlas" and "World Vista Atlas" by Applied Optical Media Corporation. Most of them use the Amiga's HAM mode, some have 32 colours. The name "AOM_Raw" is the one Christian Buchner gave to his datatype.

## How to recognise it

There is no signature. The datatype takes a file if the depth is 5 or 6 and the length of the file is exactly the 76 bytes of the header plus the bit planes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [AOM_Raw datatype 40.2](https://aminet.net/util/dtype/AOM_Raw_dt40.2.readme) | reads, on an Amiga; comes with its source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AOM_Raw datatype 40.2](https://aminet.net/util/dtype/AOM_Raw_dt40.2.readme) by Christian Buchner, with source code and a short text

## Samples

None recorded yet.

## Original software

- [World Vista Atlas](https://archive.org/details/commodore-amiga-cdtv-redump-collection), Amiga CDTV, European disc: the file [`World Vista (Europe).chd`](https://archive.org/download/commodore-amiga-cdtv-redump-collection/World%20Vista%20%28Europe%29.chd) (280,468,066 bytes)
- [World Vista Atlas for Windows](https://archive.org/details/world-vista-atlas-1992), 1992. Its pictures are DIB files, not this format

## Related formats

None known.

## Technical specification

From the source of the datatype. No second reader was found. High byte first.

| Position | Size | Meaning |
|---|---|---|
| 0 | 4 | width |
| 4 | 4 | height |
| 8 | 4 | number of bit planes, 5 or 6 |
| 12 | 64 | 32 colours of 2 bytes: four unused bits, then 4 bits each for red, green and blue |
| 76 | | bit planes, the whole first plane first |

A row of a plane is filled up to a multiple of 16 pixels. Nothing is compressed.

With 6 planes the picture is a HAM picture. The file does not name the screen mode. The datatype takes 400 rows or more as interlaced, and 640 pixels or more with 5 planes as high resolution.

## Open questions and notes

- The author marks it as a question in his source whether the palette always has 32 entries.

## Sources

- [AOM_Raw datatype 40.2](https://aminet.net/util/dtype/AOM_Raw_dt40.2.readme)
