---
id: imgstar
name: "ImgStar"
also_known_as: []
kinds: ["raster"]
extensions: ["flt", "cpx"]
mime_types: []
platforms: ["Unix"]
developers: ["Simon A. J. Winder"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "ImgStar"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# ImgStar

IMG*, or ImgStar, is an image processing toolkit developed by Simon A. J. Winder.

It uses the [Netpbm formats](https://fileformats.archiveteam.org/wiki/Netpbm_formats), supplemented by its own custom formats that support higher precision and floating-point samples.

## How to recognise it

ImgStar's custom file formats begin with one of the following ASCII signatures:
 ILibLong
 ILibRawLong
 ILibFloat
 ILibRawFloat
 ILibDouble
 ILibRawDouble
 ILibComplex
 ILibRawComplex
 ILibPolar 
 ILibRawPolar

## Versions and variants

Each type of number has two forms, one with `Raw` in its name. The README has the details.

## What opens it

| Program | What it does |
|---|---|
| ImgStar 1.0 (C source code) | the original toolkit; turns its formats into PGM and PPM |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ImgStar README](https://mirrors.nic.funet.fi/pub/graphics/packages/imgstar/imgstar.README): section 6 describes the formats

## Samples

None recorded yet.

## Original software

- [ImgStar 1.0](http://ftp.funet.fi/index/graphics/packages/imgstar/) (October 1994), Unix, with source code; writes the format

## Related formats

None recorded yet.

## Technical specification

See the README. Files have a header with one of the names above, then the size and the numbers.

## Open questions and notes

None recorded yet.

## Sources

- Date: [ImgStar README](https://mirrors.nic.funet.fi/pub/graphics/packages/imgstar/imgstar.README) (version 1.0, October 1994)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ImgStar), CC0
- <https://mirrors.nic.funet.fi/pub/graphics/packages/imgstar/imgstar.README>
