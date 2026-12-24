---
id: pureref
name: "PureRef scene"
also_known_as: ["PUR", "PureRef board"]
kinds: ["raster image"]
extensions: ["pur"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Idyllic Pixel"]
first_released: "<=2013"
date_basis: "sourced limit: the oldest version in the maker's list of changes, June 2013"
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

# PureRef scene

PureRef is a program in which artists lay out pictures to look at while they work. Its `.pur` file holds the whole board: the pictures, where each one lies, how it is turned and cropped, and notes and drawings.

## How to recognise it

The file begins with the version of the format as text: a length in 4 bytes, high byte first, then the text with 2 bytes per letter.

| Version | First bytes |
|---|---|
| 1.10 | `00 00 00 08 00 31 00 2E 00 31 00 30` |
| 2.0, 2.1 | `00 00 00 06 00 32 00 2E 00 30` or `... 31` |

A file of version 2 also has the text `SQLite format 3` near its end.

## Versions and variants

| Version | Layout |
|---|---|
| 1.10, 1.11 (2020) | a layout of its own, with every picture stored as PNG |
| 2.0 (first releases) | an SQLite database, split in two, behind a small header |
| 2.1 | the same, and the header holds a small preview |

PureRef 2 opens version 1 and can still save it as "Legacy PureRef scene". Older versions of the layout were not found described. The maker's list of changes says that version 1.5.0 of 2014 rewrote the way of saving and compresses the pictures.

## What opens it

| Program | What it does |
|---|---|
| [PureRef](https://www.pureref.com/) (closed; Windows, Mac, Linux) | the original; reads and writes |
| [PureRef-format](https://github.com/FyorDev/PureRef-format) (Python) | reads and writes version 1.10 |
| [pur-2-file-format](https://github.com/FyorDev/pur-2-file-format) (Python) | reads and writes version 2; takes out the pictures or the database |
| [DroRef](https://github.com/Iurika-N-T-R/DroRef) (Android) | reads and writes version 1 |
| [PurView](https://github.com/DemieroX/obsidian-purview) (for Obsidian) | shows version 1.10 and 1.11.1 |
| [PureRef Viewer](https://github.com/MeyerZon/obsidian-pureref-viewer) (for Obsidian; its commits are marked as AI-written) | shows version 2 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Version 1: [README](https://github.com/FyorDev/PureRef-format/blob/a92af67831f5216faf7a4a0cfa8c3d135d5e2eaa/README.md) of PureRef-format, its pattern for the hex editor ImHex, [pur.hexpat](https://github.com/FyorDev/PureRef-format/blob/a92af67831f5216faf7a4a0cfa8c3d135d5e2eaa/pur.hexpat), and its reader, [read.py](https://github.com/FyorDev/PureRef-format/blob/a92af67831f5216faf7a4a0cfa8c3d135d5e2eaa/purformat/read.py)
- Version 2: [FORMAT.md](https://github.com/FyorDev/pur-2-file-format/blob/cf76f05e1efa82db951fc6051691b1b0c99959c7/FORMAT.md) of pur-2-file-format, a long description with tests in the program itself
- [Pur.kt](https://github.com/Iurika-N-T-R/DroRef/blob/0b6260e5fab25f39f5ebfa3175b084bff8c7a085/app/src/main/java/org/droref/Pur.kt), DroRef's reader of version 1
- [parser.ts](https://github.com/MeyerZon/obsidian-pureref-viewer/blob/aed7f6f1201c4355e4132b62e1f959d7fe5bab16/src/pur/parser.ts), PureRef Viewer's reader of version 2

## Samples

- pur-2-file-format has small test files in its folder [investigation](https://github.com/FyorDev/pur-2-file-format/tree/cf76f05e1efa82db951fc6051691b1b0c99959c7/investigation)

## Original software

[PureRef](https://www.pureref.com/)

## Related formats

- [PNG](../p/png.md): how the pictures in version 1 are stored

## Technical specification

Numbers are high byte first. A *text* is a length in bytes (4 bytes), then 2 bytes per letter, high byte first; a length of `FF FF FF FF` means no text.

**Version 1.10**

| Offset | Bytes | Meaning |
|---|---|---|
| 0 | 12 | the text `1.10` |
| 12 | 2 | number of items: pictures and notes |
| 14 | 2 | number of pictures |
| 16 | 8 | where the list at the end of the file begins |
| 24 | 16 | a text of 12 bytes that begins `1.`. The describer did not explain it; it may be the version of the program |
| 40 | 68 | an MD5 sum as text: 32 hex digits, over everything from offset 108 to the end |
| 108 | 4 | counter for the numbers of the items |
| 112 | 32 | size of the board: 4 floating point numbers of 8 bytes |
| 144 | 72 | the zoom, as a matrix of 9 such numbers |
| 216 | 8 | place of the view: x and y |
| 224 | | the pictures |

*Pictures* follow each other as whole PNG files. In place of a picture that was there before stand 4 bytes with the number of the item that has it first. `FF FF FF FF` stands for a picture that is only linked.

*Items* come next. Each begins with the place where it ends (8 bytes) and its kind as a text, `GraphicsImageItem` or `GraphicsTextItem`.

- A picture item then has the path of the source, the name, a matrix with the place and the turn, its number (4 bytes), its height in the pile (8 bytes, floating point), the matrix from before it was cropped, the corners of the crop, and the number of notes that belong to it. Those notes follow.
- A note has its text, a matrix, its number, its height in the pile, the colour of the letters and the colour behind them. A colour is 1 byte for the kind (1 RGB, 2 HSV), then opacity and three values of 2 bytes each.

*The end* holds the folder of the file as a text. Then follow, for each picture item, its number (4 bytes) and the places where its picture starts and ends (8 bytes each).

**Version 2**

| Field | Kind |
|---|---|
| version of the format | text |
| 0 | 4 bytes |
| length of the database, N | 8 bytes |
| version of the program | text |
| MD5 sum of everything after this text, 32 hex digits | text |
| preview, a JPEG of 256 x 256 pixels; not in format 2.0 | length (4 bytes), then the data |

If the header is H bytes long, the database without its first H bytes follows. Those H bytes stand at the end of the file, from offset N on. To get the database, put the part from N to the end first, then the part from H to N.

| Table | What it holds |
|---|---|
| `images` | the picture files as they were (PNG, JPEG, GIF and others), with width, height and source. Kind 1 is inside the file, kind 2 is a link |
| `items` | what all items share: parent, matrix, order, opacity, lock, comment |
| `items_images` | which picture, its matrix, the outline of the crop, and how an animation plays |
| `items_notes` | notes as HTML, with colours and size |
| `items_groups` | groups |
| `items_drawings` | strokes: colour, width and a path of lines and curves |
| `metadata` | the view, paths, the version and the preview |

Matrices, outlines and strokes are stored in the form that the Qt library gives them. They stand in the database as text in which each letter is one byte.

## Open questions and notes

- The readers of version 1 found here all go back to the work of PureRef-format, and PureRef Viewer to that of pur-2-file-format. No independent description was found.
- 21 bytes of each picture item in version 1 are not explained.
- The maker's list of changes mentions a fault that let a crafted `.pur` file run code by way of an old Ghostscript. It is fixed in newer versions.

## Sources

- Date and versions: [PureRef's list of changes](https://www.pureref.com/changelog.php)
- [README](https://github.com/FyorDev/PureRef-format/blob/a92af67831f5216faf7a4a0cfa8c3d135d5e2eaa/README.md)
- [pur.hexpat](https://github.com/FyorDev/PureRef-format/blob/a92af67831f5216faf7a4a0cfa8c3d135d5e2eaa/pur.hexpat)
- [read.py](https://github.com/FyorDev/PureRef-format/blob/a92af67831f5216faf7a4a0cfa8c3d135d5e2eaa/purformat/read.py)
- [FORMAT.md](https://github.com/FyorDev/pur-2-file-format/blob/cf76f05e1efa82db951fc6051691b1b0c99959c7/FORMAT.md)
- [Pur.kt](https://github.com/Iurika-N-T-R/DroRef/blob/0b6260e5fab25f39f5ebfa3175b084bff8c7a085/app/src/main/java/org/droref/Pur.kt)
- [parser.ts](https://github.com/MeyerZon/obsidian-pureref-viewer/blob/aed7f6f1201c4355e4132b62e1f959d7fe5bab16/src/pur/parser.ts)
