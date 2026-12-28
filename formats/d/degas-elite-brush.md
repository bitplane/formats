---
id: degas-elite-brush
name: "DEGAS Elite brush"
also_known_as: []
kinds: ["raster"]
extensions: ["bru"]
mime_types: []
platforms: ["Atari ST", "Atari STE"]
developers: ["Tom Hudson"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: "DEGAS Elite brush"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["degasEliteBrush"]
opened_by: "open tool"
status: researched
needs: []
---

# DEGAS Elite brush

A paint brush shape for DEGAS Elite, Tom Hudson's paint program for the Atari ST. It is a black-and-white picture of 8 by 8 pixels.

## How to recognise it

Extension `.bru`. Files are exactly 64 bytes long, and every byte is 0 or 1.

## Versions and variants

No versions are known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture; read only, since 2.0.0 (2013), when it was called FAIL |
| wuimg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DEGAS Elite manual](https://archive.org/details/degas-elite-integral-solutions) (Batteries Included, 1986), Appendix E, page 77: the layout of the brush file, which is the same in the first DEGAS

## Samples

- <http://cd.textfiles.com/806atari/401-500/438/DEGELITE/BRUSHES/>
- [dexvert samples: degasEliteBrush](https://sembiance.com/fileFormatSamples/image/degasEliteBrush/)

## Original software

- DEGAS Elite, by Tom Hudson, published by Batteries Included in 1986; Atari ST. Brush and block files from the program's disk are at [textfiles.com](http://cd.textfiles.com/806atari/401-500/438/DEGELITE/)

## Related formats

- [DEGAS image](../d/degas-image.md): the program's pictures
- [DEGAS Elite icon](../d/degas-elite-icon.md): icons from the same program

## Technical specification

64 bytes, one per pixel, 8 rows of 8, top row first. RECOIL draws 0 as black and 1 as white. There is no header.

## Open questions and notes

None recorded yet.

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/DEGAS_Elite_brush), CC0
- [dexvert: `src/format/image/degasEliteBrush.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/degasEliteBrush.js)
- [recoil: `recoil.fu` line 5026](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5026)
- Date: DEGAS Elite, 1986, [Wikipedia: DEGAS (software)](https://en.wikipedia.org/wiki/DEGAS_%28software%29)
- [RECOIL release news](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml)
