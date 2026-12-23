---
id: viff
name: "VIFF"
also_known_as: []
kinds: ["raster"]
extensions: ["xv", "viff"]
mime_types: []
platforms: []
developers: []
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "VIFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["viff"]
opened_by: "library"
status: draft
needs: ["versions", "specification"]
---

# VIFF

VIFF, or Khoros Visualization image, is a raster image file format associated with the Khoros data analysis and visualization software. It is a fairly complex format, supporting a variety of image types, color spaces, compression schemes, etc.

Apparently, there are at least two Khoros formats named VIFF. Khoros 1.x's VIFF format (which we'll call VIFF 1.0) was called xvimage by Khoros 2.x, and a new "VIFF" (2.0) format was introduced. Note that this "xvimage" format is not related to the [XV image viewer](http://www.trilon.com/xv/), and presumably is not related to the [XvImage X Window System format](https://en.wikipedia.org/wiki/XvImage).

## How to recognise it

VIFF 1.0 files start with bytes `ab 01`.

VIFF 2.0 files begin with `?? 13 57 9a ce`, or `?? 13 57 9a cf`, or possibly some other signature. Presumably, some other Khoros formats also begin this way. For VIFF, the ASCII strings "`ViffMagicCookie`" and "`ThisIsAViff`" appear somewhere in the file.

Names other tools give it: `Khoros Visualization Image File Format`, `Khoros Visualization image file :viff:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes |
| Bio-Formats | decodes the picture |
| abydosconvert | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| imconv (SDSC) | separate converter |
| XnView | named in its format list, depth unknown |
| tomsViewer (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format named "VIFF" or "XV")
- [abydos](http://snisurset.net/code/abydos/)
- Khoros
  - <http://ftp.funet.fi/index/graphics/packages/khoros/>
  - [Khoros 2.1](http://www.idi.ntnu.no/~bilde/download/khoros/)

## Documentation

### More links

- [VIFF File Format Summary](https://www.fileformat.info/format/viff/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)

## Samples

- <http://www.fileformat.info/format/viff/sample/index.htm>
- [input.viff](https://github.com/ImageMagick/ImageMagick6/tree/master/PerlMagick/t/input.viff) (PerlMagick test file)
- [khoros2.0.2+p2DR.tar.gz](http://ftp.funet.fi/index/graphics/packages/khoros/khoros2.0.2+p2DR.tar.gz) → datamanip/data/testdata/
- [dexvert samples: viff](https://sembiance.com/fileFormatSamples/image/viff/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### History

Khoros was originally developed at the University of New Mexico. The first public beta release was in 1990, and the first official release was in 1991. Somehow (in 1992?) it came to be owned by a company named Khoral. In 1996, it was split into two products: Khoros Pro and Advanced Khoros. In 2004, Khoros Pro was sold to Accusoft and renamed VisiQuest.

### Format

VIFF 1.0 files begin with a 1024-byte fixed header.

VIFF 2.0 format is based on [GNU dbm](https://fileformats.archiveteam.org/wiki/GDBM) format, with an additional byte at the beginning of the file to indicate the platform.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/VIFF>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VIFF), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [dexvert: `src/format/image/viff.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/viff.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 234
