---
id: jane-greenoff-cross-stitch
name: "Jane Greenoff's Cross Stitch Designer pattern (PAT)"
also_known_as: ["Pattern Creator 1", "JGM", "JGG"]
kinds: ["vector"]
extensions: ["pat", "jgm", "jgg"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: ""
date_basis: "a CD of the program is dated 2002, which is a limit; no date for the format"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Jane Greenoff's Cross Stitch Designer pattern (PAT)

A cross stitch chart of a Windows program sold under the name of the needlework designer Jane Greenoff. The file calls itself "Pattern Creator 1". It holds a chart of up to 250 × 250 squares, where each square can have two colours, and a list of 120 threads.

## How to recognise it

The text `Pattern Creator 1` and a zero byte at offset 4.

## Versions and variants

| Ending | What it is |
|---|---|
| `.pat` | a chart, described below |
| `.jgm` | the motifs, letters and borders that come on the program's CD. No description found |
| `.jgg` | a pattern of the later Cross Stitch Designer Gold. [myriaCross](https://web.archive.org/web/20100906202824/http://www.myriacross.com:80/history-qv-en.html) reads it, and Ursa Software says it can convert some of them |

## What opens it

| Program | What it does |
|---|---|
| [XPat](https://github.com/pinkencat/XPat) (C#; Windows, Linux, Mac) | reads and writes `.pat` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [XPat: format notes](https://github.com/pinkencat/XPat/blob/7607a2add51d17104c441cb09b4aa6a0b97716ce/README.md)
- [XPat: `JaneGreenoffPatFormat.cs`](https://github.com/pinkencat/XPat/blob/7607a2add51d17104c441cb09b4aa6a0b97716ce/Formats/JaneGreenoffPatFormat.cs) and [`PatternCell.cs`](https://github.com/pinkencat/XPat/blob/7607a2add51d17104c441cb09b4aa6a0b97716ce/Models/PatternCell.cs)

This was worked out from saved files by XPat's author. One search found no description by the maker.

## Samples

None recorded yet.

## Original software

- [Jane Greenoff Cross Stitch Designer](https://archive.org/details/jgcsd) at the Internet Archive, dated 2002 there. Its list of files has 56 `.jgm` files and no `.pat`.

## Related formats

- [X-Stitch Designer and Stitch R-XP pattern](../s/stitch-rxp-pattern.md): later programs that myriaCross groups with this one. The `.jgg` files are on that page

## Technical specification

Numbers have their low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | 3 in the empty file that XPat starts from |
| 4 | 18 | `Pattern Creator 1` and a zero |
| 22 | 4 | not known; 0 in the empty file |
| 26 | 2 | width of the chart, 1 to 250 |
| 28 | 2 | height, 1 to 250 |
| 30 | 256 | not known |
| 286 | varies | the chart, packed |
| after the chart | 600 | 150 colours of 4 bytes: red, green, blue and one more |
| then | 6,000 | 120 names of threads, 50 bytes each, ended by a zero |

The chart is packed with PackBits, as in TIFF, and is 500,000 bytes when unpacked. A row takes 1,000 bytes. Only the first 250 rows and the first 500 bytes of a row are used, 2 bytes for each square. What the rest is for isn't known.

A square is cut into two triangles, and each of its bytes is the thread of one triangle. The low 7 bits are the place in the list of threads, from 1; 0 is empty. The top bit of the second byte says which way the square is cut:

| Top bit | First byte | Second byte |
|---|---|---|
| 0 | bottom left | top right |
| 1 | bottom right | top left |

A full stitch has the same thread in both. The chart can lie anywhere in the 250 × 250 squares. XPat looks for the used part, and widens the chart if stitches lie outside the given width and height.

A name is like `Anchor : 1`, with Anchor, DMC, Madeira or `<Blank>` in front. The last 30 colours have no names; XPat's notes take them for the program's own screen colours.

XPat doesn't trust the place of the names, and searches for them after the chart. It also mends names that have lost their first letter.

## Open questions and notes

- [PCStitch](../p/pcstitch-pattern.md), [Saurer SHC](../s/saurer-shc-embroidery.md), [Innova quilting machines](../i/innova-autopilot-pat.md) and [DesignaKnit](../d/designaknit-stitch-pattern.md) have other `.pat` files, and so do [GIMP](../g/gimp-pattern.md) and [Paint Shop Pro](../p/paintshop-pro.md). The text at offset 4 sets this one apart.
- When XPat makes a new file it puts its own mark, `XPat1`, at offset 256, and the place of the chart at 262 and 264. The old program doesn't write this.

## Sources

- Date: <https://archive.org/details/jgcsd> (a copy of the CD, given as 2002 by the person who put it there)
- [XPat: `JaneGreenoffPatFormat.cs`](https://github.com/pinkencat/XPat/blob/7607a2add51d17104c441cb09b4aa6a0b97716ce/Formats/JaneGreenoffPatFormat.cs)
- [Ursa Software: conversion service](https://sites.fastspring.com/ursasoftware/product/WinPrem)
