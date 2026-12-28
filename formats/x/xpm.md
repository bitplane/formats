---
id: xpm
name: "XPM"
also_known_as: []
kinds: ["raster"]
extensions: ["xpm", "pm", "c", "h"]
mime_types: ["image/x-xpixmap"]
platforms: []
developers: ["Groupe Bull"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: "XPM"
  pronom: ["x-fmt/208"]
  wikidata: ["Q1887604"]
  loc: []
  dexvert: ["xpm"]
opened_by: "library"
status: researched
needs: []
---

# XPM

A colour picture format for the X Window System, mostly used for icons. The files are plain text, and most of them are also pieces of C source code that a program can include. Daniel Dardailler and Colas Nahaboo made it in 1989, as a colour version of [XBM](../x/xbm.md).

Some files have the extension `.h` or `.c` instead of `.xpm`, because they are C code.

## How to recognise it

| Version | Start of the file |
|---|---|
| 1 | `#define name_format 1` |
| 2 | `! XPM2` |
| 3 | `/* XPM */`, then a line with `static char *` |

In some files other comments come first, or the `/* XPM */` line is missing. The names of the variable and the file do not matter.

Names other tools give it: `X PixMap bitmap`, `X-Windows Pixmap Image`, `X pixmap image`, `image/x-xpixmap`.

## Versions and variants

| Version | Date | What changed |
|---|---|---|
| 1 | 1989 | C source code, close to XBM |
| 2 | 1990 | plain text without C; starts with `! XPM2` |
| 3 | 1991 | C source code again; starts with `/* XPM */` |

ImageMagick also has the name `PICON` ("personal icon"). It writes an ordinary XPM 3 file, but first makes the picture small enough to fit in 48×48 pixels ([`xpm.c`](https://github.com/ImageMagick/ImageMagick/blob/6d39f39749511086df74c76f3190b106399f8ea1/coders/xpm.c)).

PRONOM has one entry, [x-fmt/208](https://pronom.nationalarchives.gov.uk/x-fmt/208).

## What opens it

| Program | What it does |
|---|---|
| Pillow | reads |
| ImageMagick | reads and writes |
| image-extras | reads |
| netpbm xpmtoppm | decodes the picture |
| ffmpeg | decodes the picture |
| ImageMagick (via dexvert) | separate converter |
| GIMP | separate converter |
| imconv (SDSC) | separate converter |
| tkimgConvert | separate converter |
| XnView | named in its format list, depth unknown |
| canvas (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Farbfeld Utilities](https://fileformats.archiveteam.org/wiki/Farbfeld_Utilities) (format 1, 2 (except Lisp mode), and 3)
- libXpm:
  - <https://gitlab.freedesktop.org/xorg/lib/libxpm>
  - <http://www.x.org/releases/individual/lib/> → libXpm-3.5.14.tar.gz
- [abydos](http://snisurset.net/code/abydos/)
- [IrfanView](http://www.irfanview.com/)
- [LibreOffice Draw](https://www.libreoffice.org/)

## Documentation

- [XPM Manual: The X PixMap Format, Version 3.4i](http://www.x.org/docs/XPM/xpm.pdf)

### More links

- [XPM File Format Summary](https://www.fileformat.info/format/xpm/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [The XPM Story](https://web.archive.org/web/20181114053701/http://www.w3.org/People/danield/xpm_story.html)
- [Wikipedia article](https://en.wikipedia.org/wiki/X_PixMap)
- [XPMREAD.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FXPM%2FXPMREAD.C) and [XPMWRITE.C](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FCODE%2FXPM%2FXPMWRITE.C): code in C that reads and writes, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://web.archive.org/web/20120323182225/http://www.fileformat.info/format/xpm/sample/index.htm> (archived copy)
- <https://web.archive.org/web/20151028055103/http://stuff.mit.edu/afs/athena/contrib/graphics/images/icons/> (archived copy)
- <https://www.qemu.org/> - [qemu-7.0.0-rc4.tar.xz](https://download.qemu.org/qemu-7.0.0-rc4.tar.xz) → logo.xpm
- <http://ftp.mozilla.org/pub/thunderbird/> - [thunderbird-60.5.3.source.tar.xz](http://ftp.mozilla.org/pub/thunderbird/releases/60.5.3/source/thunderbird-60.5.3.source.tar.xz) → mozicon16.xpm mozicon50.xpm
- <https://archive.apache.org/dist/openoffice/> - [apache-openoffice-4.1.7-46059c9192-src.zip](https://archive.apache.org/dist/openoffice/4.1.7/source/apache-openoffice-4.1.7-46059c9192-src.zip) →  aoo-4.1.7/main/padmin/source/ psetupl.xpm
- <http://raspbian.raspberrypi.org/> - [icewm-themes_1.2.26.orig.tar.gz](http://raspbian.raspberrypi.org/raspbian/pool/main/i/icewm-themes/icewm-themes_1.2.26.orig.tar.gz) → icewm-themes-1.2.26/gnomeish/ dframeIB.xpm
- <http://ftp.gnu.org/gnu/emacs/> - [emacs-28.1.tar.gz](http://ftp.gnu.org/gnu/emacs/emacs-28.1.tar.gz) →  emacs-28.1/etc/images/ mh-logo.xpm
- <https://the.earth.li/~sgtatham/putty/0.76/> [putty-0.76.tar.gz](https://web.archive.org/web/20210729093027/https://the.earth.li/~sgtatham/putty/0.76/putty-0.76.tar.gz) (archived copy) →  putty-0.76/unix/ xpmputty.c
- <https://web.archive.org/web/20170201203639/http://www.libreoffice.org/download/download/> (archived copy) [libreoffice-7.3.2.2.tar.xz](https://download.documentfoundation.org/libreoffice/src/7.3.2/libreoffice-7.3.2.2.tar.xz) → libreoffice-7.3.2.2/onlineupdate/source/update/updater/ progressui_gtk_icon.h
- [dexvert samples: xpm](https://sembiance.com/fileFormatSamples/image/xpm/)
- [XPM.XPM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FXPM%2FXPM.XPM), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

None recorded yet.

## Related formats

- [XBM](../x/xbm.md): the black and white format it grew out of

## Technical specification

Version 3 is a list of text strings in C. The first gives the width, the height, the number of colours and the number of characters for each pixel. Then there is one string for each colour, with its characters and the colour itself, such as `#A8A8A8` or a name. Then there is one string for each line of the picture.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/XPM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XPM), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/xpm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xpm.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 488
- <https://en.wikipedia.org/wiki/X_PixMap>
- <https://web.archive.org/web/20181114053701/http://www.w3.org/People/danield/xpm_story.html>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
