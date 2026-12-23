---
id: pgc-portfolio-graphics-compressed
name: "PGC (Portfolio Graphics Compressed)"
also_known_as: []
kinds: ["raster"]
extensions: ["pgc"]
mime_types: []
platforms: ["Atari Portfolio"]
developers: []
first_released: "<=1991"
date_basis: "sourced"
registry_ids:
  just_solve: "PGC (Portfolio Graphics Compressed)"
  pronom: ["fmt/1734"]
  wikidata: []
  loc: []
  dexvert: ["pgc"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# PGC (Portfolio Graphics Compressed)

PGC is a bi-level image file format used on the Atari Portfolio palmtop computer. It uses [RLE compression](https://fileformats.archiveteam.org/wiki/Run-length_encoding). The image dimensions are always 240×64 pixels.

## How to recognise it

PGC files begin with a 3-byte signature: `0x50 0x47 0x01`.

Names other tools give it: `PGC Portfolio Graphics Compressed bitmap`, `deark: pgc (PGC (Portfolio graphics compressed))`, `Portfolio Graphic :pgc:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Portfolio Graphics Compressed File | not given | [fmt/1734](https://pronom.nationalarchives.gov.uk/fmt/1734) |

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture |
| RECOIL | decodes the picture: packed 240 by 64 |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [RECOIL](https://fileformats.archiveteam.org/wiki/RECOIL)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- <http://www.atari-portfolio.co.uk/library/pages/tx-graphics.html>

## Documentation

- [PGCSPEC.ZIP](http://cd.textfiles.com/blackphiles/PHILES/CODING/SPECS/PGCSPEC.ZIP)
- [Spec text](http://www.textfiles.com/programming/FORMATS/pgcspec.txt)

## Samples

- <http://www.atari-portfolio.co.uk/library/pages/tx-pgc-img.html>
- [dexvert samples: pgc](https://sembiance.com/fileFormatSamples/image/pgc/)

## Original software

None recorded yet.

## Related formats

- [PGF (Portfolio Graphics)](../p/pgf-portfolio-graphics.md)
- [PGX (Portfolio)](../p/pgx-portfolio.md)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PGC_(Portfolio_Graphics_Compressed)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PGC_(Portfolio_Graphics_Compressed)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 583
- [recoil: `recoil.fu` line 5253](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5253)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 361
