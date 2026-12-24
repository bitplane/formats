---
id: diagram-designer
name: "Diagram Designer drawing and template palette"
also_known_as: ["MeeSoft Diagram Designer"]
kinds: ["vector"]
extensions: ["ddd", "ddt"]
mime_types: []
platforms: ["Windows"]
developers: ["Michael Vinther (MeeSoft)"]
first_released: "2003"
date_basis: "sourced: the project's README says that it was started in 2003"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# Diagram Designer drawing and template palette

Diagram Designer is a small free drawing program for flow charts, UML class diagrams, illustrations and slide shows, written by Michael Vinther in Delphi. A `.ddd` file holds a diagram of one or more pages; a `.ddt` file holds a palette of template objects to drag into diagrams. Both are a six byte header followed by a compressed stream.

## How to recognise it

The first four bytes are the number 3 and the text `DDd` for a diagram or `DDt` for a template palette (in hex `03 44 44 64` and `03 44 44 74`). The next two bytes are the version of the file. Everything after byte 6 is compressed.

## Versions and variants

The version number has grown from 1 to at least 28, which came with program version 1.28.4. The program reads all older versions and refuses newer ones. The table below names the version in which a field came in.

| File version | What changed |
|---|---|
| 2 | connection points of pictures and groups |
| 4 | rotation of metafiles |
| 5 | an extra layer for all pages |
| 8 | in texts, `\H` means superscript; before, that was `\U`, which now means underline |
| 9 | line style of connectors |
| 11 | margin of texts |
| 13 | anchors |
| 14, 15 | rounded corners of connector lines and of rectangles |
| 16 | kind of curve |
| 17 | transparency of a whole bitmap |
| 18 | fill colour of connectors |
| 19, 21, 23, 27 | settings of the diagram: shadows, automatic line breaks, character set, label style |
| 20 | second colour for a gradient |
| 22 | rotation of texts |
| 24 | own connection points of rectangles |
| 28 | a curve can be tied to other objects like a line |

## What opens it

