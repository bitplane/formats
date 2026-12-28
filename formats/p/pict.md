---
id: pict
name: "PICT"
also_known_as: []
kinds: ["raster", "vector"]
extensions: ["pict", "pct", "pic"]
mime_types: ["image/x-pict", "image/pict"]
platforms: ["Classic Mac OS"]
developers: ["Apple Inc."]
first_released: "1984"
date_basis: "sourced"
registry_ids:
  just_solve: "PICT"
  pronom: ["fmt/341", "x-fmt/80"]
  wikidata: ["Q2044200"]
  loc: []
  dexvert: ["pict"]
opened_by: "library"
status: researched
needs: []
---

# PICT

PICT, or QuickDraw/PICT, is a graphics format native to Macintosh computers. It is associated with the QuickDraw API.

Though it is a vector format, it is often used as if it were a raster format. Many files contain just a single bitmap image.

PICT format is complicated and quirky. Although plenty of documentation about it exists, there does not appear to be any single source that provides a reasonably clear and complete specification.

## How to recognise it

A version 1 PICT file has (hex) bytes `11 01` at offset 522 (or 10 if there is no header), and should end with `ff`.

A version 2 PICT file has bytes `00 11 02 ff 0c 00` at offset 522 (or 10 if there is no header), and should end with `00 ff`.

