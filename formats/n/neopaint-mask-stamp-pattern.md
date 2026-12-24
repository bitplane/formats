---
id: neopaint-mask-stamp-pattern
name: "NeoPaint mask / stamp / pattern"
also_known_as: []
kinds: ["raster"]
extensions: ["npm", "stw", "pat"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["OSCS Software Development", "NeoSoft"]
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["neoPaintPattern"]
opened_by: "closed program only"
status: researched
needs: ["date", "documentation", "specification", "reverse engineering"]
---

# NeoPaint mask / stamp / pattern

Helper files of NeoPaint, a paint program for DOS and later Windows: masks, stamps for painting with a small picture, and fill patterns. OSCS Software Development made the program at first, and NeoSoft took over in 1993.

## How to recognise it

| Extension | What it is | How it begins |
|---|---|---|
| `.pat` | pattern | `NeoPaint Pattern File` and a line end |
| `.stw` | stamp | an ordinary TIFF file |
| `.npm` | mask | not recorded |

NeoPaint also has palettes (`.pal`), which begin with `NeoPaint Palette File`. Names other tools give the pattern: `NeoPaint Palette`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | masks and stamps, according to its format list |
| deark, ImageMagick, FFmpeg | stamps, according to abydos's table. These programs read TIFF |
| PNGCrushCS | stamps, as TIFF |
| dexvert | recognises patterns but does not open them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. [Wikipedia: NeoPaint](https://en.wikipedia.org/wiki/NeoPaint) is about the program.

## Samples

- [dexvert samples: neoPaintPattern](https://sembiance.com/fileFormatSamples/image/neoPaintPattern/)

## Original software

Copies of NeoPaint are listed in Wikipedia's references. According to dexvert, the way to see a pattern is to paint with it in NeoPaint for DOS and save the picture.

## Related formats

- [TIFF](../t/tiff.md): what a stamp file really is
- [NeoDraw](../n/neodraw.md), [NeoBook cartoon](../n/neobook-cartoon.md): other programs from NeoSoft

## Technical specification

- Stamps are TIFF files with 4 bits per pixel and a palette, according to PNGCrushCS.
- The layout of masks and patterns is not known.

## Open questions and notes

- No open program was found that reads the pattern files.
- Needlework programs have other `.pat` files, among them [Jane Greenoff's program](../j/jane-greenoff-cross-stitch.md), [Innova quilting machines](../i/innova-autopilot-pat.md) and [Saurer SHC](../s/saurer-shc-embroidery.md).

## Sources

- Date: no source
- [abydos: supported formats](http://snisurset.net/code/abydos/supported.html)
- [PNGCrushCS: `TiffFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Tiff/TiffFile.cs)
- [dexvert: `src/format/image/neoPaintPattern.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/neoPaintPattern.js)
- [TrID's definitions](https://mark0.net/soft-trid-deflist.html)
- <https://en.wikipedia.org/wiki/NeoPaint>
