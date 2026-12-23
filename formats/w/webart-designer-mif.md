---
id: webart-designer-mif
name: "WebArt Designer MIF"
also_known_as: []
kinds: ["raster"]
extensions: ["mif"]
mime_types: []
platforms: []
developers: ["IBM"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["webArtDesignerGraphics"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# WebArt Designer MIF

Pictures from WebArt Designer, a program for web graphics that was part of IBM's WebSphere products.

## How to recognise it

Files start with `MIMG` and `0D 0A 1A` (`4D 49 4D 47 0D 0A 1A`). `MHDR` follows at byte 12 and `IPNG`, with a PNG picture after it, at byte 24.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| foremost | a tool that finds files inside other files; it takes out the PNG pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: webArtDesignerGraphics](https://sembiance.com/fileFormatSamples/image/webArtDesignerGraphics/)

## Original software

None recorded yet.

## Related formats

- [PNG](../p/png.md): the file is built in a similar way and holds PNG pictures

## Technical specification

Not written yet.

## Open questions and notes

- What the file holds besides the PNG pictures was not found out. TrID's pattern shows texts about pages and backgrounds.

## Sources

- Date: no source
- [dexvert: `src/format/image/webArtDesignerGraphics.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/webArtDesignerGraphics.js)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
