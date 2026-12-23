---
id: pgc-portfolio-graphics-compressed
name: "PGC (Portfolio Graphics Compressed)"
also_known_as: []
kinds: ["raster"]
extensions: ["pgc"]
mime_types: []
platforms: ["Atari Portfolio"]
developers: ["Don Messerli, Software Vineyard"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "PGC (Portfolio Graphics Compressed)"
  pronom: ["fmt/1734"]
  wikidata: []
  loc: []
  dexvert: ["pgc"]
opened_by: "open tool"
status: researched
needs: []
---

# PGC (Portfolio Graphics Compressed)

PGC is a bi-level image file format used on the Atari Portfolio palmtop computer. It uses [RLE compression](https://fileformats.archiveteam.org/wiki/Run-length_encoding). The image dimensions are always 240×64 pixels.

## How to recognise it

PGC files begin with a 3-byte signature: `0x50 0x47 0x01`.

Names other tools give it: `PGC Portfolio Graphics Compressed bitmap`, `deark: pgc (PGC (Portfolio graphics compressed))`, `Portfolio Graphic :pgc:`.

## Versions and variants

Only revision 1 is known; the third byte of the file is the revision number.

PRONOM: [fmt/1734](https://pronom.nationalarchives.gov.uk/fmt/1734), Portfolio Graphics Compressed File.

## What opens it

| Program | What it does |
|---|---|
| deark | reads; no writing |
| RECOIL | reads; no writing |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- <http://www.atari-portfolio.co.uk/library/pages/tx-graphics.html> (dead link, no archived copy found)

## Documentation

- [PGCSPEC.ZIP](http://cd.textfiles.com/blackphiles/PHILES/CODING/SPECS/PGCSPEC.ZIP)
- [Spec text](http://www.textfiles.com/programming/FORMATS/pgcspec.txt)

## Samples

- <https://web.archive.org/web/20121011031342/http://www.atari-portfolio.co.uk/library/pages/tx-pgc-img.html> (archived copy)
- [dexvert samples: pgc](https://sembiance.com/fileFormatSamples/image/pgc/)

## Original software

None recorded yet.

## Related formats

- [PGF (Portfolio Graphics)](../p/pgf-portfolio-graphics.md)
- [PGX (Portfolio)](../p/pgx-portfolio.md)

## Technical specification

A three-byte header, then runs. A byte with the top bit set repeats the next byte up to 127 times; a byte without it says how many plain bytes follow. Unpacked, the picture is a 1,920-byte [PGF](../p/pgf-portfolio-graphics.md) screen.

## Open questions and notes

None recorded yet.

## Sources

- Date: [PGC specification](http://www.textfiles.com/programming/FORMATS/pgcspec.txt), revision 1, 4 January 1991
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PGC_(Portfolio_Graphics_Compressed)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 583
- [recoil: `recoil.fu` line 5253](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5253)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 361
