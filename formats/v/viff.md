---
id: viff
name: "VIFF"
also_known_as: ["Khoros Visualization/Image File Format", "xvimage"]
kinds: ["raster"]
extensions: ["xv", "viff"]
mime_types: []
platforms: ["Unix"]
developers: ["University of New Mexico", "Khoral"]
first_released: "1990"
date_basis: "sourced: the first copyright year in the maker's header file"
registry_ids:
  just_solve: "VIFF"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["viff"]
opened_by: "library"
status: researched
needs: []
---

# VIFF

Pictures and other data from Khoros, a visual programming system for image processing and plotting on Unix. There are two different formats with this name: the one of Khoros 1, which Khoros 2 calls "xvimage", and a new one that came with Khoros 2.

## How to recognise it

VIFF 1.0 files start with bytes `ab 01`.

VIFF 2.0 files begin with `?? 13 57 9a ce`, or `?? 13 57 9a cf`, or possibly some other signature. Presumably, some other Khoros formats also begin this way. For VIFF, the ASCII strings "`ViffMagicCookie`" and "`ThisIsAViff`" appear somewhere in the file.

Names other tools give it: `Khoros Visualization Image File Format`, `Khoros Visualization image file :viff:`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| VIFF 1.0 | 1990 | Header of 1,024 bytes; starts with `AB 01` | [Encyclopedia of Graphics File Formats](https://www.fileformat.info/format/viff/egff.htm) |
| VIFF 2.0 | not found | Built on the GNU dbm database format, with one byte in front | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VIFF) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads and writes version 1; only without packing |
| Bio-Formats | reads version 1; does not write |
| XnView | in its list of formats; how much it reads was not found |
| abydos | reads |
| Image Alchemy, imconv | old converters that dexvert runs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

### More links

- [VIFF File Format Summary](https://www.fileformat.info/format/viff/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [VIFF.H](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FVIFF%2FVIFF.H): the header file of Khoros, 1990 to 1992, on the companion CD of the Encyclopedia of Graphics File Formats, 1996
- [CHAPTER1.PS](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FVIFF%2FCHAPTER1.PS): chapter 1 of the makers' manual, as PostScript, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- [input.viff](https://github.com/ImageMagick/ImageMagick6/tree/11fe912383454586f4946ab500a0bb1d5126e5e1/PerlMagick/t/input.viff) (PerlMagick test file)
- [khoros2.0.2+p2DR.tar.gz](http://ftp.funet.fi/index/graphics/packages/khoros/khoros2.0.2+p2DR.tar.gz) → datamanip/data/testdata/
- [dexvert samples: viff](https://sembiance.com/fileFormatSamples/image/viff/)
- [KITTEN.XV](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FVIFF%2FKITTEN.XV), [HEAD.XV](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FVIFF%2FHEAD.XV), [BALL.XV](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FVIFF%2FBALL.XV), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Version 1, from the Encyclopedia of Graphics File Formats.

- The header holds the file type (byte 1), the byte order (byte 4), a comment of 512 bytes at offset 8, and then numbers of 4 bytes:

| Offset | Field |
| ---: | --- |
| 520, 524 | width, height |
| 528 | width of a part of the picture |
| 532, 536 | position |
| 540, 544 | size of a pixel (floating-point) |
| 548, 552 | how places of pixels are given: 1 for a normal picture; number of dimensions |
| 556, 560 | number of pictures, number of bands |
| 564 | kind of number: 0 bits, 1 one byte, 2 two bytes, 4 four bytes, 5 floating-point with 4 bytes, 9 with 8 bytes |
| 568 | packing, 0 for none |
| 572 | use of the colour map: 0 none, 1 one for each band, 3 shared |
| 576 | kind of number in the map: 0 none, 1, 2 and 4 bytes, 5 floating-point, 7 with 8 bytes |
| 580, 584, 588 | map: values per entry, number of entries, number of maps |
| 592, 596 | map in use, maps per cycle |
| 600 | colour model |

- ImageMagick takes the low byte first if byte 4 is 4 or 8, and the high byte first otherwise.
- The bands are stored one after the other, each a whole picture. The map is stored the same way: all red values, then green, then blue. With bits, the lowest bit is the left pixel, a row is filled up to a whole byte, and ImageMagick shows 1 as black.
- The kind of number can be single bits, 8, 16 or 32 bits, or floating-point, also as complex numbers.
- The format names five ways of packing. Khoros 1.0 itself supported only one of them, ALZ, and unpacked data.
- The book puts the colour map after the picture. ImageMagick reads the map first.

## Open questions and notes

None recorded yet.

## Sources

- Date: [VIFF.H](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FVIFF%2FVIFF.H) and [README.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FVIFF%2FREADME.TXT), copyright 1990 to 1992
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/VIFF), CC0
- [Bio-Formats format table](https://bio-formats.readthedocs.io/en/stable/supported-formats.html)
- [dexvert: `src/format/image/viff.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/viff.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 234
- [Encyclopedia of Graphics File Formats: VIFF](https://www.fileformat.info/format/viff/egff.htm)
- [ImageMagick: `coders/viff.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/viff.c)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
