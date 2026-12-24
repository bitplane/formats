---
id: pcstitch-pattern
name: "PCStitch pattern (PAT)"
also_known_as: ["PCStitch PAT"]
kinds: ["vector"]
extensions: ["pat"]
mime_types: []
platforms: ["Windows"]
developers: ["M&R Technologies"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions"]
---

# PCStitch pattern (PAT)

The chart of PCStitch, a Windows program for cross stitch by M&R Technologies. Each version of the program from 5 to 8 changed the file, and later ones may have too. Versions 5, 6 and 7 are described in full by open programs, and version 8 in part.

## How to recognise it

It starts with `PCStitch 5 Pattern File`, with the version as one digit in the middle.

## Versions and variants

| Version | What is known |
|---|---|
| 5, 6, 7 | read by KXStitch, and laid out below |
| 8 | threads and whole squares are read by stitchcraft. Lines, knots and beads come after them and aren't read |
| 9 to 11 | not described |

PCStitch 11 can save a chart in the form of version 7.

## What opens it

| Program | What it does |
|---|---|
| [KXStitch](https://github.com/KDE/kxstitch) (KDE, GPL) | reads 5, 6 and 7 |
| [stitchcraft](https://github.com/yomimono/stitchcraft) | reads 7, and part of 8 |
| [PCStitch 11](https://www.pcstitch.com/download/download.aspx) | reads and writes |
| PCStitch Pattern Viewer, free from the maker | shows and prints it |
| [Crosstela](https://crosstela.com/handbook/formats/) | reads 5 to 11 |
| [BuzzXplore](https://www.buzztools.com/buzzxplore.asp) | shows it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [KXStitch: `Document.cpp`](https://github.com/KDE/kxstitch/blob/cc0743a5ccbf03601b2ec5eb9e4f662e9d08feee/src/Document.cpp), a reader with the layout of each version in comments, from line 348
- [stitchcraft: `patfile.ml`](https://github.com/yomimono/stitchcraft/blob/d18be01243c5b929e4267b05f5addaea59e09802/patreader/lib/patfile.ml) and [`palette.ml`](https://github.com/yomimono/stitchcraft/blob/d18be01243c5b929e4267b05f5addaea59e09802/patreader/lib/palette.ml)

## Samples

- [PatternsOnline: one design as PAT and as PVF](https://www.patternsonline.com/Help/PVFInfo.aspx), from the maker of the program

## Original software

- [PCStitch 11 at the maker](https://www.pcstitch.com/download/download.aspx). It can be tried without a time limit, but doesn't save until it is paid for

## Related formats

- [PCStitch Pattern Viewer file](pcstitch-pattern-viewer.md): a page to print, by the same maker
- [Open Cross Stitch](../o/open-cross-stitch.md)

## Technical specification

Numbers have their low byte first. A text has a 2-byte length in front in versions 5 to 7, and a 4-byte length in version 8.

### Head, versions 5 to 7

| Offset | Size | Meaning |
|---|---|---|
| 0 | 256 | the first line, and more that isn't described |
| 256 | 8 | not known. The second half differs in each file |
| 264 | 2 and 2 | width and height in squares |
| 268 | 2 and 2 | threads of the cloth in an inch, across and down |
| 272 | 4 | version 7 only: colour of the cloth, as red, green, blue and one more |

Then texts: author, copyright, title, cloth, instructions; in version 7 also keywords and website. Instructions are RTF.

### Threads

| Version | In front | Size of one thread |
|---|---|---|
| 5 | `PCStitch 5 Floss Palette!`, count (2), names of three brands (10 each: DMC, Anchor, Coates), text with the name of the font, 4 not known | 89 |
| 6 | `PCStitch 6 Floss Palette!`, 2 not known, brand (30) and 10 more, count (2), name of the font, 4 not known | 169 |
| 7 | default strands for crosses and back stitch (2 each), `PCStitch Floss Palette!!!`, 4 not known, count (2) | 250 |

| Field | Version 5 | Version 6 | Version 7 |
|---|---|---|---|
| brand | | | 0, size 33 |
| number of the thread | 4, 10 for each of three brands | 34, size 10 | 33, size 10 |
| name | 34, size 50 | 0, size 30 | 43, size 30 |
| red, green, blue and one more | 0 | 30 | 77 |
| sign on the chart | 84, size 1 | | font at 162, size 30 |
| strands, crosses and back stitch | 85 and 87 | 103 and 105 | perhaps in the last 7 bytes |

Texts are filled up with spaces. The rest isn't known, or repeats the name and the colour.

### Stitches, versions 5 to 7

The squares run **down** each column, from the top left. They are packed in runs of 4 bytes: a count (2), a thread (1) and a kind (1). `FF` as the kind is an empty run. Threads are counted from 1.

| Kind | Stitch |
|---|---|
| 1 | full |
| 2, 3, 4, 5 | three quarters: top left, top right, bottom left, bottom right |
| 6 | half, `\` |
| 7 | half, `/` |
| 9, 10, 11, 12 | quarter: top left, top right, bottom left, bottom right |

The runs end when they have filled width × height squares. Then three lists follow, each with a 4-byte count:

| List | One entry |
|---|---|
| squares with more than one stitch | x and y (2 each), then four pairs of thread and kind (1 each) |
| French knots | x and y (2 each) in half squares, thread (1 byte; 2 in version 7) |
| back stitches | x, y and corner of the start, the same of the end (2 each), thread (1 byte in version 5; 2 later) |

The corner is 1 to 9: places in a square on a grid of three by three, row by row. All x and y are counted from 1.

### Version 8

Its header is only the first line, with no filling up to 256. All lengths and most numbers have 4 bytes. There are blocks for the owner, the cloth, texts, colours, a picture behind the chart, threads (`PCStitch 8a`), notes and stitches. A thread keeps its colour in 16-bit numbers and can be a blend of two. The stitches are again runs down the columns, with the width and height in front. [`patfile.ml`](https://github.com/yomimono/stitchcraft/blob/d18be01243c5b929e4267b05f5addaea59e09802/patreader/lib/patfile.ml) has the order.

## Open questions and notes

- KXStitch only looks for DMC threads. Another thread turns into the nearest DMC colour, and blends are lost.
- KXStitch's comment for version 6 has 4 unknown bytes in front of the knots, but its reader doesn't skip them.
- The petite stitches of version 7 have kinds that nobody has described.
- [Pattern Maker](pattern-maker-xsd.md) is said to have had a `.pat` too, and so have [Jane Greenoff's Cross Stitch Designer](../j/jane-greenoff-cross-stitch.md), [DesignaKnit](../d/designaknit-stitch-pattern.md), [Saurer](../s/saurer-shc-embroidery.md), [Innova quilting machines](../i/innova-autopilot-pat.md), [GIMP](../g/gimp-pattern.md) and [Paint Shop Pro](paintshop-pro.md). The first line sets PCStitch's files apart.

## Sources

- Date: not found
- [KXStitch: `Document.cpp`](https://github.com/KDE/kxstitch/blob/cc0743a5ccbf03601b2ec5eb9e4f662e9d08feee/src/Document.cpp)
- [stitchcraft: `patfile.ml`](https://github.com/yomimono/stitchcraft/blob/d18be01243c5b929e4267b05f5addaea59e09802/patreader/lib/patfile.ml) and [`palette.ml`](https://github.com/yomimono/stitchcraft/blob/d18be01243c5b929e4267b05f5addaea59e09802/patreader/lib/palette.ml)
- [Crosstela: files it opens](https://crosstela.com/handbook/formats/)
- [PCStitch: download](https://www.pcstitch.com/download/download.aspx)
- [TrID: file types by ending](https://mark0.net/soft-trid-deflist-p.html)
