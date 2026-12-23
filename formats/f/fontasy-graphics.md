---
id: fontasy-graphics
name: "FONTASY graphics"
also_known_as: []
kinds: ["raster"]
extensions: ["pic", "tem", "pv", "blk"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1986"
date_basis: "sourced"
registry_ids:
  just_solve: "FONTASY graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fontasyPicture", "fontasyPreview"]
opened_by: "nothing found"
status: draft
needs: ["versions", "reverse engineering"]
---

# FONTASY graphics

FONTASY is a desktop publishing application for DOS, developed by Prosoft. There are several (presumably raster) graphics formats associated with it:
- Picture (.PIC, .TEM, and others) - The main FONTASY document format; also used for templates.
- Block - Clip art image. Does not seem to have a default filename extension. Extensions .BLK (source: Examples: Iconvert rev. 1.52A, fblock82.zip) and .BSG (source: Example: Iconvert rev. 1.49) have been seen.
- Preview (.PV) - Clip art library.

See also [FONTASY font](https://fileformats.archiveteam.org/wiki/FONTASY_font).

## How to recognise it

A Picture file has ASCII "`FYFY`" at offset 2.

A Preview file starts with ASCII "`PVV`".

A Block file consists of the image dimensions, followed by the bitmap data. It can't really be distinguished from various other formats that follow this pattern.

Names other tools give it: `FONTASY Picture`, `FONTASY Preview`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| vibeExtract (AI-written decoder in dexvert) | partial: reads only the .pv preview collections, not the .pic and .tem pictures |
| iconvertDOS (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Fontasy v2.07](https://archive.org/details/prosoft_fontasy_207_for_dos) (1986)
- [Iconvert](https://fileformats.archiveteam.org/wiki/Iconvert)
- [vibe2png:fontasyPreview](https://github.com/Sembiance/dexvert/tree/master/bin/vibe2png/fontasyPreview) (.PV format)

## Documentation

- [vibe2png:fontasyPreview.txt](https://github.com/Sembiance/dexvert/blob/master/bin/vibe2png/fontasyPreview/fontasyPreview.txt) (.PV format)

## Samples

- Some example files are included with the software.
- [fblock82.zip](http://cd.textfiles.com/pier/pier01/004a/fblock82.zip) (Block format)
- [dexvert samples: fontasyPicture](https://sembiance.com/fileFormatSamples/image/fontasyPicture/)
- [dexvert samples: fontasyPreview](https://sembiance.com/fileFormatSamples/image/fontasyPreview/)

## Original software

- Fontasy 2.07; DOS; full program
- Where: Fontasy 2.07 (1986) for DOS on archive.org
- Best starting point available: a program that writes it

## Related formats

- the closed row "Fontasy BSG" is this program's clip-art block kind

## Technical specification

Not written yet.

## Open questions and notes

- the picture files (.pic, .tem) begin with 18 00 "FYFY"
- the only tool dexvert has for them is an old DOS converter
- PNGCrushCS's "Fontasy Grafik" is an unrelated Atari ST layout

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/FONTASY_graphics>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FONTASY_graphics), CC0
- [dexvert: `bin/vibeExtract/fontasyPreview/fontasyPreview.txt`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/fontasyPreview/fontasyPreview.txt)
- [dexvert: `src/format/image/fontasyPicture.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fontasyPicture.js)
- <https://archive.org/details/prosoft_fontasy_207_for_dos>
