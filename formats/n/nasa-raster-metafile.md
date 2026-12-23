---
id: nasa-raster-metafile
name: "NASA Raster Metafile"
also_known_as: []
kinds: ["raster"]
extensions: ["rm"]
mime_types: []
platforms: []
developers: ["NASA Langley Research Center"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "NASA Raster Metafile"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["samples", "original software"]
---

# NASA Raster Metafile

A file for one or more raster pictures, made at NASA's Langley Research Center so that its graphics programs could exchange pictures and make films. NASA published the layout in 1989, together with a program that converts to and from other formats.

## How to recognise it

Each picture begins with a header of 512 bytes, and the first 16-bit number has the bits `1110` at the top and zeros below them (`E0 00`). The extension `.rm` is used by Tecplot. RealMedia video files have the same extension.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Raster Metafile | September 1989 | The only version found | [NASA TM 102588](https://ntrs.nasa.gov/api/citations/19900008850/downloads/19900008850.pdf) |

## What opens it

| Program | What it does |
|---|---|
| Tecplot Framer (closed, old) | a viewer; last came with Tecplot 360 2013 |

No open program was found.

## Documentation

- [Raster Metafile and Raster Metafile Translator](https://ntrs.nasa.gov/api/citations/19900008850/downloads/19900008850.pdf), NASA Technical Memorandum 102588, 1989: appendix A has the full layout
- [Viewing Raster Metafiles with Framer](https://kb.tecplot.com/2019/06/12/viewing-raster-metafiles-framer/), Tecplot

## Samples

None recorded yet.

## Original software

- Raster Metafile Translator (RMT), NASA's own converter: no copy found
- Framer, by Tecplot: only reads

## Related formats

None recorded yet.

## Technical specification

From NASA's report. The file is a row of 16-bit commands. The top four bits say which command it is and the other twelve bits hold its value.

The header is 128 numbers of 32 bits:

| Number | Meaning |
|---|---|
| 1 | the header command |
| 2, 3 | greatest width and height |
| 4 | 1 = colour table, 0 = brightness values |
| 5 | 1 = colour, 0 = black and white |
| 6 | bits for each colour table entry |
| 7 | number of channels, up to 16 |
| 8 | bits per pixel, or the length of the colour table |
| 9 to 24 | background colour for each channel |
| 25 to 128 | not used |

There are commands for runs of equal pixels, single pixels, brightness, colour numbers, moving to another column or row, colour table entries, the end of a row and the end of a frame. Colour pictures without a table are stored one channel after another.

## Open questions and notes

- PNGCrushCS has an open request for this format (issue #732).

## Sources

- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/NASA_Raster_Metafile), CC0
- Date: <https://ntrs.nasa.gov/api/citations/19900008850/downloads/19900008850.pdf>
- <https://kb.tecplot.com/2019/06/12/viewing-raster-metafiles-framer/>
