---
id: chartist-flowchart
name: "Chartist flowchart"
also_known_as: ["CHT"]
kinds: ["vector"]
extensions: ["cht"]
mime_types: []
platforms: ["Windows"]
developers: ["Novagraph"]
first_released: "<=1992"
date_basis: "sourced limit: a list of files, 27 August 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["software that opens it"]
---

# Chartist flowchart

Flowcharts and charts of organisations drawn with Chartist, a program for Windows. The file holds the boxes with their texts and the lines that join them. A box can also hold a bitmap.

## How to recognise it

Starts with the bytes `78 88`. The last two bytes are `03 80`.

## Versions and variants

The description was made for version 1.02d. Later versions of the program exist, 1.8 (1996) for example. Whether they changed the format isn't known.

## What opens it

| Program | What it does |
|---|---|
| Chartist (Windows) | the program itself |

The program was not run for this page. No other program that reads the files was found.

## Documentation

- [File format of Novagraph Chartist version 1.02d](http://aimstec.com/docs/Chartist_CHT_file_format.pdf) by Arnoud J. G. Mulder (2025), a full description worked out from files
- [Chartist (Novagraph)](http://fileformats.archiveteam.org/wiki/Chartist_(Novagraph)) at the File Formats Wiki
- [TrID's list of endings with C](https://mark0.net/soft-trid-deflist-c.html). Its definition of the format was made from 8 files

## Samples

- [Eight charts](http://aimstec.com/docs/samples/CHT/) next to the description

## Original software

- Chartist 1.03 (27 August 1992), in the [list of the CICA disc of August 1993](http://cd.textfiles.com/cica9308/INDEX.TXT) as `ngchar03.zip`. It was not downloaded for this page
- Chartist 1.8 (18 October 1996), in the [list of the PsL library](http://cd.textfiles.com/pslv5nv01/FILES.BBS) as `NGCHAR18.ZIP`. It was not downloaded either

## Related formats

- [BMP](../b/bmp.md): the form of pictures inside a box

## Technical specification

This is a short form of Mulder's description. All eight samples were read by it for this page, and each came out right to the last byte. Boxes and lines of one of them were drawn, and they fit together.

All numbers have the low byte first. Lengths are in thousandths of an inch. A colour is 4 bytes: red, green, blue and one unused.

**Order of the file.** A heading of 100 bytes, 58 bytes for each further style of text, then the records of boxes and lines, then the end mark `03 80`.

**Heading**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `78 88` |
| 2 | 50 | font of the lines' texts |
| 52 | 2 | number of further styles |
| 54 | 58 each | the styles: 50 bytes for the font, number of the style, how often it is used, 4 bytes not understood |

The rest of the heading comes after the styles. So these offsets are only right when there are no styles:

| Offset | Size | Meaning |
|---|---|---|
| 54 | 2 | line: 0 solid, 1 dashes, 2 dots |
| 56 | 2 | width of the line: 0 normal, 2 medium, 3 thick |
| 58, 59 | 1 each | length and kind of the arrow |
| 60 | 2 | way of the line: 0 automatic, 1 straight, 2 curved |
| 62, 66 | 4 each | colour of the line and of its text |
| 70 | 4 | colour of a box |
| 74 | 2 | 0 at the bottom, 1 in the middle, 2 on top |
| 76, 78 | 2 each | kind and width of the edge |
| 88, 90 | 2 each | width and height of a new box |
| 92, 94 | 2 each | distances of the grid |
| 96, 98 | 2 each | width and height of the page |

A font has the size in tenths of a point at 0, the weight at 8 (400 normal, 700 bold), italic, underlined and struck out at 10, 11 and 12, and the name in 32 bytes at 18.

**Box**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `01 80` |
| 2 | 16 | name of the shape, such as `Rect`, `Elli` or `Diam`, with a zero byte at the end |
| 18 | 2 | number of the box, counted from 1 |
| 20, 22 | 2 each | place of the middle, across and down |
| 24 | 2 | bottom, middle or top |
| 26, 28 | 2 each | kind and width of the edge |
| 30 | 4 | colour |
| 42 | 1 | where the text stands: 0, 1, 2 for left, middle, right; 4 is added when it is centred from top to bottom |
| 43 | 1 | 40 hex: the bitmap is stretched to the size of the box |
| 44, 46 | 2 each | width and height |
| 48 | 2 | letters in the text |
| 50 | 2 | number of changes of font |
| 52 | 2 | letters in the reference text |
| 54 | 4 | bytes of the bitmap |
| 58 | | the text, 4 bytes for each change of font, the reference text, and the bitmap as a whole BMP file |

**Line**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `02 80` |
| 2, 4 | 2 each | numbers of the two boxes |
| 6 | 1 | way of the line |
| 7 | 1 | end with the arrow: 0 at the first box, 20 hex at the second |
| 8, 12 | 4 each | colour of the line and of its text |
| 16, 17 | 1 each | side on which the line leaves and arrives: 1 right, 2 down, 3 left, 4 up |
| 18, 20 | 2 each | kind and width of the line |
| 22, 23 | 1 each | length and kind of the arrow |
| 24 | 2 | letters in the text |
| 26 | | the text |

The original gives two bytes for the side of arrival at 17. Only one fits, as the next value is at 18.

## Open questions and notes

- The names of all the shapes haven't been collected. Those in the samples are `Rect`, `Rect-Round`, `Rect-Shad`, `Rect-x3D`, `Elli`, `Oval`, `Diam`, `Docu`, `Vdt`, `Cmnt-L`, `Titl-Cent`, `Triangle-U`, `Triangle-D` and eight that begin with `SigI` or `SigO`
- See whether files of version 1.8 have the same layout

## Sources

- The date: [list of the CICA disc](http://cd.textfiles.com/cica9308/INDEX.TXT)
- [File format of Novagraph Chartist version 1.02d](http://aimstec.com/docs/Chartist_CHT_file_format.pdf)
- [Chartist (Novagraph)](http://fileformats.archiveteam.org/wiki/Chartist_(Novagraph))
- [TrID's list of endings with C](https://mark0.net/soft-trid-deflist-c.html)
