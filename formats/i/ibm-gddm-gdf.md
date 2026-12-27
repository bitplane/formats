---
id: ibm-gddm-gdf
name: "IBM GDDM Graphics Data Format"
also_known_as: ["GDF", "ADMGDF"]
kinds: ["vector"]
extensions: ["admgdf"]
mime_types: []
platforms: ["IBM mainframe"]
developers: ["IBM"]
first_released: "<=1986"
date_basis: "sourced limit: the date of the oldest description"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "samples", "versions", "original software"]
---

# IBM GDDM Graphics Data Format

Line drawings of GDDM, IBM's graphics program for mainframes. A picture is a list of short binary orders for lines, arcs, areas, text and small bitmaps. IBM's exchange format PIF uses the same orders.

## How to recognise it

A saved picture is a set of records, usually 400 bytes long, with `ADMGDF` in EBCDIC in columns 9 to 14 of each. A bare list of orders usually starts with a comment order, `01`, that gives the kind of coordinates and the size of the picture.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Whole numbers | Coordinates of 1 or 2 bytes, cut at the edge of the device | GDDM manual |
| Floating point | IBM's 4-byte numbers; keeps the drawing as the program made it | GDDM manual |
| PIF | Has its own page: [IBM Picture Interchange Format](../i/ibm-picture-interchange-format-pif.md) | GDDM manual |

## What opens it

| Program | What it does |
|---|---|
| GDDM | the original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GDDM Base Programming Reference, volume 2](https://archive.org/details/bitsavers_ibm370GDDMogrammingReferenceVolume2Sep1988_22701269), SC33-0332-1, September 1988, IBM: chapter 9 and appendix D describe every order.
- [GDDM Application Programming Guide, volume 1](https://archive.org/details/bitsavers_ibm370GDDMationProgrammingGuideVolume1Sep1986_44671250), SC33-0337-0, September 1986, IBM: chapter 13 introduces the format, with examples

## Samples

None recorded yet.

## Original software

GDDM, a program that IBM sold for its mainframes. No copy was found.

## Related formats

- [IBM Picture Interchange Format](../i/ibm-picture-interchange-format-pif.md), the same orders for exchange with personal computers.
- [GOCA (IBM MO:DCA graphics object)](../g/goca-ibm-mo-dca-graphics-object.md) and [Presentation Manager Metafile](../p/presentation-manager-metafile.md), other IBM formats for drawings made of orders.
- [Mink GDF picture](../m/mink-gdf.md) shares the ending `.gdf` and nothing else.

## Technical specification

**Orders.** A normal order is a code of one byte, a length of one byte, and that many bytes. A short order has only the code and one byte. It is short when the first hexadecimal digit of the code is below 8 and the second is 8 or more. Zero bytes between orders are allowed.

**Coordinates** are signed whole numbers of 1 or 2 bytes, high byte first, or IBM floating point numbers of 4 bytes. One kind holds for the whole picture.

**Drawing orders** exist twice. If the bit with the value 40 (hexadecimal) is set, the order starts with its first point. If not, the drawing goes on from the current position.

| Code | Order |
| --- | --- |
| C1, 81 | lines through a list of points |
| C2, 82 | markers |
| C3, 83 | text, in EBCDIC |
| C5, 85 | curve (fillet) along a list of points |
| C6, 86 | arc through three points |
| C7, 87 | full circle or ellipse: centre, and a factor for its size with 8 bits before and 8 bits after the point |
| D1, 91 | bitmap, start |
| 92 | bitmap, one row |
| 93 | bitmap, end |
| E1, A1 | lines given by steps, one signed byte for x and one for y |
| 68 | start of a filled area: 80 without, C0 with its outline; 00 ends it |
| 60 | end of a filled area, as GDDM itself writes it |

**Attribute orders** set how things look. The main codes are:

| Code | Sets |
| --- | --- |
| 0A, 26 | colour, in one byte or two |
| 0C, 0D | how foreground and background mix with what is there |
| 11, 19 | line width |
| 18 | kind of line |
| 21 | current position |
| 22 | shape of arcs |
| 24, 27 | transformation, window |
| 28 | fill pattern |
| 29, 37, 41 | marker: kind, box, size |
| 33 to 36, 38, 39, 3A | text: box, angle, slant, distance, character set, precision, direction |
| 43 | number for picking the object |

With the bit 40 the old value is saved first, and `3F` brings it back. The pattern, the character box and the picking number are exceptions: they are saved and set by 09, 03 and 23.

**Structure.** 70 starts a segment and 71 ends it. 07 calls another segment. 04, 53, 72 and 73 set its properties. 3E ends the settings at its start. 01 is a comment and 02 a control for one kind of program.

**Colours:** 0 standard, 1 blue, 2 red, 3 magenta, 4 green, 5 turquoise, 6 yellow, 7 neutral (white on a screen, black on paper), 8 background.

**Arcs.** Order 22 has four numbers P, Q, R, S. A point (x, y) of a circle becomes (Px + Ry, Sx + Qy).

**Bitmap.** Order 91 has a format (0), the width and the height in dots, two bytes each, and perhaps the size to draw it in coordinates. D1 has the place before that. Each 92 is one row with one bit for each dot, and 1 is drawn. For example, a bitmap of 9 × 4 dots starts with `91 06 0000 0009 0004`, and its first row is `92 02 FF80`.

**Start of the list.** By habit the first order is a comment. It holds the kind of coordinates in two bytes (2 or 4, the length of a number), then the lowest x, highest x, lowest y and highest y. Control orders (02) then give the edge of the picture and the starting values.

## Open questions and notes

- The tables leave out the control orders, the details of segments and a few attributes, which the manual has in full.
- For the kind of coordinates 4 the manual's table says "4-byte integer", while its text knows only floating point numbers of that length.
- Programs got the orders from GDDM and stored them in files of their own. Such files don't have the `ADMGDF` records.
- A search of public code found no reader for GDF. One reader for the related PIF exists.

## Sources

- Date, as a limit: the programming guide of September 1986 (linked above). Saving came with version 1, release 4, as both manuals say.
- [GDDM Base Programming Reference, volume 2](https://archive.org/details/bitsavers_ibm370GDDMogrammingReferenceVolume2Sep1988_22701269)
