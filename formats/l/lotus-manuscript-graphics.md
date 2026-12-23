---
id: lotus-manuscript-graphics
name: "Lotus Manuscript graphics"
also_known_as: []
kinds: ["vector"]
extensions: ["bit", "rle"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "~1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Lotus Manuscript graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lotusManuscriptGraphic"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# Lotus Manuscript graphics

Lotus Manuscript was a word processor for DOS. It apparently had native .BIT and .RLE raster graphics formats.

## How to recognise it

Names other tools give it: `Lotus Manuscript bitmap`, `Lotus Manuscript bitmap (Alt)`, `deark: lotus_mscr`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes the picture: marked experimental; plain and run-length two-tone pictures |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [The Graphics Link Plus v2.00a](http://cd.textfiles.com/microhaus/mhblackbox3/GRPHUTIL/TGLPLUS.ZIP) - DOS utility that can read and write BIT format
- [ART2WP v1.7](http://cd.textfiles.com/psl/pslmonthly25/words/dos/gr_tools/art2wp.com) - DOS utility that can write BIT and RLE formats
- [ART2WP v2.1](http://cd.textfiles.com/californiacollect/his029/art2wp21.zip) (RLE support seems broken in this version)
- [PixEdit/PixView](http://www.pixedit.com/) - Commercial software that [claims to read](http://www.pixedit.com/media/6527/scanned-document-and-image-file-formats.pdf) .BIT format
- [deark](https://entropymine.com/deark/)

## Documentation

### More links

- [Lotus Manuscript](https://en.wikipedia.org/wiki/Lotus_Manuscript)

## Samples

- [dexvert samples: lotusManuscriptGraphic](https://sembiance.com/fileFormatSamples/image/lotusManuscriptGraphic/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### File structure

This section is based on educated guesswork, from observing the behavior of ART2WP and TGL+. Written for the fileformats.archiveteam.org wiki.

Files have a 9-byte header. Byte order is little-endian.

 Offset  Size  Description
 ------  ----  -----------
 0       1     ASCII 'B' for BIT format, 'R' for RLE
 1       2     Dots per inch (don't know if x or y)
 3       2     Dots per inch
 5       2     Height in pixels
 7       2     Width in bytes. Multiply by 8 to get width in pixels.
 9       var.  Image data

RLE image data uses a simple pixel-oriented format. Each byte encodes a run of white or black pixels. The high bit is the color. The low 7 bits are the number of pixels, with an encoded value of 0 meaning 128.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lotus_Manuscript_graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lotus_Manuscript_graphics), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
