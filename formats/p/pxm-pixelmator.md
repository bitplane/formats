---
id: pxm-pixelmator
name: "PXM (Pixelmator)"
also_known_as: []
kinds: ["raster"]
extensions: ["pxm"]
mime_types: []
platforms: ["macOS"]
developers: ["Pixelmator Team"]
first_released: "2007"
date_basis: "sourced"
registry_ids:
  just_solve: "PXM (Pixelmator)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["specification", "samples", "reverse engineering", "documentation"]
---

# PXM (Pixelmator)

PXM is the native raster graphics format of the Pixelmator image editor for Macintosh computers. It does not appear to be publicly documented.

## How to recognise it

TrID knows two beginnings: `PXMD` (from 2 files), and `PXMT_DOC` at offset 4 (from 28 files).

## Versions and variants

The two beginnings may be an older and a newer version; no source says.

## What opens it

| Program | What it does |
|---|---|
| Pixelmator (Mac OS X) | the program itself |

No open reader for the full picture was found.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

- [MAC Easy 06/2011](https://archive.org/details/me-2011-06), cover CD: Pixelmator 1.6.7 as `Shareware/Pixelmator.zip` (39 MB). The program ran for 30 days without a licence, says the maker's [page of 2010](https://web.archive.org/web/20101026073813/http://www.pixelmator.com/try)
- [Pixelmator Classic: old versions](https://www.macupdate.com/app/mac/25879/pixelmator-classic/old-versions) on MacUpdate: 1.5.1 of February 2010 to 3.4.2 of December 2015
- An archive.org item with this name is the iPhone app

None of them was opened for this page.

## Related formats

Pixelmator Pro's `.pxd` is a different format, a ZIP file.

- [Pixelmator Pro document](../p/pixelmator-pro.md): the file of the later program

## Technical specification

Not known. Files that begin `PXMT_DOC` contain the names `HEADER` and `METADATA` (TrID).

## Open questions and notes

- pxdlib reads the later .pxd, not .pxm
- PNGCrushCS has a request for this format: [issue 1070](https://github.com/Hawkynt/PNGCrushCS/issues/1070)

## Sources

- Date: <https://en.wikipedia.org/wiki/Pixelmator>, the release of Pixelmator 1.0
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PXM_(Pixelmator)), CC0
- <https://github.com/yunruse/pxdlib>
- <https://en.wikipedia.org/wiki/Pixelmator>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Pixelmator bitmap; Pixelmator graphic; Pixelmator Pro image)
- [MAC Easy 06/2011: list of files](https://archive.org/details/me-2011-06)
- [Pixelmator: Try](https://web.archive.org/web/20101026073813/http://www.pixelmator.com/try), 2010
- [MacUpdate: Pixelmator Classic, old versions](https://www.macupdate.com/app/mac/25879/pixelmator-classic/old-versions)