| Program | What it does |
|---|---|
| [Diagram Designer](https://meesoft.logicnet.dk/DiagramDesigner/) | the program itself, for Windows; free, with public source code |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DiagramBase.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/DiagramBase.pas), the program's own code for the header, the pages, the layers and the lists of objects
- [TemplateObjects.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/TemplateObjects.pas), the same for template palettes
- [TextObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/TextObject.pas), [ShapeObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/ShapeObject.pas), [LineObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/LineObject.pas), [GroupObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/GroupObject.pas), [PictureObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/PictureObject.pas) and [FlowchartObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/FlowchartObject.pas), the fields of the objects
- [StreamUtils.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Units/StreamUtils.pas) and [Deflate.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Units/Deflate.pas), strings and compression

## Samples

- [Template palettes](https://github.com/meesoft/DiagramDesigner/tree/12188325704b559c211addf82f26183098b0e201/TemplatePalettes) made by users, in the program's repository, about thirty `.ddt` files
- [Line styles.ddd](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/Line%20styles.ddd), a diagram in the same repository

## Original software

- Diagram Designer, from 2003, for Windows 98 and later. Version 1.30.0 is of January 2023, the first one from the public source code.

## Related formats

- [Enhanced Metafile](../e/enhanced-metafile.md) and [Windows Metafile](../w/windows-metafile.md): pictures of this kind can lie inside a diagram.
- [BMP](../b/bmp.md), [PNG](../p/png.md), [GIF](../g/gif.md), [JPEG](../j/jpeg.md) and [PCX](../p/pcx.md) are among the formats that the program imports and exports.

## Technical specification

Numbers are stored with the low byte first. Lengths are in units of 1/64008 inch, so that a millimetre has 2520 units. A new page is 210 by 297 mm. Colours are 32 bit numbers as Windows uses them.

A short string is a 16 bit length and that many bytes; a long string has a 32 bit length. Neither has a zero at the end.

### Header

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 3, the length of the mark |
| 1 | 3 | `DDd` or `DDt` |
| 4 | 2 | file version |
| 6 | | the rest of the file: a plain Deflate stream (RFC 1951) without a zlib or gzip header |

### Diagram

| Size | Meaning |
|---|---|
| short string | name of the default font |
| 4 | size of the font |
| 4 | style of the font |
| 1 | character set of the font (version 23 and later) |
| 1 | objects have shadows (version 19 and later) |
| 1 | automatic line breaks (version 21 and later) |
| 1 | labels of connectors: 0 the line is cut, 1 filled background, 2 text over the line (version 27 and later) |
| 2 | number of pages |
| | the pages |
| | one more layer, drawn on all pages (version 5 and later) |

A page is width (4), height (4), name (short string), number of layers (2) and the layers. A layer is a colour (4, not used, probably -1), the number of objects (2) and the objects.

A template palette has only width (4) and height (4), the number of objects (2) and the objects.

### Objects

Each object starts with a byte for its kind. The classes of the program build on each other, so an object's record is the sum of the blocks named in the table, in this order.

| Kind | Object | Blocks |
|---|---|---|
| 1 | text | base, text |
| 2 | rectangle | base, text, line, fill; corner radius (4, version 15 and later); number of connection points (2, signed, version 24 and later; -1 means the usual ones) and the points |
| 3 | ellipse | base, text, line, fill |
| 4 | straight line | base, text, line, connector |
| 5 | connector line with right angles | base, text, line, connector; corner radius (4, version 14 and later) |
| 6 | bitmap | base, picture; see below |
| 7 | metafile | base, picture; length (4), the metafile, rotation (4, version 4 and later) |
| 8 | group | base; number of objects (2) and the objects; number of connection points (2) and the points (version 2 and later) |
| 9 | polygon | base, text, line, fill; number of points (2) and the points |
| 10 | flow chart symbol | base, text, line, fill; form (4) |
| 11 | curve | base, text, line, connector (version 28 and later); kind of curve (1, version 16 and later); number of points (2) and the points as pairs of 32 bit whole numbers |
| 12 | layer of another page | base, picture; number of the page relative to this one (4), number of the layer (4) |

| Block | Fields |
|---|---|
| base | name (short string); left, top, right and bottom (4 each); anchors (1, version 13 and later) |
| text | text (long string); alignment across and down (1 each, signed); colour (4); margin (4, version 11 and later); rotation in radians (32 bit floating point, version 22 and later) |
| line | width (4), colour (4) |
| fill | colour (4); second colour for a gradient (4, version 20 and later). If the top bit of the second colour is 0, the gradient runs across, else down. |
| connector | mark at the start (2), mark at the end (2), line style (2, version 9 and later), fill colour (4, version 18 and later); then for each of the two ends the number of the object it is tied to (4, -1 for none) and, only if there is one, the number of its connection point (2) |
| picture | number of connection points (2) and the points (version 2 and later) |

Connection points and the corners of polygons are pairs of 64 bit floating point numbers.

The low byte of a line mark is its form: 0 none, 11 stop, 21 circle, 22 ball, 23 diamond, 31 to 33 arrows, 41 double arrow, 51 UML "is a", 52 UML "has a", 61 "many" (all hexadecimal). The high byte is its size. Line styles are 0 solid, 11 and 12 dotted, 21 and 22 short dashes, 31 and 32 long dashes, 41 and 42 dash and dot, 51 two kinds of dashes, 61 outline (hexadecimal). The kinds of curve are 0 Catmull-Rom, 1 the curve of old versions, 2 Bezier, 3 straight pieces.

The forms of flow chart symbols are (hexadecimal) 11 side bars, 21 to 23 rounded, 31 slanted to the right, 32 slanted to the left, 41 and 51 rounded on one side in two ways.

### Bitmap

| Size | Meaning |
|---|---|
| 1 | smooth scaling |
| 1 | 1 if there is a transparency channel |
| 4 | width in pixels |
| 4 | height in pixels |
| 1 | bits per pixel, 8 or 24; with another value the program takes the picture as damaged |
| 768 | only for 8 bits: 256 colours of 3 bytes, blue, green, red |
| | the pixels, from the top row down, rows not padded; 24 bit pixels are blue, green, red |
| | only with a transparency channel: one byte per pixel |
| 1 | transparency of the whole picture (version 17 and later; 255 is opaque) |

### Codes in texts

A backslash and a letter change the way the text goes on: `\B` and `\b` bold on and off, `\I` `\i` italic, `\U` `\u` underlined, `\T` `\t` struck out, `\O` `\o` overlined, `\L` `\l` subscript, `\H` `\h` superscript, `\S` `\s` the Symbol font, `\C` and six hexadecimal digits a colour (red, green, blue), `\"` with a name up to the next `"` another font, `\n` a new line, `\p` the page number, `\c` the number of pages, `\P` the name of the page. Between `\@` and `\@` the text is taken as it is. `\A` starts the target of a link and `\N` a hint; both go to the end of the text. `\\` is a backslash.

## Open questions and notes

- The layout comes from the program's own source code. No sample was opened, and no other reader was found.
- The program can also try to repair damaged files, according to its [version history](https://meesoft.logicnet.dk/DiagramDesigner/VersionHistory.txt).

## Sources

- Date: [README](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/README.md)
- [DiagramBase.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/DiagramBase.pas)
- [TemplateObjects.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/TemplateObjects.pas)
- [TextObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/TextObject.pas)
- [ShapeObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/ShapeObject.pas)
- [LineObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/LineObject.pas)
- [GroupObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/GroupObject.pas)
- [PictureObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/PictureObject.pas)
- [FlowchartObject.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Application/FlowchartObject.pas)
- [StreamUtils.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Units/StreamUtils.pas)
- [Deflate.pas](https://github.com/meesoft/DiagramDesigner/blob/12188325704b559c211addf82f26183098b0e201/Units/Deflate.pas)
