---
id: fontasy-graphics
name: "FONTASY graphics"
also_known_as: ["Fontasy BSG"]
kinds: ["raster"]
extensions: ["pic", "tem", "pv", "blk", "bsg"]
mime_types: []
platforms: ["DOS"]
developers: ["Prosoft"]
first_released: "<=1986"
date_basis: "sourced"
registry_ids:
  just_solve: "FONTASY graphics"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fontasyPicture", "fontasyPreview"]
opened_by: "closed program only"
status: researched
needs: ["specification", "reverse engineering"]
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

There are three kinds; see the top of the page.

## What opens it

| Program | What it does |
|---|---|
| Iconvert (DOS) | the only tool dexvert has for the `.pic` and `.tem` pictures |
| XnView | lists `.bsg` as "Fontasy Grafik", depth unknown |
| vibeExtract (AI-written decoder in dexvert) | decodes the `.pv` preview collections only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Layout notes for `.pv` files](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibeExtract/fontasyPreview/fontasyPreview.txt) in dexvert, AI-written

## Samples

- Some example files are included with the software.
- [fblock82.zip](http://cd.textfiles.com/pier/pier01/004a/fblock82.zip) (Block format)
- [dexvert samples: fontasyPicture](https://sembiance.com/fileFormatSamples/image/fontasyPicture/)
- [dexvert samples: fontasyPreview](https://sembiance.com/fileFormatSamples/image/fontasyPreview/)

## Original software

- [Fontasy 2.07](https://archive.org/details/prosoft_fontasy_207_for_dos) (1986), DOS, archive.org; writes the format

## Related formats

None recorded yet.

## Technical specification

Block: width and height, then the plain bitmap (ArchiveTeam wiki).

Preview, only from dexvert's AI-written notes: little-endian. `PVV`, the number of pictures, and where each one starts; the header has 404 bytes. Pictures are black and white, and packed: `55`, a count and a value repeat the value.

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
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 161
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/FontasyGrafik`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/FontasyGrafik)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FONTASY_graphics)
