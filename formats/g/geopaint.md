---
id: geopaint
name: "GeoPaint"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Commodore 64"]
developers: ["Berkeley Softworks"]
first_released: "1986"
date_basis: "sourced limit: the year of the first version of the program"
registry_ids:
  just_solve: "GeoPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# GeoPaint

geoPaint is a paint program included with the GEOS operating system. It has an associated raster graphics format. This article mainly covers the Commodore 64 version; there might be different geoPaint formats for other GEOS platforms.

geoPaint images use [VLIR](https://fileformats.archiveteam.org/wiki/GEOS_VLIR) format, so they are not ordinary files. On non-GEOS platforms, they must use a transfer format such as [Convert](https://fileformats.archiveteam.org/wiki/GEOS_Convert) or [D64](https://fileformats.archiveteam.org/wiki/D64).

## How to recognise it

Not recorded yet.

## Versions and variants

The Commodore 64 version is described here. Whether other GEOS computers use the same layout is not known.

## What opens it

| Program | What it does |
|---|---|
| [geosLib](https://github.com/karstenw/geosLib) (Python) | converts geoPaint pictures in CVT files and disk images to PNG |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GEOPAINT FILE FORMAT](http://zimmers.net/anonftp/pub/cbm/geos/programming/documents/geoPaint%20format.txt): full description
- [GeoPaint File Format](http://commodore64.wikispaces.com/GeoPaint+File+Format): the site has closed

## Samples

- <http://zimmers.net/anonftp/pub/cbm/geos/graphics/images/index.html>

## Original software

- GEOS for the Commodore 64

## Related formats

None recorded yet.

## Technical specification

From the description: a page is 640 by 720 pixels. The file has 45 parts, one for every 16 lines. A part holds the bitmap in blocks of 8 by 8 pixels, and one byte with two of 16 colours for each block. Each part is packed.

## Open questions and notes

PNGCrushCS reads plain lines of pixels, not the real file structure.

## Sources

- Date: <https://en.wikipedia.org/wiki/GEOS_(8-bit_operating_system)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GeoPaint), CC0
- <https://github.com/karstenw/geosLib>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 170
- <http://zimmers.net/anonftp/pub/cbm/geos/programming/documents/geoPaint%20format.txt>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/GeoPaint`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/GeoPaint)
