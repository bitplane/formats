---
id: lotus-manuscript-graphics
name: "Lotus Manuscript graphics"
also_known_as: []
kinds: ["vector"]
extensions: ["bit", "rle"]
mime_types: []
platforms: ["DOS"]
developers: ["Lotus Development"]
first_released: "~1986"
date_basis: "sourced"
registry_ids:
  just_solve: "Lotus Manuscript graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["lotusManuscriptGraphic"]
opened_by: "open tool"
status: researched
needs: []
---

# Lotus Manuscript graphics

Black-and-white pictures for Lotus Manuscript, a word processor for DOS first released in 1986. There is a plain kind (`.bit`) and a packed kind (`.rle`).

## How to recognise it

Begins with `B` (plain) or `R` (packed). TrID looks for `BH`, where the second byte is part of the resolution.

Names other tools give it: `Lotus Manuscript bitmap`.

## Versions and variants

No versions were found.

## What opens it

| Program | What it does |
|---|---|
| deark | decodes both kinds; marked experimental |
| [The Graphics Link Plus 2.00a](http://cd.textfiles.com/microhaus/mhblackbox3/GRPHUTIL/TGLPLUS.ZIP) (DOS) | reads and writes the plain kind |
| [ART2WP 1.7](http://cd.textfiles.com/psl/pslmonthly25/words/dos/gr_tools/art2wp.com) (DOS) | writes both kinds |
| [PixEdit](http://www.pixedit.com/) (Windows) | claims to read the plain kind |

This comes from the tools' own documentation, deark's source and the ArchiveTeam wiki. No files have been opened to test it.

## Documentation

No maker's document was found.

- [Wikipedia: Lotus Manuscript](https://en.wikipedia.org/wiki/Lotus_Manuscript)

## Samples

- [dexvert samples: lotusManuscriptGraphic](https://sembiance.com/fileFormatSamples/image/lotusManuscriptGraphic/)

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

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

RLE image data uses a simple pixel-oriented format. Each byte encodes a run of white or black pixels. The high bit is the color: 1 is black. The low 7 bits are the number of pixels, with an encoded value of 0 meaning 128. Runs go on from one row to the next. In BIT data each byte holds 8 pixels, the highest bit first, and 1 is black too.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Lotus_Manuscript_graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Lotus_Manuscript_graphics), CC0
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
