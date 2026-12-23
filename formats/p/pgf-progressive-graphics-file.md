---
id: pgf-progressive-graphics-file
name: "PGF (Progressive Graphics File)"
also_known_as: []
kinds: ["raster"]
extensions: ["pgf"]
mime_types: []
platforms: []
developers: []
first_released: "<=2006"
date_basis: "sourced"
registry_ids:
  just_solve: "PGF (Progressive Graphics File)"
  pronom: ["fmt/1128"]
  wikidata: []
  loc: []
  dexvert: ["progressiveGraphicsFile"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# PGF (Progressive Graphics File)

PGF (Progressive Graphics File) is a raster image file format that uses [wavelet compression](https://fileformats.archiveteam.org/wiki/wavelet_compression).

## How to recognise it

Files being with ASCII characters "`PGF`".

Names other tools give it: `Progressive Graphics image data`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Progressive Graphics File | not given | [fmt/1128](https://pronom.nationalarchives.gov.uk/fmt/1128) |

## What opens it

| Program | What it does |
|---|---|
| pgf | decodes the picture: command-line tool of libPGF, the format's own open-source library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [libPGF](http://sourceforge.net/projects/libpgf/): C++ library, and command-line utilities
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

### More links

- [libPGF.org](http://www.libpgf.org/)
- [Wikipedia article](https://en.wikipedia.org/wiki/Progressive_Graphics_File)

## Samples

- [dexvert samples: progressiveGraphicsFile](https://sembiance.com/fileFormatSamples/image/progressiveGraphicsFile/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

PGF files (version 6, at least) begin with a 24-byte fixed header.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PGF_(Progressive_Graphics_File)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PGF_(Progressive_Graphics_File)), CC0
- <https://www.libpgf.org/>
