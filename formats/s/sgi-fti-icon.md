---
id: sgi-fti-icon
name: "SGI file type icon"
also_known_as: ["FTI", "IRIX desktop icon", "Icon Description Language"]
kinds: ["icon or cursor"]
extensions: ["fti"]
mime_types: []
platforms: ["Silicon Graphics (IRIX)"]
developers: ["Silicon Graphics"]
first_released: "<=1994"
date_basis: "sourced limit: copyright of the manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# SGI file type icon

The icons of files and programs on the desktop of Silicon Graphics workstations. An icon is a text file with drawing commands for lines and polygons, in a language that is a small part of C, so it can be shown at any size. SGI's program IconSmith draws them. The same commands can stand directly in the desktop's file typing rules (`.ftr`).

## How to recognise it

A text file with commands such as `color(iconcolor);`, `bgnoutlinepolygon();` and `vertex(18.00, 26.00);`. Lines that start with `#` are notes. There is no fixed start.

## Versions and variants

A finished icon is put together from several files: a general shape for the open and one for the closed state, and a badge on top that is the program's own.

## What opens it

| Program | What it does |
|---|---|
| [FLTK](https://github.com/fltk/fltk) | this library loads the files as icons for its file list; it knows only part of the commands |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [The Icon Description Language](https://www.tech-pubs.net/sgi_developer/books/007-2006-130/apd.html), appendix D of SGI's IRIX Interactive Desktop Integration Guide
- [Using IconSmith](https://www.tech-pubs.net/sgi_developer/books/007-2006-130/ch12.html) and [File Typing Rules](https://www.tech-pubs.net/sgi_developer/books/007-2006-130/ch13.html) in the same guide
- [Indigo Magic Desktop Integration Guide](https://www.infania.net/misc1/sgi_techpubs/techpubs/007-2006-080.pdf), the edition of 1994
- [Fl_File_Icon2.cxx](https://github.com/fltk/fltk/blob/930b0002dac965befed3709d8172f00e59f91dfd/src/Fl_File_Icon2.cxx), FLTK's reader

## Samples

- [inventor.open.fti](https://github.com/aumuell/open-inventor/blob/0813fbbc2e778d31c66325c8561404d26c659c52/lib/inventor.open.fti) in the source of Open Inventor

## Original software

- IconSmith, by Silicon Graphics, part of IRIX. It can also take in parts of other icons.

## Related formats

None known.

## Technical specification

**Text.** Commands have the form `name(values);`. FLTK takes them one after another, and skips white space and the lines that start with `#`.

**Coordinates.** x goes to the right and y goes up. The example under Samples stays between 0 and 100; FLTK multiplies the values by 100 and rounds them.

**Commands for shapes**

| Start | End | Shape |
|---|---|---|
| `bgnpoint()` | `endpoint()` | single points |
| `bgnline()` | `endline()` | line |
| `bgnclosedline()` | `endclosedline()` | closed line, not filled |
| `bgnpolygon()` | `endpolygon()` | filled polygon |
| `bgnoutlinepolygon()` | `endoutlinepolygon(color)` | filled polygon with an outline in the given colour |

Between the two stand the corners, `vertex(x, y)`. `color(n)` sets the colour for lines and fillings. IconSmith allows at most 255 corners in one polygon.

**Other commands**

| Command | Meaning |
|---|---|
| `move(x, y)`, `draw(x, y)` | go to a point; draw a line to a point |
| `pmv(x, y)`, `pdr(x, y)`, `pclos()` | start a filled polygon, add a side, close and fill it |
| `bclos(color)` | like `pclos`, with this colour for the outline |
| `arc(x, y, r, start, end)`, `arcf(...)` | arc, and filled arc; angles in tenths of a degree |
| `include("path")` | take in another icon file |
| `if`, `else`, `for` | as in C |
| `print(...)` | writes a value or a text, for finding faults |

**Conditions.** The desktop sets the values `opened`, `located`, `selected`, `current` and `disabled`, so that an icon can look different in each state. Any other variable can be used without declaring it. All numbers are floating point. The operators are those of C, but not the short ones like `++`.

**Colours.** `iconcolor`, `outlinecolor` and `shadowcolor` change with the state of the icon; the icon colour is white and turns yellow when the icon is selected. The numbers 0 to 15 are the first entries of the colour map of IRIS computers. IconSmith also offers 128 fill colours that mix two of these. FLTK takes a negative number as such a mixture: without its sign, the value divided by 16 is one colour and the remainder the other.

## Open questions and notes

- SGI advised against writing icons by hand. In 1990 a user asked for a drawing program, because the manual only told how to do it by hand ([posting in comp.sys.sgi](https://ftp.math.utah.edu/pub/mirrors/www.tuhs.org/Unix_Usenet/comp.sys.sgi/1990-March/003523.html)).
- The guide describes the language but not how a negative colour number works; that comes from FLTK only.
- [FTI1 images](../f/fti1-image.md) have the same ending and are something else.

## Sources

- Date: [Indigo Magic Desktop Integration Guide](https://www.infania.net/misc1/sgi_techpubs/techpubs/007-2006-080.pdf), copyright 1994
- [The Icon Description Language](https://www.tech-pubs.net/sgi_developer/books/007-2006-130/apd.html)
- [Using IconSmith](https://www.tech-pubs.net/sgi_developer/books/007-2006-130/ch12.html)
- [File Typing Rules](https://www.tech-pubs.net/sgi_developer/books/007-2006-130/ch13.html)
- [Fl_File_Icon2.cxx](https://github.com/fltk/fltk/blob/930b0002dac965befed3709d8172f00e59f91dfd/src/Fl_File_Icon2.cxx)
