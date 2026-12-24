---
id: cad-vantage-drawing
name: "CAD Vantage drawing"
also_known_as: []
kinds: ["vector"]
extensions: ["dwg"]
mime_types: []
platforms: ["Windows 3.x"]
developers: ["Gamma Software"]
first_released: "~1992"
date_basis: "estimate, with a sourced limit of <=1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cadVantageDrawing"]
opened_by: "closed program only"
status: researched
needs: ["versions"]
---

# CAD Vantage drawing

Drawings from CAD Vantage, a cheap drawing program for Windows 3.1 by Gamma Software. A drawing has lines, arcs, circles, points and text. It uses the extension `.dwg`, but has nothing to do with AutoCAD's format.

## How to recognise it

The file starts with the text `CAD Vantage `. A version number follows. The extension is `.dwg`.

## Versions and variants

The only version seen writes `CAD Vantage 1.00c`.

## What opens it

| Program | What it does |
|---|---|
| CAD Vantage 1.00 (Windows 3.x) | makes and opens them |

No open reader was found.

## Documentation

- `MANUAL.TXT`, the manual that comes with the program, prints the records for its clipboard format under "Clipboard Format". Lines, arcs, circles, points, texts and fonts are the same in the file. The head and the section starts aren't in it

## Samples

- `SAMPLE.DWG` comes with the program
- TrID's definition was made from 4 files

## Original software

- CAD Vantage 1.00 (1992); Windows 16-bit; shareware
- CAD Vantage 1.00, shareware, is on archive.org

## Related formats

- [DWG](../d/dwg-autocad-drawing.md): AutoCAD's format, with the same extension

## Technical specification

From the program's manual, and from the program's own sample and 25 drawings made for this in the program, with known contents. A reader written from this description reads all 26 to the last byte, and gives the 294 records of the 25 drawings as they were listed when they were made.

Numbers have the low byte first, with nothing between them. An int has 2 bytes, a real number 8.

### Head, 102 bytes

| Offset | Contents |
|---|---|
| 0 | `CAD Vantage 1.00c`, filled with spaces to 30 bytes |
| 30 | plot scale: drawing units to an inch of paper |
| 38 | the view: left, bottom, right, top |
| 70 | 32 bytes, 0 in all files |

Then comes int 4, `MAIN`, 0, 0, `l`, and the objects in the order that they were drawn, with no count. Int 5, `FONT`, 0, 0, `l` ends them, and the fonts follow to the end of the file.

### Objects

Each begins with int kind, int 0, a 4-byte colour (red in the lowest byte), x and y.

| Kind | Object | Then |
|---|---|---|
| 1 | line | int line type, width, x and y of the other end |
| 2 | arc | int line type, width, start angle, end angle, radius |
| 6 | circle | int line type, width, radius |
| 7 | point | int shape (1 plus, 2 x, 3 circle, 4 box), size |
| 8 | text | int font, height, angle, angle of the letters, int position, int length with the 0 at its end, text |

Angles are in radians, counter-clockwise from the right. An arc with two equal angles is a full circle. Widths are in drawing units, and 0 is the thinnest line. Line types are 0 solid, 1 dash, 2 dot, 3 dash-dot and 4 dash-dot-dot.

The height of a text is in inches on paper; times the plot scale it is in drawing units. It is Windows' cell height, which is more than the size of the letters. The position is 0 left, 6 centre or 2 right, plus 0 top, 24 baseline or 8 bottom. Font -1 means that none was chosen.

### Fonts, 54 bytes each

Int 13, int number, then a 16-bit Windows LOGFONT. Its name ends with 0; what follows the name is left over.

There are no layers, groups, dimensions or fills.

## Open questions and notes

- What the 32 empty bytes in the head are for.
- Kinds 3 to 5 and 9 to 12 were never seen, and the manual doesn't list them.

## Sources

- Date: [CAD VANTAGE v1.00](https://archive.org/details/CADV100_ZIP) on archive.org gives 1992 for the program
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (CAD Vantage drawing)
- <https://archive.org/details/CADV100_ZIP>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `CAD Vantage drawing`
