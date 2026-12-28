---
id: visitech-xys
name: "VisiTech XYS"
also_known_as: ["XYS"]
kinds: ["scientific or geospatial", "raster"]
extensions: ["xys"]
mime_types: []
platforms: []
developers: ["VisiTech International"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples", "documentation", "original software"]
---

# VisiTech XYS

Picture stacks of VisiTech International's confocal microscopes. A recording is a small web page that describes it, and one `.xys` file of pixels for every colour channel.

## How to recognise it

A file `NAME Report.html` lies next to `NAME 1.xys`, `NAME 2.xys` and so on. The pixel files contain the text `[USE SAME FILE]`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Bio-Formats | reads the report and the pixel files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats, `VisitechReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/VisitechReader.java): the names, the lines of the report and the search for the pixels
- [Bio-Formats, VisiTech XYS](https://bio-formats.readthedocs.io/en/latest/formats/visitech-xys.html): endings and maker; the authors have several recordings but no official description

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "VisiTech". The web archive's index has no saved program from visitech.co.uk.

## Related formats

None known.

## Technical specification

**Report**: HTML. The reader takes the text without the tags and looks for these names:

| Text in the report | Meaning |
|---|---|
| `Number of steps` | pictures in depth |
| `Image bit depth` | bits per pixel |
| `Image dimensions` | width and height, written `(x, y)` |
| `Channel Selection` | one line per channel, and so one pixel file each |
| `Time Series` | number of times |
| `Microscope XY` | number of places on the slide |

**Pixel file**: a header whose fields aren't known, then the pictures of one channel, low byte first, not packed. Each place on the slide has its own set of files, so the numbers in the names go on: first all channels of place 1, then those of place 2.

Bio-Formats finds the first pixel in a roundabout way:

1. It looks for the text `[USE SAME FILE]`. What is left of the file after it, less the size of all pictures, divided by the number of pictures, is a first guess for the gap in front of a picture.
2. The first pixel is that far behind the text, less 15 bytes (the length of the text). If the byte found there is hexadecimal `3F`, the first pixel is one byte later. In the source this is the last byte of a mark of 16 bytes in front of the pixels, `00 00 00 00 00 00 F0 3F` twice: the number 1.0 two times, as 8-byte fractions.
3. The gap between two pictures is what the file has left after the first pixel, less the size of all pictures, divided by the number of pictures less one.

## Open questions and notes

- The exact place of the pixels is a calculation from the file size, not a field that has been found. A reader made from this page needs real files to check it.

## Sources

- Date: no source
- [Bio-Formats, `VisitechReader.java`](https://github.com/ome/bioformats/blob/06a96f3988b0c99b3846853006e34b5617c2b92b/components/formats-gpl/src/loci/formats/in/VisitechReader.java)
- [Bio-Formats, VisiTech XYS](https://bio-formats.readthedocs.io/en/latest/formats/visitech-xys.html)
