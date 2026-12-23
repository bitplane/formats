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
status: researched
needs: []
---

# PGF (Portfolio Graphics)

PGF is an uncompressed bi-level image file format used on the Atari Portfolio palmtop computer. The image dimensions are always 240×64 pixels.

## How to recognise it

Names other tools give it: `deark: pf_pgf (PGF (Portfolio graphics))`, `Portfolio Graphic Compressed :pgf:`.

There is no signature. A file is always 1,920 bytes long.

## Versions and variants

Only one form is known.

## What opens it

| Program | What it does |
|---|---|
| deark | reads; no writing |
| wuimg | reads |
| RECOIL | reads; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- <https://web.archive.org/web/20121026174006/http://www.atari-portfolio.co.uk/library/pages/tx-graphics.html> (archived copy)
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/) (dead link, no archived copy found)

## Documentation

- [PGC specification](http://www.textfiles.com/programming/FORMATS/pgcspec.txt): describes PGF in its introduction

## Samples

- <https://web.archive.org/web/20121011031347/http://www.atari-portfolio.co.uk/library/pages/tx-pgf-img.html> (archived copy)
- [dexvert samples: portfolioGraphics](https://sembiance.com/fileFormatSamples/image/portfolioGraphics/)

## Original software

None recorded yet.

## Related formats

- [PGC (Portfolio Graphics Compressed)](../p/pgc-portfolio-graphics-compressed.md)

## Technical specification

A copy of the Portfolio's screen memory: 64 rows of 30 bytes, one bit per pixel.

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
