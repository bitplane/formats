---
id: xcursor
name: "Xcursor"
also_known_as: []
kinds: ["icon or cursor"]
extensions: []
mime_types: []
platforms: ["Unix/X11"]
developers: ["Keith Packard, Thomas E. Dickey"]
first_released: "~2002"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Xcursor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xCursor"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Xcursor

Xcursor (or X11 cursor) is a cursor file format associated with the
Xcursor (a.k.a. libXcursor) software for the XFree86 and X.Org
implementations of the X Window System. It supports truecolor, alpha transparency, and animation.

## How to recognise it

Files begin with ASCII characters "`Xcur`". They usually have no
filename extension.

Names other tools give it: `X11 cursor`, `Xcursor data`, `Xcursor`, `image/x-xcursor`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: its source reads the 32-bit pixels of each size |
| xcur2png | separate converter |
| GIMP | separate converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Xcursor](http://ftp.x.org/pub/individual/lib/libXcursor-1.1.14.tar.bz2)
- [xcursorgen](http://ftp.x.org/pub/individual/app/xcursorgen-1.0.6.tar.bz2)
- [xcurs](http://www.sourcefiles.org/Toys/Candy/xcurs-0.5.1.tar.gz)
- [xcur2png](https://github.com/eworm-de/xcur2png)

## Documentation

### More links

- [Xcursor man page](http://www.x.org/releases/X11R7.7/doc/man/man3/Xcursor.3.xhtml)

## Samples

- [Cursors from the Bluecurve theme](https://www.archlinux.org/packages/community/any/xcursor-bluecurve/download/)
- [dexvert samples: xCursor](https://sembiance.com/fileFormatSamples/image/xCursor/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Xcursor), CC0
- [wuimg: `src/lib/xcursor.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/xcursor.c)
- [dexvert: `src/format/image/xCursor.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xCursor.js)
