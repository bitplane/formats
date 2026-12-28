---
id: hips
name: "HIPS"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: []
mime_types: []
platforms: ["Unix"]
developers: ["New York University", "Michael S. Landy"]
first_released: "~1982"
date_basis: "sourced"
registry_ids:
  just_solve: "HIPS"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "versions", "specification", "samples", "original software"]
---

# HIPS

HIPS is a proprietary image processing and computer vision toolkit for Unix computers. It was developed at New York University, primarily by Michael S. Landy. This article describes its native raster graphics file format.

## How to recognise it

No signature was found.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `hipstopgm` | decodes the picture; puts all pictures of a series below each other |
| [XV Jumbo Patches](http://www.gregroelofs.com/greg_xv.html) | adds the format to the viewer XV |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed; not tested by its author |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Netpbm: hipstopgm](https://netpbm.sourceforge.net/doc/hipstopgm.html)
- [The HIPS Image Processing System](http://www.cns.nyu.edu/~msl/hipsdescr.html) (did not answer in December 2026)

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "HIPS" together with "image processing". The web archive's index did not answer for the author's pages at cns.nyu.edu.

## Related formats

None recorded yet.

## Technical specification

What the ArchiveTeam wiki says:

### Format details

HIPS format appears to begin with a plain text header section, with one (unlabeled) item per line. The header section is terminated by a line consisting of a single period.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HIPS>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HIPS), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [Netpbm: hipstopgm](https://netpbm.sourceforge.net/doc/hipstopgm.html)
