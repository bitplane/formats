---
id: keycad-drawing
name: "KeyCAD drawing"
also_known_as: ["KEY"]
kinds: ["vector"]
extensions: ["key", "sym"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["SoftKey"]
first_released: "1993"
date_basis: "sourced"
registry_ids:
  just_solve: "KeyCAD"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["specification", "samples"]
---

# KeyCAD drawing

Drawings and symbols from KeyCAD, a cheap computer-aided design program that SoftKey sold for Windows and Macintosh. The kinds with the extensions [`.kcf`](../k/keycad-complete.md) and [`.kcw`](../k/keycad-deluxe.md) are other formats of the same family.

## How to recognise it

| First bytes | Version |
|---|---|
| `00 00 00 64` | 1 |
| `00 00 00 96` | 2 |

`.key` files seem to end with `01 90`. On a Macintosh the file type is `KEYS`.

## Versions and variants

Version 1 is the same on Windows and Macintosh. Version 2 for Windows is different but keeps the extension. Version 3 for Windows changed to `.kcw`.

## What opens it

No open reader was found.

## Documentation

- [ArchiveTeam wiki: KeyCAD](https://fileformats.archiveteam.org/wiki/KeyCAD)

## Samples

- [KeyCAD 1.5 for the Macintosh on DiscMaster](https://discmaster.textfiles.com/browse/34904/HolyGrail%205.zip/HolyGrail%205/Grafx%3AQT%3A3D/KeyCAD%201.5.sit/KeyCAD%201.5/KeyCAD%201.5/KeyCAD%20Macintosh%20Installer/KeyCAD%20Macintosh%20Installer): three drawings in the folder `Examples`. The other folders hold symbols, which are PICT and MacDraw II files

## Original software

- [KeyCAD 1.5 for the Macintosh](https://discmaster.textfiles.com/browse/34904/HolyGrail%205.zip/HolyGrail%205/Grafx%3AQT%3A3D/KeyCAD%201.5.sit/KeyCAD%201.5/KeyCAD%201.5/KeyCAD%20Macintosh%20Installer/KeyCAD%20Macintosh%20Installer), an unpacked installer
- [KeyCAD Complete 1.0.3](https://archive.org/details/key-cad-mac) for the Macintosh, one floppy disk; the installer is of March 1994
- [KeyCAD Complete 1.0 for Windows](https://archive.org/details/key-cad-complete-1), one floppy disk, 1994
- [KeyCAD Complete 1.5](https://archive.org/details/softkey-key-cadcomplete-mac-win-1997) for Macintosh and Windows, a CD of 1997. The Windows files, in the folder `KYCADWIN`, are packed
- [KeyCAD Deluxe 3.0](https://archive.org/details/KEYCADD3) for Windows, 1998
- [KeyCAD at WinWorld](https://winworldpc.com/product/keycad/30-for-windows), version 3 for Windows (from dexvert's list)

## Related formats

- [KeyCAD Complete](../k/keycad-complete.md)
- [KeyCAD Deluxe](../k/keycad-deluxe.md)

## Technical specification

No description was found. This was worked out from the three example drawings of version 1.5 for the Macintosh: a camera, an office and a plot plan. All 930 objects in them read to the end, and the pictures look right. Version 2 was not seen.

The high byte comes first. y points down. Fields are not aligned, since a point has 29 bytes.

The file starts with `00 00 00 64`, then settings and the text `Untitled`. The objects start at 0x1A8 in all three files. Each starts with a u16:

| Value | What follows |
|---|---|
| 200 | an object |
| 300 | the place of the number of a dimension: as an object, with four corners, then 17 bytes that were not worked out |
| 301 | 12 bytes, after a dimension; not worked out |
| 400 | the end. Two of the three files go on after it with what is left of an older, longer version; ignore it |

**Object**, after the 200:

| Size | Meaning |
|---|---|
| 2 | kind: 1 rectangle, 2 circle or ellipse, 3 polygon, 5 arc or curve, 6 line, 101 to 103 dimensions, 200 text |
| 1 | 1 for a closed shape |
| 1 | 1 |
| 6 | 0 |
| 4 | f32 width of the line |
| 2 | 6 |
| 2 | not known; 0, 5, 6 or 0x50. Probably a line style or a pattern, since dashed lines have 6 |
| 2 | 0 |
| 2 | u16 number of points |
| 29 each | the points |

**Point:**

| Size | Meaning |
|---|---|
| 2 | 1 a point of the shape; 3 the middle point of a rounded corner; 2 a point used to build the corner, not to be drawn |
| 2 | 1 |
| 1 | 0 |
| 4, 4 | f32 x, y: direction in which the curve arrives |
| 4, 4 | f32 x, y: the point |
| 4, 4 | f32 x, y: direction in which it leaves |

All shapes are made of these, circles too. The directions are the tangents of a cubic curve. For a Bézier curve, put the first control point a third of the leaving direction after the first point, and the second a third of the arriving direction before the next point. The 27 circles in the samples come out round to 0.03% this way.

**Text** has four points for its frame, then:

| Size | Meaning |
|---|---|
| 4 | u32 number of letters |
| | the letters, in the Macintosh character set, with `0D` between lines |
| 4 | u32 size of the styles |
| | styles, as the [Macintosh's text editor](https://developer.apple.com/library/archive/documentation/mac/pdf/Text.pdf) keeps them: u16 number of pieces, then 20 bytes for each: u32 first letter, u16 line height, u16 height above the base line, u16 font, u8 style and a spare byte, u16 size, and three u16 for red, green and blue |
| 2 | 0 or 1, not known |

A dimension of kind 101 (across) or 102 (up) has four points. The first and the last are the places it measures, and the two between them are the ends of its line. Kind 103 was seen once and also has four points. The number isn't in the file; in one drawing it is a text of its own.

No layers or symbols were seen. The symbols that come with the Macintosh version aren't in this format: they are PICT and MacDraw II files.

## Open questions and notes

- Version 2, layers, and the settings before 0x1A8 are open.

## Sources

- Date: <https://fileformats.archiveteam.org/wiki/KeyCAD> (1993)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `KeyCAD drawing (v1.x)` (389 files)