Names other tools give it: `QuickDraw/PICT`, `Macintosh Quickdraw/PICT`, `Claris clip art`, `Claris CAD drawing`, `Macintosh Pict image (MacBinary)`, `Mac PICT bitmap`, `image/x-pict`, `piped qdraw sequence (qdraw_pipe)`, `image:Apple.PictFormat`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| 1 | one-byte commands; eight colours; bitmaps up to 32 KB | [Wikipedia](https://en.wikipedia.org/wiki/PICT); PRONOM [x-fmt/80](https://pronom.nationalarchives.gov.uk/x-fmt/80) |
| 2 | came with the Macintosh II and Color QuickDraw; two-byte commands; colour up to 24 bits, and more header fields | Wikipedia; PRONOM [fmt/341](https://pronom.nationalarchives.gov.uk/fmt/341) |

## What opens it

| Program | What it does |
|---|---|
| ImageMagick | reads bitmaps and embedded JPEG; skips drawing commands; writes |
| deark | reads bitmaps, takes out embedded pictures; doesn't draw the vector commands |
| netpbm picttoppm | decodes the picture |
| ffmpeg | decodes the picture |
| iio2png | decodes the picture |
| GARbro | separate converter |
| powerpaint | separate converter |
| XnView | named in its format list, depth unknown |
| qtPicViewer (run by dexvert, win7) | another old program |
| photoDraw (run by dexvert, win7) | another old program |
| canvas (run by dexvert, win7) | another old program |
| hiJaakExpress (run by dexvert, win7) | another old program |
| picturePublisher (run by dexvert, win7) | another old program |
| imageAlchemy (run by dexvert, dos) | another old program |
| keyViewPro (run by dexvert, win7) | another old program |
| graphicWorkshopProfessional (run by dexvert, win7) | another old program |
| corelDRAW (run by dexvert, win7) | another old program |
| LibreOffice | reads, keeping lines and shapes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

#### Vector-based software

(software that can process PICT vectors as vectors)
- [Scribus](../s/scribus.md)

#### Other software

- [image2pict1](https://github.com/steventroughtonsmith/image2pict1) (for PICT v1)
- [IrfanView](http://www.irfanview.com/)

## Documentation

- [Inside Macintosh: Imaging With QuickDraw](https://developer.apple.com/legacy/library/documentation/mac/pdf/ImagingWithQuickDraw.pdf)
- [PICT File Format Notes](https://web.archive.org/web/20151028214855/http://show.docjava.com/posterous/file/2012/07/9614410-DOC01.PDF) (archived copy)
- [Macintosh Technical Note QD14 (a.k.a. TN21)](http://web.archive.org/web/20010703041301/http://developer.apple.com/technotes/qd/qd_14.html): QuickDraw's Internal Picture Definition - PICT version 1 (from archive.org)
- [PICT.ZIP](ftp://ftp.oreilly.com/pub/examples/9781565920583/CDROM/GFF/VENDSPEC/MACPIC/PICT.ZIP) - Probably a lot of information here, but in inconvenient formats
- [Macintosh Technical Note QD06 (a.k.a TN181)](http://web.archive.org/web/20010422094136/http://developer.apple.com/technotes/qd/qd_06.html): Every Picture [Comment] Tells Its Story, Don't It? - PICT Application Comments (from archive.org)
- [HELIOS ICC profile tagging specifications](https://web.archive.org/web/20110428043100/http://research.stowers-institute.org/efg/ScientificSoftware/Utility/TiffTags/ICC-tag.pdf) (archived copy) - Tells how to embed an ICC profile in a PICT file

### More links

- [Macintosh PICT File Format Summary](https://www.fileformat.info/format/macpict/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [ExifTool: PICT Tags](https://exiftool.org/TagNames/PICT.html)
- [Wikipedia article](https://en.wikipedia.org/wiki/PICT)
- [PICT.ZIP](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FMACPIC%2FPICT.ZIP): Apple's technical notes about PICT, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://web.archive.org/web/20121202170838/http://www.fileformat.info/format/macpict/sample/index.htm> (archived copy)
- <http://cd.textfiles.com/cdreview/cdreview66/PCT01_01/PC0101P/>
- <http://cd.textfiles.com/fantaziasampler/CLIPART/PCT/> - Version 1
- <http://www.ngdc.noaa.gov/mgg/geology/lazarus/ch7/pict_plots/> - Vector-only PICTs
- [Photo Pics PICT format for Macintosh](https://archive.org/details/parsons-photo-pics-on-cd-rom-macintosh)
- [dexvert samples: pict](https://sembiance.com/fileFormatSamples/image/pict/)
- [VENUS.PCT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMACPIC%2FVENUS.PCT), [MARBLES.PCT](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FMACPIC%2FMARBLES.PCT), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- Many bitmap images are compressed using [PackBits](https://fileformats.archiveteam.org/wiki/PackBits).
- Opcodes 0x8200 and 0x8201 use a format based on [QuickTime](https://fileformats.archiveteam.org/wiki/QuickTime) or [QTIF](../q/qtif.md). This, in turn, is often used as a wrapper for an image in [JPEG](../j/jpeg.md) format.
- [Macintosh resource file](https://fileformats.archiveteam.org/wiki/Macintosh_resource_file) - Often contains "PICT" resources in this format
- PICT is used for graphics stored within [Keynote](https://fileformats.archiveteam.org/wiki/Keynote) documents.
- [Encapsulated PostScript](../e/encapsulated-postscript.md)

## Technical specification

High byte first. After the optional 512-byte header come the size in bytes, the frame rectangle and the version, and then a list of drawing commands with their data, ending with an end command. In version 2 commands start on even bytes. Bitmaps are one of the commands; many are packed with PackBits.

#### Bitmaps

From ImageMagick's [`pict.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pict.c). The commands are 90 and 91 (hex; meant for plain rows), 98 and 99 (packed), 9A and 9B (true colour). The odd ones also have a region. After the command come:

1. The number of bytes in a row (2 bytes). If its highest bit is set, there is a palette and more than 1 bit per pixel; the bit doesn't belong to the number. 9A and 9B have three 2-byte numbers here that are skipped.
2. The frame of the bitmap: top, left, bottom and right, 2 bytes each. The size is bottom - top and right - left.
3. For pictures with a palette and for 9A and 9B: a record of 36 bytes: version (2 bytes), kind of packing (2), packed size (4), resolution across and down (4 each), pixel type (2), bits per pixel (2), number of components (2), bits per component (2), and 12 more.
4. For pictures with a palette: 4 bytes to skip, 2 bytes of flags and the number of colours - 1 (2 bytes). Each colour has its number and red, green and blue, 2 bytes each. If the highest bit of the flags is set, the numbers are ignored and the colours simply count up.
5. The source and target rectangles (8 bytes each) and the way of drawing (2 bytes). For odd commands the region follows; its first 2 bytes are its length, and count themselves.
6. The rows, from the top. Each starts with its packed length: 1 byte, or 2 bytes if a row has more than 250 bytes unpacked. If a row has less than 8 bytes, the rows are plain and have no length. [deark](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/pict.c) also takes them as plain if the kind of packing is 1.

In the packed rows a byte from 0 to 127 is followed by that number + 1 plain values, and a byte *n* above 128 by one value that is repeated 257 - *n* times. A value is a byte, but 2 bytes in pictures with 16 bits per pixel (kind of packing 3). Those are 5 bits each of red, green and blue, below an unused highest bit. With 32 bits per pixel each row holds all its reds, then all greens, then all blues; if there are four components, a row of transparency comes first. In bitmaps without a palette, 1 is black.

What the ArchiveTeam wiki says:

### Format details

When PICT is used as a standalone file format, the file usually starts with an unused 512-byte header, usually with all bytes set to 0. When PICT is embedded as a resource inside some other format, this header is usually not present.

### Application data

Custom application data can be stored in PICT files by using the "LongComment" opcode. Each comment has an integer that identifies its "kind".

- [A file with a list of comment kinds](http://www.opennt.net/projects/opennt/repository/revisions/26/entry/trunk/com/ole32/olecnv32/qdcoment.i)

Notable comment kinds:
- 100 is an Application Comment (see below).
- 220 is used for [ICC profile](https://fileformats.archiveteam.org/wiki/ICC_profile) data.
- 498 appears to be related to [Photoshop](https://fileformats.archiveteam.org/wiki/Photoshop), though it might also be used for other things.

The "kind" does little to identify the application, or prevent collisions. A better way is to use kind 100, which has a standard way to include a 4-byte application signature.

### Converting

#### Converting from PICT

An image can be converted from a PICT using [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick):
   convert image.pict image.png
This example shows a [PNG](../p/png.md) image as the destination image, but ImageMagick supports many other output formats.

#### Converting to PICT

An image can be converted to a PICT using ImageMagick:
   convert image.png image.pict
This example shows a PNG image as the source image, but ImageMagick supports many other input formats.

##### Using converted images on a classic Mac system

Once converted, the image can then be added to a HFS disk image using [hfsutils](https://linux.die.net/man/1/hfsutils):
   hmount disk.img                      # mount the HFS disk
   hcopy ./image.pict :image.pic        # copy the PICT image to the disk
   hattrib -t PICT -c 8BIM :image.pic   # set the type and creator codes to ensure that the image is recognised by Mac OS
   humount                              # unmount the disk

## Open questions and notes

- handles bitmaps, direct bits and embedded JPEG
- drawing commands are skipped

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/PICT>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/PICT), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 1166
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/pict.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/pict.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 263
- [im: `coders/pict.c`](https://github.com/ImageMagick/ImageMagick/blob/66f4398441a0cdc08324962a98b0c472f7df0cee/coders/pict.c)
- <https://www.fileformat.info/format/macpict/egff.htm>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
