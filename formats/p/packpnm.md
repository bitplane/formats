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
status: draft
needs: ["versions", "specification", "samples"]
---

# PackPNM

packPNM is a utility and format for losslessly compressing many [PNM](https://fileformats.archiveteam.org/wiki/Netpbm_formats), [BMP](../b/bmp.md), and [Radiance HDR](../r/radiance-hdr.md) image files. Like its counterpart [packJPG](../p/packjpg.md), it can be thought of as a graphics format, or as a special-purpose compression format.

See also [packARC](https://fileformats.archiveteam.org/wiki/packARC).

## How to recognise it

Apparently, the header of the file is left unchanged, except that the first byte is changed to 0x53 (ASCII "S"). So, a packPNM-compressed binary PPM file begins with "S6" instead of "P6". A compressed BMP file begins with "SM" instead of "BM".

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| packPNM | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [packPNM](http://packjpg.encode.ru/?page_id=73)
  - [GitHub repository](https://github.com/packjpg/packPNM)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)

## Documentation

### More links

- [packPNM website](http://packjpg.encode.ru/?page_id=73)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PackPNM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PackPNM), CC0
- <https://raw.githubusercontent.com/packjpg/packPNM/master/README.md>
