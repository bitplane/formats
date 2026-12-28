---
id: visual-cadd-drawing-and-symbol
name: "Visual CADD drawing and symbol"
also_known_as: []
kinds: ["vector"]
extensions: ["vcd", "vcs"]
mime_types: []
platforms: ["Windows"]
developers: ["Numera Software"]
first_released: "1994"
date_basis: "sourced: WinWorld dates version 1.0 to 1994"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["visualCADDDrawing"]
opened_by: "original software"
status: researched
needs: ["versions"]
---

# Visual CADD drawing and symbol

Drawings (`.vcd`) and symbols (`.vcs`) from Visual CADD, a drawing program for Windows by Numera Software.

## How to recognise it

Drawings from version 1 start with `50 00 00 00 70 00 00 00 70 00 00 00` and have the text ` CADD Drawing V` at byte 86. Symbols start with `02 00 3A 00 00 00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Visual CADD | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Visual CADD: Reference Manual](https://archive.org/details/bwb_S0-EDN-966) (1994). It was not opened for this page

## Samples

- 5 drawings on [DiscMaster](https://discmaster.textfiles.com/search?format=visualCADDDrawing), dated 1995

## Original software

- Visual CADD 1.0 (1994), and the upgrades to 1.1 (1994) and 1.2 (1995), for Windows 3.1, [at WinWorld](https://winworldpc.com/product/visual-cadd). None of them was opened for this page.

## Related formats

- [Generic CADD](../g/generic-cadd.md): an older drawing program

## Technical specification

No description of the bytes was found. This was worked out from five example drawings of version 1.2, dated 1995; the program was neither run nor taken apart. In all five the settings, the symbols and the 9,700 or so objects can be read record by record to the last byte, and the drawings look right: a fireplace, a section through a house, air ducts, a shop and the four sides of a house. Symbol files (`.vcs`) were not seen.

Numbers have the low byte first. x points right and y up. Coordinates are 8-byte floats. Angles are in radians.

### Order of the file

The head has 112 bytes. At 80 is the version, `1.2`, written over the text ` CADD Drawing V`. u32 values from 4 on give the place of each part:

| Offset | Meaning |
|---|---|
| 8 | settings |
| 16 | symbols |
| 20 | names of the layers |
| 24 | objects |
| 28 | end of the file |

The settings are properties, as described below.

A symbol has a name in 33 bytes, u32 number of objects, and the objects.

The part with the layers starts with u16 512. Each layer has two u16 that are 0 or 1, u16 length and the name. The line types follow, but were not worked out.

### Objects

| Offset | Meaning |
|---|---|
| 0 | u16 type |
| 2 | u16 length, without these 6 bytes |
| 4 | u16 version of this type, 1 or 2 |
| 6 | u16 number of points |
| 8 | x, y of each point |
| next | u16 number of properties, then the properties |
| next | u16 0 |

| Type | Object | Points |
|---|---|---|
| 1 | line | both ends |
| 2 | arc | start, a point on it, end |
| 3 | circle | centre, and a point on it |
| 5 | Bézier curve | 4 |
| 6 | point | 1 |
| 7 | symbol | its place |
| 8 | text | 1 |
| 9 | dimension | the two measured points, the dimension line, the text |
| 13 | area | none; see below |
| 17 | row of Bézier curves | 4, and 3 more for each further curve |
| 19 | box | 4, probably filled |
| 21 | text with a pointer | 3 |

An area has u16 1, u16 kind, u16 number of objects, and then whole objects, which make its outline. Properties follow. Kind 1 is filled, kind 2 is hatched.

### Properties

A property has u16 number, u16 length, u16 version, then `AA AA`, u16 length of the numbers, the numbers, and sometimes a text. The same numbers are used in the settings for the values of new objects, so the settings are a list of defaults.

| Number | Meaning |
|---|---|
| 2 | text style: 4 bytes, height, width as a part of the height, angle, a third number, u16 weight, two bytes, name of the font. The text comes after the numbers, as u16 length and letters. In some there is a u16 1 before the length |
| 3 to 8, 12 | style of dimensions and pointers |
| 9 | symbol: name in 33 bytes, angle, scale in x and in y, u32 number of the symbol |
| 10 | hatch pattern, with its name |
| 33 | u16 colour, u16 layer, u16 line type, u16 width |

A dimension keeps its points and its style. The lines and arrows are not in the file.

## Open questions and notes

- Only drawings of version 1.2 were studied. Not known: the line types, most values in the settings, and what kind 2 of areas stores for its pattern.

## Sources

- Date: [Visual CADD](https://winworldpc.com/product/visual-cadd), WinWorld
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (Visual CADD Symbol)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
