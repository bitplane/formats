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
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "documentation", "original software", "second reader"]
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

No program for current systems was found.

## Documentation

- [Newton Programmer's Reference, for Newton 2.0](https://web.mit.edu/unna/apple/documentation/developer/ProgrammersReferenceOS2.0.pdf) by Apple (1996): the frames in chapter 16, polygons in chapter 10, strokes and ink in chapter 8

## Samples

None recorded yet.

## Original software

The Notes application of Newton OS, and every program that uses its drawing view.

## Related formats

- [Newton bitmap](../n/newton-bitmap.md), the picture with pixels on the same machines

## Technical specification

Apple's book gives the frames and the functions that read the objects. It doesn't give the bytes inside either object.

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

## Open questions and notes

- The text below Apple's example of a rectangle names its third point (29, 40). The list itself says 40, 29, which is what a rectangle needs.
- In 1995 a programmer wrote that the ink was "a form of compressed splines", and that Apple hadn't published the format. He was not sure of it himself.
- Projects that rebuild Newton OS from its ROM have worked out the bytes of the ink object. This page doesn't draw on them.

## Sources

- 1995: [Getting ink information](https://groups.google.com/g/comp.sys.newton.programmer/c/DxXtP310dVY/m/eNvhhWmXEzgJ), comp.sys.newton.programmer
- [Newton Programmer's Reference, for Newton 2.0](https://web.mit.edu/unna/apple/documentation/developer/ProgrammersReferenceOS2.0.pdf)
