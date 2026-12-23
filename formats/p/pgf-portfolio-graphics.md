---
id: pgf-portfolio-graphics
name: "PGF (Portfolio Graphics)"
also_known_as: []
kinds: ["raster"]
extensions: ["pgf"]
mime_types: []
platforms: ["Atari Portfolio"]
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "PGF (Portfolio Graphics)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["portfolioGraphics"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# PGF (Portfolio Graphics)

PGF is an uncompressed bi-level image file format used on the Atari Portfolio palmtop computer. The image dimensions are always 240×64 pixels.

## How to recognise it

Names other tools give it: `deark: pf_pgf (PGF (Portfolio graphics))`, `Portfolio Graphic Compressed :pgf:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| wuimg | decodes the picture |
| RECOIL | decodes the picture: plain 240 by 64 |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- <http://www.atari-portfolio.co.uk/library/pages/tx-graphics.html>
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)

## Documentation

None found yet.

## Samples

- <http://www.atari-portfolio.co.uk/library/pages/tx-pgf-img.html>
- [dexvert samples: portfolioGraphics](https://sembiance.com/fileFormatSamples/image/portfolioGraphics/)

## Original software

None recorded yet.

## Related formats

- [PGC (Portfolio Graphics Compressed)](../p/pgc-portfolio-graphics-compressed.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

Files have no header, and are exactly 1920 bytes in size. As the images are monochrome, only one bit is needed per pixel, or eight pixels per byte.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PGF_(Portfolio_Graphics)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PGF_(Portfolio_Graphics)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 585
- [dexvert: `src/format/image/portfolioGraphics.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/portfolioGraphics.js)
- [recoil: `recoil.fu` line 5245](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5245)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 360
