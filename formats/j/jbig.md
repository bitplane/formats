---
id: jbig
name: "JBIG"
also_known_as: []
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
status: draft
needs: ["versions"]
---

# JBIG

JBIG, also called JBIG1, is a lossless image compression algorithm and data format. The compression algorithm is based on [arithmetic coding](https://fileformats.archiveteam.org/wiki/arithmetic_coding).

It is named after the organization which developed the format, Joint Bi-level Image experts Group.

JBIG is primarily used for bi-level images, but a JBIG codestream may contain multiple image "planes", which can be combined and interpreted as a grayscale image, or even a full color image.

JBIG works best when contained in some other file format. It can be stored in a file by itself, but that's risky, because the specification does not fully describe how to interpret the colors of the pixels. Reasonably-portable JBIG files are probably limited to bi-level and grayscale, and even then, don't be surprised if black and white get reversed.

## How to recognise it

Names other tools give it: `JBIG raster bitmap`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
| ImageMagick | reads and writes, with conditions |
| netpbm jbigtopnm | decodes the picture |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| XnView | needs a closed or Windows-only part |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [JBIG-KIT](http://www.cl.cam.ac.uk/~mgk25/jbigkit/): A free C library
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm) - Uses a fork of JBIG-KIT.
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)

## Documentation

- [ITU-T Rec. T.82](http://www.itu.int/rec/T-REC-T.82)
- [ITU-T Rec. T.85](http://www.itu.int/rec/T-REC-T.85) - Defines a subformat ("application profile") of JBIG.

### More links

- [Wikipedia article](https://en.wikipedia.org/wiki/JBIG)
- [JBIG Homepage](http://www.jpeg.org/jbig/index.html)
- [JBIG Compression](http://www.fileformat.info/mirror/egff/ch09_07.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- [dexvert samples: jbig](https://sembiance.com/fileFormatSamples/image/jbig/)

## Original software

None recorded yet.

## Related formats

- [JBIG2](../j/jbig2.md)
- [TIFF-FX](../t/tiff-fx.md)

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/JBIG>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/JBIG), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/jbig.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/jbig.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 220
