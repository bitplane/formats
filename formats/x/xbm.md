---
id: xbm
name: "XBM"
also_known_as: []
kinds: ["raster"]
extensions: ["xbm", "bm"]
mime_types: ["image/x-xbitmap"]
platforms: ["Unix", "X Window System"]
developers: ["X Consortium"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "XBM"
  pronom: ["x-fmt/207", "x-fmt/299"]
  wikidata: []
  loc: []
  dexvert: ["xbm"]
opened_by: "library"
status: researched
needs: []
---

# XBM

XBM (X BitMap) is a file format for bi-level raster images, originally associated with the X Window System. It was, and to some extent still is, widely supported by graphics software.

An XBM file is plain text, and doubles as a fragment of [C](https://fileformats.archiveteam.org/wiki/C) programming code. The format is very inefficient in size, but it can be useful as a simple way to embed an image into a C program.

## How to recognise it

A text file with lines like `#define name_width 16` and `#define name_height 16`, then `static char name_bits[]`.

Names other tools give it: `X11 Bitmap`, `X-Windows Bitmap Image`.

## Versions and variants

| Version | Numbers in the file | PRONOM |
|---|---|---|
| X10 | 16 bits each | [x-fmt/299](https://pronom.nationalarchives.gov.uk/x-fmt/299) |
| X11 | 8 bits each | [x-fmt/207](https://pronom.nationalarchives.gov.uk/x-fmt/207) |

Web browsers once showed XBM pictures too. Internet Explorer 6 and Firefox 3.6 dropped it.

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads and writes |
| ImageMagick | reads and writes |
| image-extras | reads |
| netpbm xbmtopbm | decodes the picture |
| ffmpeg | decodes the picture |
| wuimg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| GIMP | separate converter |
| imconv (SDSC) | separate converter |
| tkimgConvert | separate converter |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [X Window System](https://fileformats.archiveteam.org/wiki/X_Window_System): [XReadBitmapFile](http://cgit.freedesktop.org/xorg/lib/libX11/tree/src/RdBitF.c) & [XWriteBitmapFile](http://cgit.freedesktop.org/xorg/lib/libX11/tree/src/WrBitF.c) in [libX11](http://cgit.freedesktop.org/xorg/lib/libX11)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)
- [abydos](http://snisurset.net/code/abydos/)

## Documentation

- [Manipulating Bitmaps](http://www.x.org/releases/X11R7.7/doc/libX11/libX11/libX11.html#Manipulating_Bitmaps) section of [Xlib - C Language X Interface: X Consortium Standard](http://www.x.org/releases/X11R7.7/doc/libX11/libX11/libX11.html)
- [XRDBITF.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FXBM%2FXRDBITF.C) and [XWRBITF.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FXBM%2FXWRBITF.C): a reader and a writer in C, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

### More links

- [XBM File Format Summary](https://www.fileformat.info/format/xbm/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [Wikipedia article](https://en.wikipedia.org/wiki/X_BitMap)
- [Image describing XBM format](https://github.com/corkami/pics/blob/906c60577732694b92fc0b5bb0e15b48e7942812/binary/XBM.png)

## Samples

- <https://web.archive.org/web/20130114214000/http://www.fileformat.info/format/xbm/sample/index.htm> (archived copy)
- <http://ftp.x.org/pub/individual/data/xbitmaps-1.1.1.tar.gz>
- <http://cd.textfiles.com/blackcrawling/ICONS/>
- [dexvert samples: xbm](https://sembiance.com/fileFormatSamples/image/xbm/)
- [XLOGO64.XBM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FXBM%2FXLOGO64.XBM) on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [Xcursor](../x/xcursor.md): the later cursor format for the same system

## Technical specification

The file is C source code. Two lines give the width and the height, and two more may give the active point of a cursor. The pixels are a list of numbers. Each line of the picture starts with a new number. The first pixel is the lowest bit, and a set bit is black.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://www.wikidata.org/wiki/Q1817318>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XBM), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/xbm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xbm.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 487
- <https://xorg.freedesktop.org/releases/X11R7.7/doc/libX11/libX11/libX11.html>
- <https://en.wikipedia.org/wiki/X_BitMap>
- <https://www.fileformat.info/format/xbm/egff.htm>
