---
id: iplab
name: "IPLab"
also_known_as: ["IPL (Scanalytics image sequence)"]
kinds: ["scientific or geospatial"]
extensions: ["ipl"]
mime_types: []
platforms: []
developers: ["Scanalytics"]
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "IPLab"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# IPLab

IPLab is a program for microscope pictures by Scanalytics. A file can hold a series of pictures. The IPLab library by AForge.NET is something else.

## How to recognise it

Files begin with `iiii` or `mmmm` and have `data` at offset 12.

## Versions and variants

No versions were found. ImageMagick calls the format IPL.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats (Java) | reads the pixels |
| ImageMagick | reads and writes, under the name IPL |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: IPLab](https://bio-formats.readthedocs.io/en/stable/formats/iplab.html): rates the available information as very good
- [ImageMagick: formats](https://imagemagick.org/script/formats.php)

## Samples

None recorded yet.

## Original software

- [ImageMagick](https://imagemagick.org/), open source; writes the format

## Related formats

None recorded yet.

## Technical specification

From Bio-Formats and ImageMagick: `iiii` for little-endian or `mmmm` for big-endian files, a version, and `data`. Then the length, width, height, number of colours, slices and times, and the type of the numbers. The plain pixels start at offset 44.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/IPLab), CC0
- [Bio-Formats: IPLabReader.java](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/IPLabReader.java)
- [Bio-Formats: IPLab](https://bio-formats.readthedocs.io/en/stable/formats/iplab.html)
- [ImageMagick: `coders/ipl.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/ipl.c)
