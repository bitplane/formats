---
id: jbig
name: "JBIG"
also_known_as: ["JBIG1", "T.82", "ISO/IEC 11544"]
kinds: ["raster"]
extensions: ["jbg", "jbig", "bie"]
mime_types: []
platforms: []
developers: ["Joint Bi-level Image Experts Group, IBM"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "JBIG"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["jbig"]
opened_by: "library"
status: researched
needs: []
---

# JBIG

JBIG, also called JBIG1, is a lossless image compression algorithm and data format. The compression algorithm is based on [arithmetic coding](https://fileformats.archiveteam.org/wiki/arithmetic_coding).

It is named after the organization which developed the format, Joint Bi-level Image experts Group.

JBIG is primarily used for bi-level images, but a JBIG codestream may contain multiple image "planes", which can be combined and interpreted as a grayscale image, or even a full color image.

JBIG works best when contained in some other file format. It can be stored in a file by itself, but that's risky, because the specification does not fully describe how to interpret the colors of the pixels. Reasonably-portable JBIG files are probably limited to bi-level and grayscale, and even then, don't be surprised if black and white get reversed.

## How to recognise it

Names other tools give it: `JBIG raster bitmap`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| T.82 (ISO/IEC 11544) | March 1993 | The standard | [ITU](https://www.itu.int/rec/T-REC-T.82/en) |
| T.85 | August 1995 | A profile for fax machines: a restricted set of options | [ITU](https://www.itu.int/rec/T-REC-T.85/en) |
| T.85 amendments | October 1996, October 1997 | Changes to the fax profile, plus a correction in February 1997 | [ITU](https://www.itu.int/rec/T-REC-T.85/en) |
| T.82 corrections | March 1995, March 2001 | Technical corrections | [ITU](https://www.itu.int/rec/T-REC-T.82/en) |

[JBIG2](../j/jbig2.md) is a separate, later standard.

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| wuimg | decodes the picture |
| XnView | needs a closed or Windows-only part |
| [JBIG-KIT](https://www.cl.cam.ac.uk/~mgk25/jbigkit/) (C, Markus Kuhn) | reads and writes: `jbig.c` handles nearly all of the standard but holds the whole picture in memory; `jbig85.c` does only the T.85 fax profile, a few lines at a time. Comes with command-line converters. Latest release 2.2, 2026-10-09 |
| netpbm jbigtopnm | decodes the picture, with a fork of JBIG-KIT |
| ImageMagick | reads and writes when built with JBIG-KIT |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ITU-T Rec. T.82](http://www.itu.int/rec/T-REC-T.82)
- [ITU-T Rec. T.85](http://www.itu.int/rec/T-REC-T.85) - Defines a subformat ("application profile") of JBIG.
- [JBIG-KIT revision history](https://www.cl.cam.ac.uk/~mgk25/jbigkit/CHANGES)

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/JBIG)
- [JBIG Homepage](http://www.jpeg.org/jbig/index.html)
- [JBIG Compression](http://www.fileformat.info/mirror/egff/ch09_07.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [dexvert samples: jbig](https://sembiance.com/fileFormatSamples/image/jbig/)

## Original software

None recorded yet.

## Related formats

- [JBIG2](../j/jbig2.md): the successor
- [TIFF-FX](../t/tiff-fx.md): can hold JBIG data
- [CCITT Group 4](../c/ccitt-group-4.md): the older fax compression it was measured against

## Technical specification

- Pictures are coded with an adaptive arithmetic coder. It predicts each pixel from a small pattern ("template") of nearby pixels, and part of the template can move to suit the picture.
- A file may be sequential, holding one layer from top to bottom, or progressive, holding a low-resolution layer first and then the data to sharpen it step by step.
- Pictures can be split into stripes, and can have several bit planes. Grey pictures are usually Gray-coded first.
- The standard does not say how to read several planes as colours, so grey and colour files depend on the program that wrote them.

Sources: [Encyclopedia of Graphics File Formats](https://www.fileformat.info/mirror/egff/ch09_07.htm), [JBIG-KIT](https://www.cl.cam.ac.uk/~mgk25/jbigkit/), ArchiveTeam wiki.

## Open questions and notes

- The standard itself was not opened in this pass.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JBIG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JBIG), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/jbig.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jbig.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 220
- [JBIG-KIT home page](https://www.cl.cam.ac.uk/~mgk25/jbigkit/)
- ITU-T [T.82](https://www.itu.int/rec/T-REC-T.82/en) and [T.85](https://www.itu.int/rec/T-REC-T.85/en) edition lists
