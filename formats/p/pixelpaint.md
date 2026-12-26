---
id: pixelpaint
name: "PixelPaint (SuperMac)"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Pixel Resources, SuperMac"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: "PixelPaint (SuperMac)"
  pronom: []
  wikidata: ["Q7199701"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# PixelPaint (SuperMac)

PixelPaint is a discontinued line of raster graphics editing software for Classic Macintosh computers. It was developed by Pixel Resources, and distributed by SuperMac Software (a.k.a. SuperMac Technology). It has a native graphics file format.

## How to recognise it

From libmwaw: the first two bytes are 0. The next two are `7F FF` in version 1 files and `80 00` in version 2 files.

## Versions and variants

| Version | Picture sizes |
|---|---|
| 1 | fixed: 512x512, 720x576, 1024x768 or 1024x1024 |
| 2 | any size up to 1024x1024 |

From [libmwaw](https://github.com/deepin-community/libmwaw/blob/master/src/lib/PixelPaintParser.cxx). PixelPaint 3 and PixelPaint Professional are not covered there.

## What opens it

| Program | What it does |
|---|---|
| libmwaw (LibreOffice import library) | reads files of versions 1 to 2.1; no writing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- Macintosh Repository:
  - PixelPaint: [1.0](https://www.macintoshrepository.org/984-pixelpaint-1-0) · [2.1](https://www.macintoshrepository.org/240-pixelpaint-2-1) · [3](https://www.macintoshrepository.org/18424-pixelpaint-3)
  - PixelPaint Professional: [1.0](https://www.macintoshrepository.org/18374-pixelpaint-professional-1-0) · [2.0](https://www.macintoshrepository.org/18425-pixelpaint-professional-2-0)
- Macintosh Garden:
  - PixelPaint: [1.0](https://macintoshgarden.org/apps/pixelpaint-10) · [2.1](https://macintoshgarden.org/apps/pixelpaint-21) · [3](https://macintoshgarden.org/apps/pixelpaint-3)
  - PixelPaint Professional: [1.0](https://macintoshgarden.org/apps/pixelpaint-professional-10) · [2.0](https://macintoshgarden.org/apps/pixelpaint-professional-20)
- Supported by some versions of [Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop) (including v1.0.1 - see the [source code](https://computerhistory.org/blog/adobe-photoshop-source-code/))

## Documentation

### More links

- [PixelPaint](https://en.wikipedia.org/wiki/PixelPaint)
- [libmwaw: `PixelPaintParser.cxx`](https://github.com/deepin-community/libmwaw/blob/master/src/lib/PixelPaintParser.cxx)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

High byte first. A header, a 2048-byte colour table and a table of 144 patterns come before the picture, which has 256 colours. In version 2 the picture block starts with its own size and dimensions.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PixelPaint_(SuperMac)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PixelPaint_(SuperMac)), CC0
- <https://raw.githubusercontent.com/deepin-community/libmwaw/master/inc/libmwaw/MWAWDocument.hxx>
- <https://github.com/deepin-community/libmwaw/blob/master/src/lib/PixelPaintParser.cxx>
