---
id: pixfolio-catalog
name: "PixFolio catalog"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["cat", "cix"]
mime_types: []
platforms: ["Windows"]
developers: ["Allen C. Kempe"]
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "PixFolio catalog"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["versions"]
---

# PixFolio catalog

PixFolio, including its predecessor ShowGIF (also written Showgif), is an image viewer and image file management application for Windows. It was developed by Allen C. Kempe and (for some versions) Paul R. Hachey.

Versions exist for Windows 3.x, and 32-bit Windows. This article might only cover the Windows 3.x versions.

PixFolio's "catalog" database consists of a .CAT data file, and a companion .CIX index file. The CAT file contains thumbnail images, and other metadata.

## How to recognise it

CAT format is quirky, and potentially difficult to identify. It consists of a sequence of items, almost all of which contain an image. Each item seems to have a 373-byte fixed header, followed by variable-length segments. Provided the first item contains an image, a CAT file can probably be identified fairly reliably, but more research is needed. The timestamp is the most distinctive field, but it has different formats in different files. Bytes (hex) `28 00 00 00` (a [BMP](../b/bmp.md) header field) should appear at offset {374 + {the 2-byte integer at offset 369} }.

CIX: (TODO)

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | takes out the thumbnails as BMP files, also deleted ones if asked; only files from the Windows 3.x versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

There are many versions of PixFolio. Selected versions are listed here.

- PixFolio/ShowGIF
  - [ShowGIF v1.08](http://cd.textfiles.com/gigabytesw/017c/showgif.zip)
  - [ShowGIF v1.09l](http://cd.textfiles.com/ccbwindows93/VIEWERS/SGI109.ZIP)
  - [PixFolio v1.00](http://cd.textfiles.com/ccbwindows93/GRAPHICS/PIXF20.ZIP)
  - [PixFolio v1.04.14](http://cd.textfiles.com/ccbwindows93/VIEWERS/PIXF1414.ZIP)
  - [PixFolio v2.0.29 (beta)](http://cd.textfiles.com/ccbwindows93/GRAPHICS/PIXF20.ZIP)
  - [PixFolio v2.0.104](http://cd.textfiles.com/swheaven3/WINGRAPH/PIXF20.ZIP)
  - [PixFolio v2.0.155](http://cd.textfiles.com/cream07/windows/pixf2015.zip)
  - PixFolio v2.0.170: [Chip Hitware Vol. 3](https://archive.org/details/chiphitwarevol3) → CHIPHIT3/MULTMEDI/GRAFIK/PIXFOLIO/PIXF16.ZIP
  - [PixFolio 32-bit v2.0.176](http://cd.textfiles.com/cica/cica9608/disk2/DISC2/GRAPHICS/PIXF32.ZIP)

## Documentation

None found yet.

## Samples

- [Aztech's Super Games](https://archive.org/details/Aztechs_Super_Games_Aztech_New_Media_Corp_1994) → FOR_PC/*.{CAT,CIX}
- [Masterclips - The Art of Business](https://archive.org/details/MasterClipsBusiness) → CATALOGS/
- [dexvert samples: pixfolioCatalog](https://sembiance.com/fileFormatSamples/archive/pixfolioCatalog/)

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): how the thumbnails are stored

## Technical specification

A plain sequence of items, low byte first. Each has a 373-byte record with the file name at 0, the path at 25, a date near 343 and, from 363, the lengths of the thumbnail, the description and one more part. The description and thumbnail follow. The date is written in at least three ways, and nothing says which. From [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c#L3572).

What the ArchiveTeam wiki says:

### Disambiguation

Note that there are several other unrelated programs named ShowGIF.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PixFolio_catalog>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PixFolio_catalog), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 603
