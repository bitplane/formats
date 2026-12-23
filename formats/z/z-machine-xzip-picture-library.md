---
id: z-machine-xzip-picture-library
name: "Z-machine XZIP Picture Library"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["dat"]
mime_types: []
platforms: []
developers: ["Infocom"]
first_released: "~1988"
date_basis: "estimate, with a sourced limit of >=1979"
registry_ids:
  just_solve: "Z-machine XZIP Picture Library"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "specification", "documentation"]
---

# Z-machine XZIP Picture Library

Z-machine XZIP Picture Library is a unofficial name of a file format which was apparently never used.

The only known example of this file format (from a collection of Infocom source code) is called `FONT2.DAT`.

This file stores multiple monochrome pictures, each of which is indexed by number and a DOS file name; they are numbered consecutively but the header can specify the first picture number. The pictures are then stored similar to [Netpbm](https://fileformats.archiveteam.org/wiki/PBM) format 4, but with alignment with two bytes instead of one byte.

Apparently, there is also a variant which lacks the DOS file names and has all pictures the same size, for use as custom fonts for displaying text, but no known files of this variant format exist. (Despite the name, the previously mentioned file does not use this format.)

## How to recognise it

Not recorded yet.

## Versions and variants

There are two kinds: pictures with DOS file names, and fonts without names. No file of the second kind is known.

## What opens it

| Program | What it does |
|---|---|
| farbfeldutil | separate converter |

This comes from an independent secondary source. No files have been opened to test it.

## Documentation

None found.

## Samples

The only known file is `FONT2.DAT`, in a collection of Infocom source code. No link was found.

## Original software

None found.

## Related formats

None known.

## Technical specification

A header gives the number of the first picture. The pictures are black and white, with one bit for each pixel, and each line is filled up to two bytes. This comes from the wiki.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Z-machine>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Z-machine_XZIP_Picture_Library), CC0
