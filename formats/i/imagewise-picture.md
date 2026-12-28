---
id: imagewise-picture
name: "ImageWise Picture"
also_known_as: []
kinds: ["raster"]
extensions: ["iw"]
mime_types: []
platforms: ["DOS"]
developers: ["Steve Ciarcia"]
first_released: "<=1987"
date_basis: "sourced limit: the magazine that describes the files"
registry_ids:
  just_solve: "ImageWise Picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["specification", "samples", "original software", "reverse engineering", "date"]
---

# ImageWise Picture

Pictures from the ImageWise digitizer, a kit that turned the picture of a video camera into greys and sent it over a serial cable. Steve Ciarcia described it in his column "Circuit Cellar" in the magazine BYTE from May to August 1987. A program on the PC stored the data on disk, and somebody wrote a DOS utility to convert it to [GIF](../g/gif.md).

## How to recognise it

Extension `.iw`. No signature was found. The size helps: a file that the program Grab stored without packing has 62,720 bytes, says [BYTE of July 1987](https://archive.org/details/byte-magazine-1987-07).

## Versions and variants

The data can be packed with a run-length code or not packed. The programs for the PC took both.

## What opens it

No open reader was found.

| Program | What it does |
|---|---|
| [IW2GIF 1.0](http://cd.textfiles.com/swextrav1993/disk1/grprogs/iw2gif.zip), DOS | old converter to GIF |

## Documentation

- [BYTE, July 1987](https://archive.org/details/byte-magazine-1987-07), pages 113 and following: "Using the ImageWise Video Digitizer, Part 1", with the picture format in words
- [BYTE, June 1987](https://archive.org/details/byte-magazine-1987-06): the digitizer, with a flowchart of the data that it sends
- [BYTE, May 1987](https://archive.org/details/byte-magazine-1987-05): the board that shows the pictures
- [BYTE, August 1987](https://archive.org/details/byte-magazine-1987-08): Part 2, on colouring
- [Micromint catalogue, 1988](https://archive.org/details/micromint-1988-catalog): the kit as it was sold, with 244 lines of 256 pixels in 64 greys, sent over RS-232 at 300 to 57,600 bits per second, with compression

## Samples

None recorded yet.

## Original software

- The programs Grab and Show, which got pictures from the digitizer and sent them to the display; Turbo Pascal, for the IBM PC. BYTE describes them in July 1987. No copy was found

## Related formats

None recorded yet.

## Technical specification

From BYTE. The values of the marker bytes are not given in the parts that were read.

- A picture has 244 rows of 256 pixels.
- A pixel is one byte from 0 (black) to 63 (white).
- One marker byte stands before the picture, one before each row, and one at the end. An unpacked picture has 62,710 bytes, of which 62,464 are pixels. Grab adds 10 bytes at the end of the file to fill it up.
- In the packed form, a grey that comes more than twice in a row is replaced by a count.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 827](https://github.com/Hawkynt/PNGCrushCS/issues/827)

## Sources

- Date: [BYTE, May 1987](https://archive.org/details/byte-magazine-1987-05)
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ImageWise_Picture), CC0
- BYTE, May to August 1987: see Documentation
