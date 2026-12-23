---
id: drawit-atari
name: "DrawIt (Atari)"
also_known_as: []
kinds: ["raster"]
extensions: ["dit"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Antic Software"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "DrawIt (Atari)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["drawIt"]
opened_by: "open tool"
status: researched
needs: []
---

# DrawIt (Atari)

DrawIt (Atari) is a graphics program for the Atari line of home computers. It was published by Antic Software in 1985.

## How to recognise it

Files are exactly 3845 bytes long.

## Versions and variants

No versions are known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [DrawIt](http://www.atarimania.com/utility-atari-400-800-xl-xe-drawit_30485.html)

## Samples

- [dexvert samples: drawIt](https://sembiance.com/fileFormatSamples/image/drawIt/)

## Original software

- DrawIt, Atari 8-bit; see [Atarimania](http://www.atarimania.com/utility-atari-400-800-xl-xe-drawit_30485.html)

## Related formats

None recorded yet.

## Technical specification

From RECOIL: a plain dump of an Atari graphics mode 7 screen, 160 by 96 pixels in 4 colours (3,840 bytes of 2-bit pixels), then five bytes of colours.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/DrawIt_(Atari)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DrawIt_(Atari)), CC0
- [recoil: `recoil.fu` line 16641](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L16641)
- [dexvert: `src/format/image/drawIt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/drawIt.js)
