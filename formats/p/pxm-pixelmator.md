---
id: pxm-pixelmator
name: "PXM (Pixelmator)"
also_known_as: []
kinds: ["raster"]
extensions: ["pxm"]
mime_types: []
platforms: ["Macintosh"]
developers: ["Pixelmator Team"]
first_released: "2007"
date_basis: "sourced"
registry_ids:
  just_solve: "PXM (Pixelmator)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples", "original software", "reverse engineering", "documentation"]
---

# PXM (Pixelmator)

PXM is the native raster graphics format of the Pixelmator image editor for Macintosh computers. It does not appear to be publicly documented.

## How to recognise it

TrID knows two beginnings: `PXMD` (from 2 files), and `PXMT_DOC` at offset 4 (from 28 files).

## Versions and variants

The two beginnings may be an older and a newer version; no source says.

## What opens it

No open reader for the full picture was found.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

- Pixelmator; macOS
- An archive.org item with this name is the iPhone app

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
