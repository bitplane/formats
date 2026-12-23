---
id: draw256
name: "Draw256"
also_known_as: []
kinds: ["raster"]
extensions: ["vga"]
mime_types: []
platforms: ["DOS"]
developers: ["Matthew Hildebrand"]
first_released: "1992?"
date_basis: "sourced"
registry_ids:
  just_solve: "Draw256"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["draw256"]
opened_by: "open tool"
status: researched
needs: []
---

# Draw256

Draw256 is a paint program for DOS, developed by Matthew Hildebrand. It has a native .VGA raster graphics format.

## How to recognise it

Extension `.vga`. No signature: the file starts with the palette.

## Versions and variants

No versions of the file are known.

## What opens it

| Program | What it does |
|---|---|
| abydos | decodes the picture |
| dexvert | identifies only, by the extension |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: draw256](https://sembiance.com/fileFormatSamples/image/draw256/)

## Original software

- [Draw256 2.21](http://cd.textfiles.com/megarom/megarom3/GRAPHICS/APPS/DRAWV221.ZIP), DOS; writes the format. Also on [archive.org](https://archive.org/details/DRAWV221_ZIP) (1993)

## Related formats

None recorded yet.

## Technical specification

From abydos: a palette of 256 three-byte colours (red, green, blue; 768 bytes), then the width and height in 2 bytes each, then one byte per pixel. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Draw256>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Draw256), CC0
- [dexvert: `src/format/image/draw256.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/draw256.js)
- [abydos 0.2.12](http://snisurset.net/code/abydos/files/abydos-0.2.12.tar.xz), `plugins/nile/ni-draw256.c`
- [archive.org: Draw256 v2.21](https://archive.org/details/DRAWV221_ZIP)
