---
id: graphic-works-vector-drawing
name: "Graphic Works vector drawing (Data Becker)"
also_known_as: []
kinds: ["vector"]
extensions: ["dvg", "klb"]
mime_types: []
platforms: ["Windows"]
developers: ["Data Becker"]
first_released: "<=1993"
date_basis: "sourced limit: the oldest drawing on the CD"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["graphicWorksVectorDrawing"]
opened_by: "nothing found"
status: researched
needs: ["specification", "reverse engineering"]
---

# Graphic Works vector drawing (Data Becker)

Drawings from GraphicWorks, a program by the German publisher Data Becker for plans and drawings under Windows 3.1 and 95.

## How to recognise it

Extension `.dvg`. Files begin with `"GraphicWorks ` and a version, with a dot at offset 15 (TrID, from 6 files).

The first line is `"GraphicWorks 2.0 DVG"` in 24 of 26 drawings that were opened. The others have `"GraphicWorks DVG"` and `"WinDesign VEKTOR GRAFIK"`.

## Versions and variants

The program has more kinds of files. Their beginnings were read in one file of each kind, except `.klb`:

| Ending | Holds | Begins with |
|---|---|---|
| `.klb` | a clipboard (Klemmbrett) saved with its contents, by the manual | no file was found |
| `.sym` | a symbol | `"DESIGN SYMBOL"` |
| `.gsm` | patterns for hatching | `GraphicWorks Schraffurmuster` |
| `.dzs` | a font drawn with lines | `"WINDOWS STROKEFONT"` |
| `.pal` | a palette | `DESIGN-PALETTE` |
| `.psq` | a macro as text | |
| `.mak` | a compiled macro | `GraphicWorks Makro` |

## What opens it

| Program | What it does |
|---|---|
| GraphicWorks (Windows, closed) | the program itself |

No open reader was found.

## Documentation

- The manual, in German, is on the CD named below, as `HANDBUCH/HANDBUCH.DOC`. It tells what the endings are for, but not how the files are built

## Samples

- [GraphicWorks 3.0](https://archive.org/details/GraphicWorks_3.0_Data_Beckers_Goldene_Serie) at the Internet Archive has 174 drawings and over 2,000 symbols on the CD

## Original software

- [GraphicWorks 3.0 for Windows](https://archive.org/details/GraphicWorks_3.0_Data_Beckers_Goldene_Serie) (Data Becker, 1996), the CD at the Internet Archive

## Related formats

None recorded yet.

## Technical specification

Only the beginning was worked out, from 26 drawings on the CD of version 3.0. It is text, one value in a line, with CR and LF:

1. the mark, in quotation marks;
2. a date in quotation marks, such as `"01.07.94"`. Many drawings have the same date, so it is probably that of the program;
3. in version 2.0, the number of fonts of the drawing, and then their names, such as `"STANDARD.DZS"`;
4. more numbers. One text among them is the unit, such as `" cm"`.

Binary data follows the text. It was not worked out.

## Open questions and notes

- What the numbers mean, and how the shapes are stored, is open.
- No clipboard file (`.klb`) was found on the CD.

## Sources

- Date: [GraphicWorks 3.0](https://archive.org/details/GraphicWorks_3.0_Data_Beckers_Goldene_Serie), whose oldest drawing, `SCHALT.DVG`, is of 27 February 1993. The manual and the drawings on this CD were read
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (GraphicWorks Vector Drawing)
