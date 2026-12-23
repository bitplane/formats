---
id: pgx-portfolio
name: "PGX (Portfolio)"
also_known_as: []
kinds: ["raster"]
extensions: ["pgx"]
mime_types: []
platforms: ["Atari Portfolio"]
developers: ["Don Messerli, BJ Gleason"]
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "PGX (Portfolio)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pgx"]
opened_by: "open tool"
status: researched
needs: []
---

# PGX (Portfolio)

PGX is a raster and character graphics format for Atari Portfolio computers. It supports multiple images per file, and animation.

PGX files usually can contain images in PGT format or [PGC](../p/pgc-portfolio-graphics-compressed.md) format (except without the 3-byte PGC file header).

## How to recognise it

A PGX file begins with the ASCII string "`PGX`".

Names other tools give it: `Portfolio PGX bitmap`, `deark: pgx (PGX (Portfolio Animation))`.

## Versions and variants

Only version 1, of 25 November 1991, is known.

## What opens it

| Program | What it does |
|---|---|
| deark | takes out the PGC frames, which it reads as a second step; text frames are not supported; also finds PGX data inside `.com` programs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Rest7 Online Image Converter](https://web.archive.org/web/20151120235307/http://imageconverter.rest7.com/) (archived copy)

## Documentation

- [Specification for the PGX file format](https://www.idealine.info/portfolio/library/text/pgxspec.txt)

## Samples

- <https://web.archive.org/web/20121011031224/http://www.atari-portfolio.co.uk/library/pages/tx-animat.html> (archived copy)
- [dexvert samples: pgx](https://sembiance.com/fileFormatSamples/image/pgx/)

## Original software

None recorded yet.

## Related formats

- [PGC](../p/pgc-portfolio-graphics-compressed.md): the picture format of the frames

## Technical specification

An 8-byte header (`PGX`, version, four spare bytes) is followed by frames. Each has its own 8-byte header with a type, a length and a control byte. Four types are defined: PGC picture, PGT text screen, data for a particular program, and end of file. The control byte can make a frame wait for a key press.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PGX_(Portfolio)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PGX_(Portfolio)), CC0
- [deark: `modules/portfolio.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/portfolio.c)
- <https://www.idealine.info/portfolio/library/text/pgxspec.txt>
