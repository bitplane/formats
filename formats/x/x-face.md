---
id: x-face
name: "X-Face"
also_known_as: []
kinds: ["raster"]
extensions: ["face", "xface"]
mime_types: []
platforms: []
developers: ["James Ashton"]
first_released: "<=1990"
date_basis: "sourced limit: the copyright notice of the packing code"
registry_ids:
  just_solve: "X-Face"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xface"]
opened_by: "open tool"
status: researched
needs: []
---

# X-Face

A picture of 48x48 pixels in black and white that is sent along in the header of an email or Usenet message. It usually shows the sender's face. James Ashton made it.

## How to recognise it

A text that starts with `X-Face:`. Some files leave this out and only have the text that comes after it.

Names other tools give it: `deark: xface`.

## Versions and variants

| Kind | Picture |
|---|---|
| X-Face | 48x48 in black and white |
| extended X-Face | gray, colour, larger or moving pictures, made from several X-Faces |
| Face header (2005) | a [PNG](../p/png.md) in colour; a different format |

The extended kind comes from x-face-el, for the Emacs editor, and from plugins for the Japanese email program Datula. Other programs show only the first part of it. The [wiki page](https://fileformats.archiveteam.org/wiki/X-Face) explains it in detail.

## What opens it

| Program | What it does |
|---|---|
| deark | reads; no writing |
| FFmpeg | reads and writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

- [compface 1.4](http://ibiblio.org/pub/linux/apps/graphics/convert/compface-1.4.tar.gz) (`uncompface -X` turns a picture into [XBM](../x/xbm.md))
- [X-Faces for Windows 95/NT](http://kinzler.com/ftp/faces/compface-win/)
- [Online X-Face Converter](http://www.dairiki.org/xface/)
- [x-face-el](https://packages.debian.org/sid/x-face-el), for Emacs; also shows the extended kind
- [XFacePlugin with FaceMake](https://web.archive.org/web/20080828060424/http://cgisv.chldren.net:80/~saku/xfaceplugin.html), for the email program Datula; also shows the extended kind

The [wiki page](https://fileformats.archiveteam.org/wiki/X-Face) lists older versions and more plugins.

## Documentation

### More links

- [Faces Archive](http://www.cs.indiana.edu/ftp/faces/) - Lists some X-Face resources.
  - [Faces Archive](https://web.archive.org/web/20170319101112/http://www.cs.indiana.edu/ftp/faces/) - Archived page
- [faces man page](http://faces.sourceforge.net/Documents/faces.txt)
- [X-Face](https://en.wikipedia.org/wiki/X-Face)

## Samples

- [dexvert samples: xface](https://sembiance.com/fileFormatSamples/image/xface/)

## Original software

- [compface 1.4](http://ibiblio.org/pub/linux/apps/graphics/convert/compface-1.4.tar.gz), source code of the original tools

## Related formats

- [XBM](../x/xbm.md): what the compface tools turn it into
- [PNG](../p/png.md): used by the later Face header

## Technical specification

The program first guesses each pixel from the pixels around it, and marks only the wrong guesses. The result is split into squares, and each square is packed with arithmetic coding. This gives one very large number. The number is written as text with the 94 printing characters from `!` to `~`.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavcodec/xface.h>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/X-Face), CC0
- [ffmpeg: supported formats](https://ffmpeg.org/general.html), decoders and demuxers
- [deark: `modules/xface.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/xface.c)
- <https://en.wikipedia.org/wiki/X-Face>
