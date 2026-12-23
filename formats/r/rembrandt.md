---
id: rembrandt
name: "Rembrandt"
also_known_as: []
kinds: ["raster and vector"]
extensions: ["tcp"]
mime_types: []
platforms: ["Atari Falcon"]
developers: ["NeXT (a demo group)"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "Rembrandt"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["rembrandt"]
opened_by: "open tool"
status: researched
needs: []
---

# Rembrandt

Colour pictures from Rembrandt, a painting program for the Atari Falcon from December 1993. `.tcp` stands for True Color Picture.

## How to recognise it

`.tcp` files begin with ASCII "`TRUECOLR`".

Names other tools give it: `Rembrandt True Color Picture bitmap`.

## Versions and variants

The version number in the file is 1. No other is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture |
| wuimg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Rembrandt file format](https://temlib.org/AtariForumWiki/index.php/Rembrandt_file_format), a copy of the Atari-Forum wiki: the full layout

## Samples

- [dexvert samples: rembrandt](https://sembiance.com/fileFormatSamples/image/rembrandt/)

## Original software

- [Rembrandt](https://www.pouet.net/prod.php?which=52227), at pouët.net: writes this format

## Related formats

- [RAG-D](../r/rag-d.md): from another painting program for the same computer

## Technical specification

Numbers are big-endian. The file header has 18 bytes: `TRUECOLR`, the size of the file (4 bytes), the size of the header, the version, and the number of pictures.

Each picture has a header of 198 bytes: `PICT`, a length, the size of this header, the width, the height, two colours, a few flags, and 5 lines of 35 letters for notes. The pixels follow, 2 bytes each, with 5 bits for red, 6 for green and 5 for blue. A byte for packing exists but seems never to have been used.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Rembrandt>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Rembrandt), CC0
- [dexvert: `src/format/image/rembrandt.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/rembrandt.js)
- [recoil: `recoil.fu` line 14829](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L14829)
- <https://temlib.org/AtariForumWiki/index.php/Rembrandt_file_format>
- <https://www.pouet.net/prod.php?which=52227>
