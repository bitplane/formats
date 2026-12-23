---
id: xwd
name: "XWD"
also_known_as: []
kinds: ["raster"]
extensions: ["xwd"]
mime_types: []
platforms: ["Unix/X11"]
developers: []
first_released: "~1985"
date_basis: "estimate, with a sourced limit of >=1984"
registry_ids:
  just_solve: "XWD"
  pronom: ["fmt/401", "x-fmt/300"]
  wikidata: ["Q105601274"]
  loc: []
  dexvert: ["xwd"]
opened_by: "library"
status: draft
needs: ["date", "versions"]
---

# XWD

XWD (X Window Dump) is a raster image file format used by the [X Window System](https://fileformats.archiveteam.org/wiki/X_Window_System).

There are two versions of it: X10 and X11. They have different header formats and capabilities.

There is no official specification, and it is challenging to decode all the possible types of XWD images.

Some sources list .xdm as an alternate file extension, but others imply that xdm files have a different format.

## How to recognise it

Names other tools give it: `X-Windows screen dump`, `X-Window screen dump image data`, `XWD X Windows Dump image data`, `piped xwd sequence (xwd_pipe)`, `deark: xwd`, `X Window Dump (Static Grey) :xwd:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| X-Windows Screen Dump File | X10 | [x-fmt/300](https://pronom.nationalarchives.gov.uk/x-fmt/300) |
| X-Windows Screen Dump | X11 | [fmt/401](https://pronom.nationalarchives.gov.uk/fmt/401) |

## What opens it

| Program | What it does |
|---|---|
| Pillow plugin (third party) | reads, with conditions |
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

- [ImageMagick](https://fileformats.archiveteam.org/wiki/ImageMagick)
- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- xwd (X Window Dump): [git repo](http://cgit.freedesktop.org/xorg/app/xwd/), [tarball releases](http://www.x.org/releases/individual/app/)
- xwud (X Window Un-Dump): [git repo](http://cgit.freedesktop.org/xorg/app/xwud/), [tarball releases](http://www.x.org/releases/individual/app/)

## Documentation

- [Specs as .h file](http://www.fileformat.info/format/xwd/spec/index.htm)

### More links

- [XWD File Format Summary](https://www.fileformat.info/format/xwd/egff.htm), from the [Encyclopedia of Graphics File Formats](https://fileformats.archiveteam.org/wiki/Encyclopedia_of_Graphics_File_Formats)
- [MultimediaWiki article](http://wiki.multimedia.cx/index.php?title=XWD)
- [xwd](https://en.wikipedia.org/wiki/xwd)

## Samples

- <http://www.fileformat.info/format/xwd/sample/index.htm>
- <http://stuff.mit.edu/afs/athena/contrib/graphics/images/xpix/>
- [dexvert samples: xwd](https://sembiance.com/fileFormatSamples/image/xwd/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/X_Window_System>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/XWD), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt), line 846
- [netpbm program list](https://netpbm.sourceforge.net/doc/directory.html)
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [dexvert: `src/format/image/xwd.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xwd.js)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 486
