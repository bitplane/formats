---
id: epsilon
name: "EPSILON"
also_known_as: []
kinds: ["raster"]
extensions: ["psi"]
mime_types: []
platforms: []
developers: []
first_released: "2006"
date_basis: "sourced"
registry_ids:
  just_solve: "EPSILON"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification", "samples"]
---

# EPSILON

EPSILON (in all capitals, though this does not appear to stand for anything) is an raster image compression format and program created by Alexander Simakov, and based on the Asad Islam and William Pearlman's SPECK algorithm. (source: EPSLILON source (0.9.2) → man → epsilon.1 (Unix man page in [Troff](https://fileformats.archiveteam.org/wiki/Troff) format)) It is composed of a number of independent blocks, each encoding a region of the original image, concatenated together, which means that images can be encoded in parallel. The EPSILON program can only convert to and from [PPM](https://fileformats.archiveteam.org/wiki/Netpbm_formats) and [PGM](https://fileformats.archiveteam.org/wiki/PGM).  EPSILON apparently did its own encryption before version 0.3.1.  As of 2020, the last release was in 2011. (source: <https://sourceforge.net/projects/epsilon-project/files/epsilon/)>

## How to recognise it

EPSILON blocks, and therefore EPSILON files, will begin with `1=type=`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| EPSILON | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [SourceForge page](https://sourceforge.net/projects/epsilon-project/)
- [Author's homepage](https://web.archive.org/web/20180910202252/<http://entropyware.info/)> (Russian)
- [GIS Raster benchmark](http://www.gaia-gis.it/raster_benchmark/)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Extensions

EPSILON uses the extension ".psi", for "ePSIlon".

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/EPSILON>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/EPSILON), CC0
- <https://sourceforge.net/projects/epsilon-project/>
