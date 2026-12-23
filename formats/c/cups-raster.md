---
id: cups-raster
name: "CUPS Raster"
also_known_as: ["CUPS Raster Format"]
kinds: ["raster"]
extensions: []
mime_types: ["application/vnd.cups-raster"]
platforms: []
developers: ["Easy Software Products", "Apple"]
first_released: "~1999"
date_basis: "sourced"
registry_ids:
  just_solve: "CUPS Raster"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# CUPS Raster

Pages on their way to a printer, in the printing system CUPS. One program turns a document into this format, and another turns it into what the printer understands. Michael Sweet of Easy Software Products made CUPS; Apple bought it in 2007.

## How to recognise it

CUPS Raster v1 files begin with "`RaSt`" or "`tSaR`".

CUPS Raster v2 files begin with "`RaS2`" or "`2SaR`".

CUPS Raster v3 files begin with "`RaS3`" or "`3SaR`".

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 1 | 1999 | CUPS 1.0 and 1.1; not packed; starts with `RaSt` or `tSaR` | [CUPS](https://www.cups.org/doc/spec-raster.html), [Wikipedia](https://en.wikipedia.org/wiki/CUPS) |
| 2 | not found | CUPS 1.2; more fields, packed; starts with `RaS2` or `2SaR` | [CUPS](https://www.cups.org/doc/spec-raster.html) |
| 3 | not found | CUPS 1.2; as version 2, but not packed; starts with `RaS3` or `3SaR` | as above |

## What opens it

| Program | What it does |
|---|---|
| CUPS library, RasterView | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CUPS Raster Format](https://www.cups.org/doc/spec-raster.html)

### More links

- [CUPS website](https://www.cups.org/)
- [CUPS](https://en.wikipedia.org/wiki/CUPS)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PWG Raster](../p/pwg-raster.md): a related format for pages to print

## Technical specification

From the CUPS documentation. The first 4 bytes show the version and the byte order. Each page then has a header with four names of 64 bytes and many numbers of 4 bytes, such as the resolution, the width, the height, the bits per colour and the order of the colours. The pixels follow, line by line. In version 2 each line starts with a byte that says how often it is repeated, and runs of the same colour in the line are shortened.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/CUPS_Raster>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/CUPS_Raster), CC0
- <https://www.msweet.org/rasterview/>
