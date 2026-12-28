---
id: national-geographic-cng
name: "National Geographic CNG"
also_known_as: []
kinds: ["raster"]
extensions: ["cng"]
mime_types: []
platforms: ["Windows", "macOS"]
developers: ["National Geographic"]
first_released: "<=2010"
date_basis: "sourced limit: the disc set of 2010, on the Internet Archive"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "MIME type"]
---

# National Geographic CNG

Magazine page from the disc set "The Complete National Geographic". It is an ordinary [JPEG](../j/jpeg.md) file in which every byte was changed in the same way.

## How to recognise it

Begins with hex `10 37 10`: the first bytes of a JPEG file, changed as described below.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [cng2jpg](https://github.com/laurb9/cng2jpg/blob/27a7e0d7c3d3fcfb39603f9d9e949b92b06f558a/cng2jpg.py) | Python; turns the files into JPEG |
| [cng2jpg for Windows](https://github.com/keithn/cng2jpg/tree/a194c442333d92fcce9ab50d35a9f44681d8f02d) | the same with a window, in C# |
| [natgeoconv](https://github.com/tweitzel/natgeoconv/blob/6d3f6cb8d26f394dfabafc573bf72a662f32d600/natgeoconv.py) | Python; makes one CBZ file of each issue |
| [cng_to_jpg](https://github.com/yostinso/cng_to_jpg/tree/f089255742c929a48d80814b89ee22511df05f5b) | runs in a web browser |
| [National Geographic CNG Converter](https://github.com/jeffbiss/National-Geographic-CNG-Converter/tree/ee1a9c6139a718a185bc97859e5cd38666595174) | Python; makes PDF files |

## Documentation

- [Modernising the National Geographic CD-ROM collection](https://virtuallyfun.com/2024/02/07/modernising-the-national-geographic-cd-rom-collection/): the older discs with plain JPEG, and the newer ones with `.cng`

## Samples

None recorded yet.

## Original software

- [The Complete National Geographic](https://archive.org/details/9781426340116): the discs of 2010, with viewer and pages; the viewer needs Adobe AIR
- [Disc 1 of the 2013 edition](https://archive.org/details/cng-disc-1); discs 2 to 6 are there too
- [Disc 7](https://archive.org/details/cng-1013): January 2010 to December 2013
- [Version 1.12 for Windows](https://archive.org/details/cng-1.12-windows-installer): the viewer alone

## Related formats

None known.

## Technical specification

Every byte is combined with 239 (hex `EF`) by exclusive or. Doing the same again gives the JPEG file.

## Open questions and notes

- The CD-ROM set of 1997 has plain JPEG files: [the whole set](https://archive.org/details/ngs-1888-1997).

## Sources

- [Modernising the National Geographic CD-ROM collection](https://virtuallyfun.com/2024/02/07/modernising-the-national-geographic-cd-rom-collection/)
