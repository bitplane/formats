---
id: newton-ink-and-polygon
name: "Newton ink and polygon shape"
also_known_as: ["'ink object", "'ink2", "'inkword", "'polygonShape object"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Newton OS"]
developers: ["Apple"]
first_released: "<=1995"
date_basis: "sourced limit: a discussion of the ink object among Newton programmers"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples", "documentation", "second reader"]
---

# Newton ink and polygon shape

The two kinds of drawings in the notes of Apple's Newton handhelds: what the user wrote or sketched with the pen, called ink, and shapes that the system has tidied up. Neither is a file. They are binary objects inside the frames of the Newton's object store.

## How to recognise it

By the class of the object: `'ink` for ink and `'polygonShape` for shapes. The frame around them has the slot `ink` for the first and `points` for the second.

## Versions and variants

There are three forms of ink, and the function `InkConvert` changes one into the other:

| Name | Use |
|---|---|
| `'ink` | ink that Newton OS 1.x can read |
| `'ink2` | sketches in 2.x |
| `'inkword` | "ink text" in 2.x: handwritten words that flow like typed text |

## What opens it

| Program | What it does |
|---|---|
| Newton OS (closed) | the system itself |

No program for current systems was found.

## Documentation

- [Newton Programmer's Reference, for Newton 2.0](https://web.mit.edu/unna/apple/documentation/developer/ProgrammersReferenceOS2.0.pdf) by Apple (1996): the frames in chapter 16, polygons in chapter 10, strokes and ink in chapter 8
- newton-re: [Ink](https://github.com/dparnell/newton-re/blob/2a6e70fa468d9f208c3701a7ca82701086951c95/docs/ink/README.md), how the bytes of the ink are laid out, worked out from the ROM of the Newton. The project is written with the help of AI
- newton-framework: [InkCompr.c](https://github.com/newtonresearch/newton-framework/blob/e5faa5bb86f6524691e7e219c5c57f0cfb2d1c81/Graphics/InkCompr.c), source of the same part of the system, rebuilt from the ROM by hand. It was not compared for this page

## Samples

None recorded yet.

## Original software

The Notes application of Newton OS, and every program that uses its drawing view. The system is in the ROM of the machines. The UNNA archive has:

- [Newton Toolkit](https://web.mit.edu/unna/apple/development/NTK/), Apple's development system
- [Updates of the system](https://web.mit.edu/unna/apple/software/SystemPatches/)
- [Emulators](https://web.mit.edu/unna/development/emulators/)

None of them was opened for this page.

## Related formats

- [Newton bitmap](../n/newton-bitmap.md), the picture with pixels on the same machines
- [Ink Serialized Format (ISF)](../i/ink-serialized-format.md): pen strokes of Microsoft

## Technical specification

Apple's book gives the frames and the functions that read the objects. It doesn't give the bytes inside either object; for ink they come from newton-re.

**In a note**, a shape and a piece of ink are frames with these slots:

| Slot | Shape | Ink |
|---|---|---|
| `viewStationery` | `'poly` | not listed |
| `viewBounds` | outer rectangle | outer rectangle |
| `points` | object of the class `'polygonShape` | |
| `ink` | | object of the class `'ink` |
| `timeStamp` | | minutes since midnight, 1 January 1904 |

**Shapes.** `PointsToArray` turns the object into a list of numbers and `ArrayToPoints` turns a list back into an object:

| Place in the list | Meaning |
|---|---|
| 1 | Kind of shape |
| 2 | Number of points |
| 3 and on | x and y of each point in turn, measured from the top left corner of the view |

Of the kinds, the book names 4, a closed polygon, 5, an open polygon, and 11, a rectangle. In a closed shape the last point repeats the first. Its example of a rectangle is `[11, 5, 0,0, 0,29, 40,29, 40,0, 0,0]`.

**Ink** is compressed, and holds the points at a precision based on the pixels of the screen. `ExpandInk` unpacks it into a "stroke bundle", a frame with the outer rectangle (`bounds`) and a list with one binary object for each stroke (`strokes`). A program can ask for the points at the precision of the screen or at the finer one of the tablet. Lists of points for strokes give y before x, the other way round from shapes.

**Bytes of the ink**, after [newton-re](https://github.com/dparnell/newton-re/blob/2a6e70fa468d9f208c3701a7ca82701086951c95/docs/ink/README.md). The data is a stream of bits, lowest bit of each byte first. Numbers are packed with a book of code tables: book 1 for writing and book 2 for ink. Book 3 is book 2 with its step. A step of book 1 is worth 2 units of the tablet, a step of books 2 and 3 is worth 8, and 8 units make one pixel. The books themselves are in the ROM.

- The first byte tells the format. If its low 4 bits are 8 and bit 6 or 7 is set, it is the newer one, with a head that names the book and the width of the first coordinates: 0, 8, 12 or 16 bits. Everything else is the older format of `'ink`: book 2 and 9 bits, without a head.
- A *short* stroke has a step in x and in y for each further point, until a code of 7 ends it.
- A *long* stroke is a chain of curves. Each has its end point and four numbers that bend it, and is drawn as 16 even steps.

**The end of an ink word** (`'inkWord`) is 8 bytes that tell how it stands in the text, high bit first:

| Bits | Meaning |
|---|---|
| 10 | width of the word |
| 10 | height above the line of writing |
| 10 | depth below it |
| 2 | size of the pen, less one |
| 10 | height of a small letter |
| 16 | scale, with 8 bits after the point |
| 6 | style: bold, italic, underlined and so on |

## Open questions and notes

- The text below Apple's example of a rectangle names its third point (29, 40). The list itself says 40, 29, which is what a rectangle needs.
- In 1995 a programmer wrote that the ink was "a form of compressed splines", and that Apple hadn't published the format. He was not sure of it himself.
- The bytes of the ink object rest on one description, newton-re.

## Sources

- 1995: [Getting ink information](https://groups.google.com/g/comp.sys.newton.programmer/c/DxXtP310dVY/m/eNvhhWmXEzgJ), comp.sys.newton.programmer
- [Newton Programmer's Reference, for Newton 2.0](https://web.mit.edu/unna/apple/documentation/developer/ProgrammersReferenceOS2.0.pdf)
