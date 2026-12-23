---
id: geopaint
name: "GeoPaint"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: []
developers: []
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "GeoPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# GeoPaint

geoPaint is a paint program included with the GEOS operating system. It has an associated raster graphics format. This article mainly covers the Commodore 64 version; there might be different geoPaint formats for other GEOS platforms.

geoPaint images use [VLIR](https://fileformats.archiveteam.org/wiki/GEOS_VLIR) format, so they are not ordinary files. On non-GEOS platforms, they must use a transfer format such as [Convert](https://fileformats.archiveteam.org/wiki/GEOS_Convert) or [D64](https://fileformats.archiveteam.org/wiki/D64).

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| geosLib (Python, open source) | separate converter: converts geoPaint in CVT files and disk images to PNG |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GEOPAINT FILE FORMAT](http://zimmers.net/anonftp/pub/cbm/geos/programming/documents/geoPaint%20format.txt)
- [GeoPaint File Format](http://commodore64.wikispaces.com/GeoPaint+File+Format)

- Notes: GEOPAINT FILE FORMAT text

## Samples

- <http://zimmers.net/anonftp/pub/cbm/geos/graphics/images/index.html>

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS reads bare scanlines, not the VLIR file

## Sources

- Date: <https://en.wikipedia.org/wiki/GEOS_(8-bit_operating_system)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GeoPaint), CC0
- <https://github.com/karstenw/geosLib>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 170
- <http://zimmers.net/anonftp/pub/cbm/geos/programming/documents/geoPaint%20format.txt>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/GeoPaint`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/GeoPaint)
