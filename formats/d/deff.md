---
id: deff
name: "DEFF (Data Exchange File Format)"
also_known_as: ["Data Exchange File Format", "Raster DEFF"]
kinds: ["scientific or geospatial"]
extensions: ["aci", "cri", "pdi"]
mime_types: []
platforms: []
developers: ["Advanced Technology Laboratories (ATL)"]
first_released: "1992"
date_basis: "first copyright year in the specification; version 2.5 is dated 25 March 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "software that opens it", "second reader"]
---

# DEFF (Data Exchange File Format)

DEFF was made to carry ultrasound pictures and short loops from scanners to printers and review stations. The files are [TIFF](../t/tiff.md) files with a second, private directory of medical fields.

## How to recognise it

- A TIFF header (`II` or `MM`, then 42).
- The directory holds tag 0x8442, Extended Tags Offset. The specification calls this tag the main sign that a TIFF file is a DEFF file.
- On a DEFF disk, the files `ARCHIVEQ.DB` and `PRINTQ.DB` in the root folder list all pictures.

## Versions and variants

| Class | File ending | What it holds |
| --- | --- | --- |
| Camera Ready | `.CRI` | One picture, 8-bit grey, 8-bit palette or 24-bit colour, made so that ordinary TIFF readers can show it |
| Archive | `.ACI` | One picture or a loop, also with 16-bit pixels that ordinary readers don't know |
| Pictorial | `.PDI` | A small picture for a picture list, one sixteenth of the usual area |
| Results, research, audio | `.RCD`, `.UCD`, `.ACS` | No pictures; named in the specification but not laid out |

Versions up to 2.1 had one directory for each frame; from 2.2 on there is only one. Versions 2.2 to 2.5 store the same data and share the version number 12.

## What opens it

| Program | What it does |
|---|---|
| Any TIFF reader | Should show the Camera Ready files, says the specification. Not tried |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Data Exchange File Format, version 2.5](http://www.dclunie.com/documents/DEFF_2_5_1994.pdf), ATL's specification, 84 scanned pages
- [Medical Image Format FAQ, part 2](http://www.dclunie.com/medical-image-faq/html/part2.html), a short description by David Clunie
- [Ultrasound image format could boost connectivity](https://www.diagnosticimaging.com/view/ultrasound-image-format-could-boost-connectivity), Diagnostic Imaging, 7 April 1993: who took part

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the format underneath
- [DICOM](../d/dicom.md): the standard that DEFF was meant to fill in for

## Technical specification

Everything not listed here is as in TIFF 5.0. DEFF adds these rules:

- All rows of a frame lie in one strip, or in one strip for each colour plane.
- Compression is none (1), LZW (5) or PackBits (32773). LZW is expected to be used with horizontal differencing.
- The Artist tag holds the copyright note and its text follows the file header directly.
- The first number of the Page Number tag is always 0; the second is the number of frames.

Tag 0x8442 in the TIFF directory gives the file offset of the Extended Directory. It is built like a TIFF directory, but its tag numbers are DEFF's own. TIFF tag 0x8440 is the Archive Pixel Type:

| Value | Pixel |
| --- | --- |
| 1 | 8-bit grey, 0 is black |
| 2 | 24-bit red, green, blue |
| 3 | 8-bit index into the colour map |
| 4 | 16 bits, always low byte first. Top bit 1: 5 bits each of red, green and blue. Top bit 0: 7 unused bits and 8 bits of grey |
| 5 | 11-bit index in 16 bits, colour map of 2048 entries |
| 6 | 16-bit index, colour map of 65,536 entries |
| 7 | 16-bit index split into two planes, low bytes first; uses the compressed colour map |

Important tags of the Extended Directory:

| Tag | Name | Content |
| --- | --- | --- |
| 0x401C | DEFF Version | A counter: 10 is version 2.0, 11 is 2.1, 12 is 2.2 to 2.5 |
| 0x401E | DEFF Subclass | 0 none, 1 image, 2 research, 3 analysis, 4 audio, 5 experimental |
| 0x401D | Image Subclass | 0 archive, 1 camera ready, 2 import or export (not used), 3 pictorial, 4 none |
| 0x9000 | Frame Strips | Pairs of offset and byte count, by frame, then field, then plane. Several frames may point to the same data |
| 0x9101 | Frame Interlace | 1: the even rows are stored first, then the odd rows |
| 0x9104 | Frame Timing | Two numbers for each frame: how long it took to record and how long to show it, in microseconds |
| 0x9002 | Spatial Calibration | 31 numbers for each region of the picture: place, kind of data and scale |
| 0x9100 | Compressed Color Map | See below |

The compressed colour map has a red, a green and a blue part of 16-bit values. Each part is a row of segments that begin with a signed number. Below 0: that many values follow. Above 0: a straight line of that many steps from the last value to the one value that follows. 0: repeat earlier segments; the number of segments and their byte offset from the start of the part follow, the offset as two 16-bit halves with the low half first.

## Open questions and notes

- No reader for the extended tags was found, so the layout rests on the specification alone.
- The press report of 1993 says that ATL and Hewlett-Packard joined their own designs to make DEFF, and that Acuson and Siemens Quantum stayed away.

## Sources

- [Data Exchange File Format, version 2.5](http://www.dclunie.com/documents/DEFF_2_5_1994.pdf)
- [Medical Image Format FAQ, part 2](http://www.dclunie.com/medical-image-faq/html/part2.html)
- [Ultrasound image format could boost connectivity](https://www.diagnosticimaging.com/view/ultrasound-image-format-could-boost-connectivity)
