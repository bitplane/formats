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
status: draft
needs: ["versions"]
---

# XPM

X PixMap (XPM) is an uncompressed raster image file format. It is essentially the color version of [XBM](../x/xbm.md).

An XPM file is plain text. But some like the mentioned example `dframeIB.xpm` contain special characters like zero-byte or Control-Z at the end. These then no longer represent pure ASCII text, which leads to malfunction of some programs. Except for the little-used XPM version 2, it doubles as a fragment of [C](https://fileformats.archiveteam.org/wiki/C) program code.
Therefore, instead of the usual extension xpm for the file name, you can also find the suffix h as in the example `progressui_gtk_icon.h` 
or the suffix c as in the example `xpmputty.c`. In some cases these also contain other C expressions.
Unfortunately, this leads to some confusion.
On some systems, such examples are now considered as C header text or C source text based on the file extension.
When trying to edit them, they are usually opened with a text editor like Emacs or vi.
On other systems, however, the examples are viewed as X pixmap files based on the magic comment.
When trying to edit them, they are then usually opened with an image editor.

## How to recognise it

X PixMap should start with 9 byte c-comment `/* XPM */`.
All start with a c-comment, but in some non-standard examples the magic comment appears several hundred bytes later, as in the examples `mozicon16.xpm` or `mozicon50.xpm`.
Or this comment is even completely missing as in the example `logo.xpm`.
Most programs cannot handle these variants, but some software like ImageMagick or IrfanView can.
Therefore, one should also check the part defined as C program code.
This begins with the two consecutive words static char, which are separated by white space.
This can be combinations of spaces and tabulation characters, but usually one space is used.
This string is often found a few thousand bytes after the beginning as in the example `mh-logo.xpm`.
The character array is defined without explicit length specification.
This can be recognized by the 2 byte sequence of square brackets `[]`.

Names other tools give it: `X PixMap bitmap`, `X-Windows Pixmap Image`, `X pixmap image`, `image/x-xpixmap`, `piped xpm sequence (xpm_pipe)`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| X-Windows Pixmap Image | X10 | [x-fmt/208](https://pronom.nationalarchives.gov.uk/x-fmt/208) |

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
- [FFmpeg](https://fileformats.archiveteam.org/wiki/FFmpeg)
- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick) (format 3 only)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ppmtoxpm, xpmtoppm (format 1 and 3)
- libXpm:
  - <https://gitlab.freedesktop.org/xorg/lib/libxpm>
  - <http://www.x.org/releases/individual/lib/> → libXpm-3.5.14.tar.gz
- [abydos](http://snisurset.net/code/abydos/)
- [GIMP](https://fileformats.archiveteam.org/wiki/GIMP)
- [IrfanView](http://www.irfanview.com/)
- [LibreOffice Draw](https://www.libreoffice.org/)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

- [XPM Manual: The X PixMap Format, Version 3.4i](http://www.x.org/docs/XPM/xpm.pdf)

### More links

- [XPM File Format Summary](https://www.fileformat.info/format/xpm/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [The XPM Story](https://web.archive.org/web/20181114053701/http://www.w3.org/People/danield/xpm_story.html)
- [Wikipedia article](https://en.wikipedia.org/wiki/X_PixMap)

## Samples

- <http://www.fileformat.info/format/xpm/sample/index.htm>
- <http://stuff.mit.edu/afs/athena/contrib/graphics/images/icons/>
- <https://www.qemu.org/> - [qemu-7.0.0-rc4.tar.xz](https://download.qemu.org/qemu-7.0.0-rc4.tar.xz) → logo.xpm
- <http://ftp.mozilla.org/pub/thunderbird/> - [thunderbird-60.5.3.source.tar.xz](http://ftp.mozilla.org/pub/thunderbird/releases/60.5.3/source/thunderbird-60.5.3.source.tar.xz) → mozicon16.xpm mozicon50.xpm
- <https://archive.apache.org/dist/openoffice/> - [apache-openoffice-4.1.7-46059c9192-src.zip](https://archive.apache.org/dist/openoffice/4.1.7/source/apache-openoffice-4.1.7-46059c9192-src.zip) →  aoo-4.1.7/main/padmin/source/ psetupl.xpm
- <http://raspbian.raspberrypi.org/> - [icewm-themes_1.2.26.orig.tar.gz](http://raspbian.raspberrypi.org/raspbian/pool/main/i/icewm-themes/icewm-themes_1.2.26.orig.tar.gz) → icewm-themes-1.2.26/gnomeish/ dframeIB.xpm
- <http://ftp.gnu.org/gnu/emacs/> - [emacs-28.1.tar.gz](http://ftp.gnu.org/gnu/emacs/emacs-28.1.tar.gz) →  emacs-28.1/etc/images/ mh-logo.xpm
- <https://the.earth.li/~sgtatham/putty/0.76/> [putty-0.76.tar.gz](https://the.earth.li/~sgtatham/putty/latest/putty-0.76.tar.gz) →  putty-0.76/unix/ xpmputty.c
- <https://www.libreoffice.org/download/download/> [libreoffice-7.3.2.2.tar.xz](https://download.documentfoundation.org/libreoffice/src/7.3.2/libreoffice-7.3.2.2.tar.xz) → libreoffice-7.3.2.2/onlineupdate/source/update/updater/ progressui_gtk_icon.h
- [dexvert samples: xpm](https://sembiance.com/fileFormatSamples/image/xpm/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/XPM>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XPM), CC0
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/xpm.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xpm.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 488
