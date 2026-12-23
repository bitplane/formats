---
id: pwg-raster
name: "PWG Raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: ["image/pwg-raster"]
platforms: []
developers: ["Printer Working Group"]
first_released: "2012"
date_basis: "sourced"
registry_ids:
  just_solve: "PWG Raster"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PWG Raster

PWG Raster is a subformat of [CUPS Raster](../c/cups-raster.md), intended to be used with printing, scanning, and fax systems. It is apparently designed to be more device-independent than CUPS Raster. PWG stands for Printer Working Group.

## How to recognise it

PWG Raster files begin with "`RaS2`" (as do some [CUPS Raster](../c/cups-raster.md) files).

## Versions and variants

Only PWG 5102.4-2012 was found.

## What opens it

| Program | What it does |
|---|---|
| CUPS library, RasterView | reads; RasterView shows CUPS, PWG and Apple raster files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [LibRaster](https://gitlab.com/libraster/libraster)
- [RasterView](https://web.archive.org/web/20130429040346/http://www.msweet.org/projects.php?Z7) (archived copy)

## Documentation

- [PWG Raster Format](https://ftp.pwg.org/pub/pwg/candidates/cs-ippraster10-20120420-5102.4.pdf)

### More links

- [Printer Working Group website](http://www.pwg.org/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [CUPS Raster](../c/cups-raster.md): the format it is a part of

## Technical specification

High byte first. After `RaS2` come the pages, each with a 1796-byte header and its picture. The first field of the header is the text `PwgRaster`. Each line starts with the number of times it is repeated. Colours within a line are then packed in runs, much like PackBits.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://ftp.pwg.org/pub/pwg/candidates/cs-ippraster10-20120420-5102.4.pdf>, dated 20 April 2012; its copyright starts in 2011
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PWG_Raster), CC0
- <https://www.msweet.org/rasterview/>
- <https://ftp.pwg.org/pub/pwg/candidates/cs-ippraster10-20120420-5102.4.pdf>
