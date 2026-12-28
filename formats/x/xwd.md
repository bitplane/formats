---
id: xwd
name: "XWD"
also_known_as: []
kinds: ["raster"]
extensions: ["xwd"]
mime_types: []
platforms: ["Unix", "X Window System"]
developers: ["X Consortium"]
first_released: "1985"
date_basis: "sourced"
registry_ids:
  just_solve: "XWD"
  pronom: ["fmt/401", "x-fmt/300"]
  wikidata: ["Q105601274"]
  loc: []
  dexvert: ["xwd"]
opened_by: "library"
status: researched
needs: []
---

# XWD

XWD (X Window Dump) is a raster image file format used by the [X Window System](https://fileformats.archiveteam.org/wiki/X_Window_System).

There are two versions of it: X10 and X11. They have different header formats and capabilities.

There is no official specification, and it is challenging to decode all the possible types of XWD images.

Some sources list .xdm as an alternate file extension, but others imply that xdm files have a different format.

## How to recognise it

Names other tools give it: `X-Windows screen dump`, `X-Window screen dump image data`, `XWD X Windows Dump image data`, `piped xwd sequence (xwd_pipe)`, `deark: xwd`, `X Window Dump (Static Grey) :xwd:`.

## Versions and variants

| Version | Date | Number in the file | PRONOM |
|---|---|---|---|
| X10 | 1985 | 6 | [x-fmt/300](https://pronom.nationalarchives.gov.uk/x-fmt/300) |
| X11 | September 1987 | 7 | [fmt/401](https://pronom.nationalarchives.gov.uk/fmt/401) |

## What opens it

| Program | What it does |
|---|---|
| [pillow-netpbm](https://pypi.org/project/pillow-netpbm/) (Pillow plugin) | reads, if Netpbm's converters are installed |
| ImageMagick | reads and writes, with conditions |
| deark | decodes the picture |
| netpbm xwdtopnm | decodes the picture |
| ffmpeg | decodes the picture |
| iio2png | decodes the picture |
| wuimg | decodes the picture |
| abydosconvert | decodes the picture |
| GIMP | separate converter |
| imconv (SDSC) | separate converter |
| ImageMagick (via dexvert) | separate converter |
| XnView | named in its format list, depth unknown |
| hiJaakExpress (run by dexvert, win7) | another old program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- xwd (X Window Dump): [git repo](http://cgit.freedesktop.org/xorg/app/xwd/), [tarball releases](http://www.x.org/releases/individual/app/)
- xwud (X Window Un-Dump): [git repo](http://cgit.freedesktop.org/xorg/app/xwud/), [tarball releases](http://www.x.org/releases/individual/app/)

## Documentation

- [Specs as .h file](https://web.archive.org/web/20120323105543/http://www.fileformat.info/format/xwd/spec/index.htm) (archived copy)

### More links

- [XWD File Format Summary](https://www.fileformat.info/format/xwd/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=XWD)
- [xwd](https://en.wikipedia.org/wiki/xwd)
- [XWDFILE.H](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FXWD%2FXWDFILE.H): the header file `XWDFile.h`, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

- <https://web.archive.org/web/20120323105509/http://www.fileformat.info/format/xwd/sample/index.htm> (archived copy)
- <https://web.archive.org/web/20151028055102/https://stuff.mit.edu/afs/athena/contrib/graphics/images/xpix/> (archived copy)
- [dexvert samples: xwd](https://sembiance.com/fileFormatSamples/image/xwd/)
- [MARBLES.XWD](https://archive.org/download/egff2/EGFF2.iso/GFF%2FSAMPLE%2FIMAGES%2FXWD%2FMARBLES.XWD), on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Original software

- [xwd and xwud](https://www.x.org/releases/individual/app/), source code of the original tools

## Related formats

- [XBM](../x/xbm.md) and [XPM](../x/xpm.md): other formats of the X Window System

## Technical specification

Both byte orders are used. The header starts with its own size and the version, each with 32 bits. The X10 header has 40 bytes. The X11 header is longer: it also says how pixels and bits are arranged and which bits hold each colour. The name of the window follows, then the palette and the pixels. The pixels are not packed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Xwd>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XWD), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 846
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/xwd.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xwd.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 486
- <https://www.fileformat.info/format/xwd/egff.htm>
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
