---
id: pgx-portfolio
name: "PGX (Portfolio)"
also_known_as: []
kinds: ["raster"]
extensions: ["pgx"]
mime_types: []
platforms: ["Atari Portfolio"]
developers: []
first_released: "1991"
date_basis: "sourced"
registry_ids:
  just_solve: "PGX (Portfolio)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pgx"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# PGX (Portfolio)

PGX is a raster and character graphics format for Atari Portfolio computers. It supports multiple images per file, and animation.

PGX files usually can contain images in PGT format or [PGC](../p/pgc-portfolio-graphics-compressed.md) format (except without the 3-byte PGC file header).

## How to recognise it

A PGX file begins with the ASCII string "`PGX`".

Names other tools give it: `Portfolio PGX bitmap`, `deark: pgx (PGX (Portfolio Animation))`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | unpacks the pictures inside: takes out the PGC frames, which deark reads as a second step; text-screen frames are not supported |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Deark](http://entropymine.com/deark/) can extract the embedded PGC files.
- [Rest7 Online Image Converter](http://imageconverter.rest7.com/)

## Documentation

- [Specification for the PGX file format](https://www.idealine.info/portfolio/library/text/pgxspec.txt)

## Samples

- <http://www.atari-portfolio.co.uk/library/pages/tx-animat.html>
- [dexvert samples: pgx](https://sembiance.com/fileFormatSamples/image/pgx/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PGX_(Portfolio)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PGX_(Portfolio)), CC0
- [deark: `modules/portfolio.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/portfolio.c)
