---
id: qcad-cxf
name: "QCad font (CXF)"
also_known_as: []
kinds: ["vector"]
extensions: ["cxf"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["RibbonSoft"]
first_released: ""
date_basis: "no source"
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

# QCad font (CXF)

Fonts for drawings in QCad, a CAD program by RibbonSoft. The letters are lines and arcs without filling, as a plotter would draw them. The file is plain text. LibreCAD, which began as a copy of QCad, reads the fonts too and has a [newer format](../l/librecad-lff.md) of its own.

## How to recognise it

The first line begins with `# Format:`, as TrID's definition says. Letters begin with a character number in brackets, and their lines with `L ` or `A `. In an LFF font they begin with numbers.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [LibreCAD](https://librecad.org/) (Windows, macOS, Linux) | reads the fonts |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LibreCAD: `rs_font.cpp`](https://github.com/LibreCAD/LibreCAD/blob/947d616173b6f0d674a72ba9c51b9f079083fdfa/librecad/src/lib/engine/document/fonts/rs_font.cpp), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [LibreCAD font (LFF)](../l/librecad-lff.md): the format that followed in LibreCAD

## Technical specification

From LibreCAD's source.

**Head.** Lines that begin with `#` have a name, a colon and a value: `LetterSpacing`, `WordSpacing`, `LineSpacingFactor`, `Name`, `Author` and `Encoding`.

**Letter.** It begins with its Unicode number in brackets, four digits in hex. LibreCAD also takes the letter itself in brackets, in UTF-8, as older versions wrote it. The lines after it draw the letter, up to the next empty line:

| Line | Meaning |
|---|---|
| `L x1,y1,x2,y2` | a line between two points |
| `A x,y,r,a1,a2` | an arc: centre, radius, first and last angle in degrees |
| `AR x,y,r,a1,a2` | the same, drawn the other way round |

## Open questions and notes

- TrID's list has other formats with this ending: the Color Exchange Format of X-Rite, and vector maps.

## Sources

- Date: no source
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [Wikipedia: QCAD](https://en.wikipedia.org/wiki/QCAD)
- [LibreCAD: `rs_font.cpp`](https://github.com/LibreCAD/LibreCAD/blob/947d616173b6f0d674a72ba9c51b9f079083fdfa/librecad/src/lib/engine/document/fonts/rs_font.cpp)
