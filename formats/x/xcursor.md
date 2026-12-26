---
id: xcursor
name: "Xcursor"
also_known_as: []
kinds: ["icon or cursor"]
extensions: []
mime_types: []
platforms: ["Unix", "X Window System"]
developers: ["Keith Packard"]
first_released: "~2002"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Xcursor"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["xCursor"]
opened_by: "open tool"
status: researched
needs: ["date"]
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

One version is described in the manual page. The file has a version number of its own, and so does each kind of block.

## What opens it

| Program | What it does |
|---|---|
| wuimg | reads every size; no writing |
| xcur2png | separate converter |
| GIMP | separate converter |
| libXcursor | reads and writes; the original library |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Xcursor](http://ftp.x.org/pub/individual/lib/libXcursor-1.1.14.tar.bz2)
- [xcursorgen](http://ftp.x.org/pub/individual/app/xcursorgen-1.0.6.tar.bz2)
- [xcurs](http://www.sourcefiles.org/Toys/Candy/xcurs-0.5.1.tar.gz)

## Documentation

- [Xcursor manual page](https://www.x.org/releases/X11R7.7/doc/man/man3/Xcursor.3.xhtml), section "Cursor files"

## Samples

- [Cursors from the Bluecurve theme](https://www.archlinux.org/packages/community/any/xcursor-bluecurve/download/) (dead link, no archived copy found)
- [dexvert samples: xCursor](https://sembiance.com/fileFormatSamples/image/xCursor/)

## Original software

None recorded yet.

## Related formats

- [freedesktop.org icon theme](../f/freedesktop-icon-theme.md): the icons of the same desktops
- [CUR](../c/cur.md) and [animated cursor](../w/windows-animated-cursor.md): the Windows cursor formats
- [XBM](../x/xbm.md): the older way to store cursors

## Technical specification

Low byte first. After the signature come the size of the header, the version and a table of contents. Each entry gives a kind and a place in the file. There are two kinds of blocks: comments and pictures. A picture has a size class, its real width and height, the active point, how long it is shown, and the pixels with 32 bits each, including transparency. Several pictures of the same size class make a moving cursor.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Xcursor), CC0
- [wuimg: `src/lib/xcursor.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/xcursor.c)
- [dexvert: `src/format/image/xCursor.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/xCursor.js)
- <https://www.x.org/releases/X11R7.7/doc/man/man3/Xcursor.3.xhtml>
