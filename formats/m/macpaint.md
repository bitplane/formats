---
id: macpaint
name: "MacPaint"
also_known_as: []
kinds: ["raster"]
extensions: ["mac", "pntg", "pic"]
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Apple", "Claris"]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "MacPaint"
  pronom: ["x-fmt/161"]
  wikidata: []
  loc: []
  dexvert: ["macPaint"]
opened_by: "library"
status: researched
needs: []
---

# MacPaint

The black-and-white picture format of MacPaint, the paint program that Apple released with the first Macintosh in January 1984. It was written by Bill Atkinson. Pictures are always 576×720 pixels, which fills a page on Apple's ImageWriter printer.

## How to recognise it

There is no real signature. The first four bytes are a version number, 0 or 2. On a Macintosh the file type is `PNTG`, often with the creator `MPNT`.

Copies from other computers often have a 128-byte [MacBinary](https://fileformats.archiveteam.org/wiki/MacBinary) header in front. In those, `PNTG` is at offset 65.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| 0 | 24 January 1984 (program) | The patterns in the header are not used | [Technical Note PT 24](https://web.archive.org/web/20170323225713/http://idea2ic.com/File_Formats/macpaint.pdf), [Wikipedia](https://en.wikipedia.org/wiki/MacPaint) |
| 2 | not found | The header holds 38 patterns | [Technical Note PT 24](https://web.archive.org/web/20170323225713/http://idea2ic.com/File_Formats/macpaint.pdf) |

PRONOM lists one kind, [x-fmt/161](https://pronom.nationalarchives.gov.uk/x-fmt/161). MacPaint 2.0, the last version of the program, came out in January 1988.

## What opens it

| Program | What it does |
|---|---|
| [CiderPress II](https://github.com/fadden/CiderPress2) | decodes the picture |
| [deark](https://entropymine.com/deark/) | decodes the picture |
| ImageMagick | reads |
| [Netpbm](https://netpbm.sourceforge.net/doc/directory.html) `macptopbm` | reads; `-extraskip 128` skips a MacBinary header |
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| RECOIL | decodes the picture, with or without a MacBinary header |
| wuimg | decodes the picture |
| libmwaw | reads versions 1 and 2 of the program's files |
| Canvas 5, HiJaak Express, Key View Pro, PV, Tom's Viewer | older programs that dexvert uses |
| Farbfeld Utilities, Konvertor, SDSC imconv, Tom's Editor, XnView | named in format lists |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Technical Note PT 24: MacPaint Document Format](https://web.archive.org/web/20170323225713/http://idea2ic.com/File_Formats/macpaint.pdf) (archived copy): Apple's description, 1983, revised June 1989
- [Technical Note PT24](https://leopard-adc.pepas.com/technotes/pt/pt_24.html), dated 1 October 1988, in a copy of Apple's developer library: the header, the packing and the largest possible size, with Pascal examples that read and write a file
- [CiderPress II notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/MacPaint-notes.md)
- [MacPaint file format](http://preserve.mactech.com/articles/mactech/Vol.01/01.07/MacPaintfiles/index.html), Keith McGreggor, MacTutor volume 1, number 7: the header, the version number, and a C program that writes a file
- [Macintosh Paint](https://www.fileformat.info/format/macpaint/egff.htm) in the Encyclopedia of Graphics File Formats
- [Picture format notes](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt), for several formats
- [Technical Note TN1023: Understanding PackBits](http://web.archive.org/web/20080705155158/http://developer.apple.com/technotes/tn/tn1023.html) (archived copy), Apple, 1 February 1996: the packing used for each row
- [MACPAINT.TXT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FMACPAINT%2FMACPAINT.TXT): description, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <http://www.fileformat.info/format/macpaint/sample/index.htm> ([archived copy](https://web.archive.org/web/20080907215350/http://www.fileformat.info/format/macpaint/sample/index.htm))
- <http://cd.textfiles.com/vgaspectrum/mac/>
- <http://cd.textfiles.com/carousel344/PIC/>
- <http://cd.textfiles.com/clipart1996/GRAPHICS/OTHER/>
- [CHRISTIE.MAC](https://www.dan.info/sampledata/CHRISTIE.MAC)
- [dexvert samples: macPaint](https://sembiance.com/fileFormatSamples/image/macPaint/)
- [VENUS.MAC](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMACPAINT%2FVENUS.MAC), [MARBLES.MAC](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMACPAINT%2FMARBLES.MAC), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- [MacPaint and QuickDraw source code](https://computerhistory.org/blog/macpaint-and-quickdraw-source-code/) at the Computer History Museum
- [CloudPaint](http://www.cloudpaint.com/client/index.php): an online copy of MacPaint

## Related formats

- [FMAC2COM](../f/fmac2com.md): turns a MacPaint picture into a DOS program
- [MacBinary](https://fileformats.archiveteam.org/wiki/MacBinary): often wrapped around MacPaint files
- FullPaint wrote the same format, according to libmwaw

## Technical specification

Big-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | version: 0 for the default patterns, 2 (any other number, by MacTutor) for the patterns that follow |
| 4 | 304 | 38 patterns of 8 bytes |
| 308 | 204 | not used |
| 512 | | picture |

Add 128 to each offset if there is a MacBinary header. The picture is 720 rows of 72 bytes, each packed on its own with PackBits. The highest bit is the leftmost pixel, and 1 is black. A file can be at most 53,072 bytes long; unpacked, the picture takes 51,840.

The picture is in the file's data fork; the resource fork can be ignored. At 72 pixels to an inch it is 8 by 10 inches. If the version is 0, a reader uses its default patterns and skips the rest of the header. A program that writes the format can fill all 512 bytes with zeros. All 720 rows are always there, blank or not.

**PackBits.** Each group starts with a byte that is read as a number with a sign, here called n:

| n | What follows |
|---|---|
| 0 to 127 | n + 1 plain bytes |
| −1 to −127 | one byte, to be written −n + 1 times |
| −128 | nothing; the byte is skipped. Apple's own routine never writes it, but other programs do |

Apple's routine packs only runs of three or more equal bytes. Nothing marks the end, so a reader has to stop after 72 bytes of a row. A row that can't be packed grows by one byte.

## Open questions and notes

The two copies of Technical Note PT24 have different dates: one says 1983, revised June 1989, the other 1 October 1988.

## Sources

- Date: <https://www.wikidata.org/wiki/Q28206528>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/MacPaint), CC0
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) (decoder source; formats.xml entry)
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 428
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [dexvert: `src/format/image/macPaint.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/macPaint.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 261
- [Technical Note PT 24](https://web.archive.org/web/20170323225713/http://idea2ic.com/File_Formats/macpaint.pdf)
- [Technical Note PT24](https://leopard-adc.pepas.com/technotes/pt/pt_24.html), copy dated 1 October 1988
- [CiderPress II: MacPaint notes](https://github.com/fadden/CiderPress2/blob/3134148daf0436b1197085fa4fe7f255beb2e9de/FileConv/Gfx/MacPaint-notes.md)
- <https://en.wikipedia.org/wiki/MacPaint>
- [libmwaw: `MWAWDocument.hxx`](https://github.com/deepin-community/libmwaw/blob/9a9790d3d7b5280de5fd03b4f31f7bdb1be3b3b9/inc/libmwaw/MWAWDocument.hxx)
- [MacPaint file format](http://preserve.mactech.com/articles/mactech/Vol.01/01.07/MacPaintfiles/index.html)
- [Macintosh Paint](https://www.fileformat.info/format/macpaint/egff.htm)
- [Picture format notes](http://www.textfiles.com/programming/FORMATS/pix_fmt.txt)
- [Technical Note TN1023: Understanding PackBits](http://web.archive.org/web/20080705155158/http://developer.apple.com/technotes/tn/tn1023.html)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
