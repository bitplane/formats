---
id: puzzle-image
name: "Puzzle image (X11)"
also_known_as: []
kinds: ["raster"]
extensions: ["cm", "pzl"]
mime_types: []
platforms: ["Unix/X11"]
developers: []
first_released: "~1988"
date_basis: "sourced"
registry_ids:
  just_solve: "Puzzle image (X11)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["x11Puzzle"]
opened_by: "open tool"
status: draft
needs: ["versions"]
---

# Puzzle image (X11)

Some distributions of X-Windows include a program named "puzzle", which is an implementation of the "15 puzzle" sliding tile game. It was written by Don Bennett of HP Labs.

Using the "`-picture`" option, a custom bitmap image may be used on the tiles. This article is about the format of the file containing that custom image. It has been given various names such as X11 puzzle file or Unix Puzzle 8-bit Bitmap.

## How to recognise it

Names other tools give it: `deark: xpuzzle`, `Puzzle :pzl:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |
| deark | decodes the picture: size, palette and 8-bit pixels |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [Netpbm](https://fileformats.archiveteam.org/wiki/Netpbm): ppmtopuzz (write only)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (apparently requires the file extension to be ".pzl")
- [puzzle source code and man page](ftp://ftp.x.org/pub/unsupported/programs/puzzle/)
- [deark](https://entropymine.com/deark/)

## Documentation

The format is described in a comment in the picture.c file from the source code.
- <ftp://ftp.x.org/pub/unsupported/programs/puzzle/picture.c>

### More links

- [15 puzzle](https://en.wikipedia.org/wiki/15_puzzle)

## Samples

- [mandrill.cm](ftp://ftp.x.org/pub/unsupported/programs/puzzle/mandrill.cm)
- [dexvert samples: x11Puzzle](https://sembiance.com/fileFormatSamples/image/x11Puzzle/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format

A puzzle image uses a simple uncompressed 8-bit paletted format. There is a 9-byte header, then the palette, then the pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/Puzzle_image_(X11)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Puzzle_image_(X11)), CC0
- [dexvert: `src/format/image/x11Puzzle.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/x11Puzzle.js)
- [deark: `modules/misc2.c`](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/modules/misc2.c)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 376
