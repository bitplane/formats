---
id: librecad-lff
name: "LibreCAD font (LFF)"
also_known_as: ["LibreCAD Font"]
kinds: ["vector"]
extensions: ["lff"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["LibreCAD"]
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
needs: ["date"]
---

# LibreCAD font (LFF)

Fonts for drawings in LibreCAD, a free CAD program. The letters are lines and arcs without filling, as a plotter would draw them. The file is plain text. It took the place of the [CXF fonts](../q/qcad-cxf.md) of QCad, because of a problem with the rights to those.

## How to recognise it

The first line begins with `# Format:` and names `LibreCAD Font 1`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [LibreCAD](https://librecad.org/) (Windows, macOS, Linux) | uses the fonts in drawings, and can load a font file as a drawing |
| [SolveSpace](https://solvespace.com/) | uses LFF fonts too, says Wikipedia |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LibreCAD: `rs_font.cpp`](https://github.com/LibreCAD/LibreCAD/blob/947d616173b6f0d674a72ba9c51b9f079083fdfa/librecad/src/lib/engine/document/fonts/rs_font.cpp), the program's reader
- [LibreCAD: `romansi.lff`](https://github.com/LibreCAD/LibreCAD/blob/947d616173b6f0d674a72ba9c51b9f079083fdfa/librecad/support/fonts/romansi.lff), a font
- [LibreCAD: `rs_polyline.cpp`](https://github.com/LibreCAD/LibreCAD/blob/947d616173b6f0d674a72ba9c51b9f079083fdfa/librecad/src/lib/engine/document/entities/rs_polyline.cpp), for the arcs
- [Wikipedia: LibreCAD](https://en.wikipedia.org/wiki/LibreCAD), on the history of the fonts

## Samples

- [LibreCAD: `romansi.lff`](https://github.com/LibreCAD/LibreCAD/blob/947d616173b6f0d674a72ba9c51b9f079083fdfa/librecad/support/fonts/romansi.lff), and more in the same folder

## Original software

- [LibreCAD](https://librecad.org/) (free software)

## Related formats

- [QCad font (CXF)](../q/qcad-cxf.md): the older format. LibreCAD still reads it
- [Hershey font](../h/hershey-font.md): the source of some of the letters

## Technical specification

From LibreCAD's source. The text is UTF-8.

**Head.** Lines that begin with `#` have a name, a colon and a value. LibreCAD uses these, with big or small letters:

| Name | Meaning |
|---|---|
| `LetterSpacing` | space between letters |
| `WordSpacing` | width of a space |
| `LineSpacingFactor` | distance of lines |
| `Name`, `Author`, `License`, `Created` | text |
| `Encoding` | encoding of the text |

Other names, such as `Format`, `Creator` and `Version`, are passed over.

**Letter.** It begins with its Unicode number in brackets, in hex, such as `[0041] A`. The lines after it draw the letter, up to the next empty line:

- Points, such as `0,0;3,9;6,0`: a line from point to point. x and y are divided by a comma, points by a semicolon. A missing y is 0.
- A third part with the letter `A`, such as `6,0,A0.5`: the way to this point is an arc. The number is the bulge, as in a DXF file: the tangent of a quarter of the angle, below 0 for an arc that turns clockwise.
- `C` and a Unicode number in hex, such as `C0041`: draws that letter here too. An accented letter can be made this way.

If a letter comes twice, the first one counts.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [LibreCAD: `rs_font.cpp`](https://github.com/LibreCAD/LibreCAD/blob/947d616173b6f0d674a72ba9c51b9f079083fdfa/librecad/src/lib/engine/document/fonts/rs_font.cpp)
- [LibreCAD: `romansi.lff`](https://github.com/LibreCAD/LibreCAD/blob/947d616173b6f0d674a72ba9c51b9f079083fdfa/librecad/support/fonts/romansi.lff)
- [LibreCAD: `rs_polyline.cpp`](https://github.com/LibreCAD/LibreCAD/blob/947d616173b6f0d674a72ba9c51b9f079083fdfa/librecad/src/lib/engine/document/entities/rs_polyline.cpp)
- [Wikipedia: LibreCAD](https://en.wikipedia.org/wiki/LibreCAD)
