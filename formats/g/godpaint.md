---
id: godpaint
name: "GodPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["god"]
mime_types: []
platforms: ["Atari Falcon"]
developers: []
first_released: "1995"
date_basis: "sourced"
registry_ids:
  just_solve: "GodPaint"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["god"]
opened_by: "open tool"
status: researched
needs: []
---

# GodPaint

GodPaint (or God-Paint, or God Paint) is a paint program for Atari Falcon computers. It has a native .GOD raster image format. It is a simple uncompressed format with 16 bits/pixel (RGB 5-6-5 format), and a 6-byte header.

## How to recognise it

The first two bytes in a .GOD file are ostensibly a signature, but unfortunately they are not reliable. Usually they are set to `47 34` ("`G4`"), or `04 00`.
`.GOD` files are exactly 153606 bytes long.

Names other tools give it: `deark: godpaint`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only |
| deark | decodes the picture |
| wuimg | decodes the picture |
| Konvertor | listed by the ArchiveTeam wiki |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AtariForumWiki: GodPaint file format](https://temlib.org/AtariForumWiki/index.php/GodPaint_file_format)

## Samples

- [GodPaint demo](http://cd.textfiles.com/atarilibrary/atari_cd09/VISION/GRAFICS/PROGRAMM/GODPAINT/) → *.GOD
- [grafx2 issue](https://code.google.com/p/grafx2/issues/detail?id=499) → godfile.zip
- [dexvert samples: god](https://sembiance.com/fileFormatSamples/image/god/)

## Original software

- [GodPaint](http://www.reservoir-gods.com/files/utils/godpaint.zip), Atari Falcon
- [GodPaint demo](http://cd.textfiles.com/atarilibrary/atari_cd09/VISION/GRAFICS/PROGRAMM/GODPAINT/)

## Related formats

None recorded yet.

## Technical specification

From the Atari Forum Wiki: big-endian. A 2-byte number that the program ignores, width and height, then 2 bytes per pixel with 5 bits of red, 6 of green and 5 of blue. No compression.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/GodPaint>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/GodPaint), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 289
- [dexvert: `src/format/image/god.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/god.js)
- [recoil: `recoil.fu` line 14805](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14805)
- [Atari Forum Wiki: GodPaint](https://temlib.org/AtariForumWiki/index.php/GodPaint_file_format)
