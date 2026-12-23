---
id: packpnm
name: "PackPNM"
also_known_as: []
kinds: ["raster"]
extensions: ["ppn"]
mime_types: []
platforms: []
developers: []
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: "PackPNM"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PackPNM

packPNM is a utility and format for losslessly compressing many [PNM](https://fileformats.archiveteam.org/wiki/Netpbm_formats), [BMP](../b/bmp.md), and [Radiance HDR](../r/radiance-hdr.md) image files. Like its counterpart [packJPG](../p/packjpg.md), it can be thought of as a graphics format, or as a special-purpose compression format.

See also [packARC](https://fileformats.archiveteam.org/wiki/packARC).

## How to recognise it

Apparently, the header of the file is left unchanged, except that the first byte is changed to 0x53 (ASCII "S"). So, a packPNM-compressed binary PPM file begins with "S6" instead of "P6". A compressed BMP file begins with "SM" instead of "BM".

## Versions and variants

The version is stored in the file and must match the program. The published source is version 1.6, which has experimental Radiance HDR support and still accepts files marked 1.4.

## What opens it

| Program | What it does |
|---|---|
| packPNM | reads and writes files of its own version; turns them back into PNM, BMP or HDR |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

  - [GitHub repository](https://github.com/packjpg/packPNM)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

### More links

- [packPNM website](http://packjpg.encode.ru/?page_id=73) (dead link, no archived copy found)

## Samples

None recorded yet.

## Original software

- packPNM writes the format. Source: <https://github.com/packjpg/packPNM>

## Related formats

- [packJPG](../p/packjpg.md): sister tool for JPEG
- [PBM, PGM and PPM](../p/pbm-pgm-ppm.md), [BMP](../b/bmp.md), [Radiance HDR](../r/radiance-hdr.md): what goes in and comes out

## Technical specification

The header of the original file, with its first byte changed to `S`, then one byte for the version (16 means 1.6), then the pixels as one arithmetic-coded stream.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PackPNM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PackPNM), CC0
- <https://raw.githubusercontent.com/packjpg/packPNM/master/README.md>
- [packPNM: `source/packpnm.cpp`](https://github.com/packjpg/packPNM/blob/master/source/packpnm.cpp)
