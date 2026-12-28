---
id: edge-diagrammer
name: "EDGE Diagrammer"
also_known_as: []
kinds: ["vector"]
extensions: ["edg"]
mime_types: []
platforms: ["Windows"]
developers: ["Pacestar Software"]
first_released: "<=1996"
date_basis: "sourced limit: the program is described in a magazine of July 1996. Version 3.00 of the program came out in June 1999, according to its maker; the oldest file seen is of version 3.50"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "second reader"]
---

# EDGE Diagrammer

The drawings of EDGE Diagrammer, a Windows program by Pacestar Software for flowcharts, block diagrams and data flow diagrams. The files are plain text and also describe every symbol that the drawing uses.

## How to recognise it

The first line is `EDGE Diagram File`, the second `Version` and a number such as `3.50`. Lines end with CR LF.

## Versions and variants

- Files of versions 3.50 and 6.14 were compared. The newer one has settings for the size of the sheet and its margins, for blurred shadows and kinds of filling, longer numbers after `Behavior`, and a section for groups
- Version 4.17 of the program, from April 2004, changed the format; older versions give warnings when they open such files, which the maker says can be ignored
- Version 3.50, from October 2000, made the files smaller

## What opens it

| Program | What it does |
|---|---|
| [EDGE Diagrammer](https://www.pacestar.com/edge/index.html) | the original program, for Windows; still sold and updated in 2026 |
| [EDGE Diagram Reader](https://www.pacestar.com/edge/reader.htm) | free program by the same maker that shows and prints the files |
| [EdgeConvert](https://github.com/Iste422FrontRow/FrontRowProj/blob/62625280dc5f67dc8c90e9ea52fe9371d4f79e4d/src/main/java/EdgeFileParser.java) | Java program from a university course; reads only the boxes, attributes and connections of database diagrams and turns them into tables, draws nothing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [EdgeFileParser.java](https://github.com/Iste422FrontRow/FrontRowProj/blob/62625280dc5f67dc8c90e9ea52fe9371d4f79e4d/src/main/java/EdgeFileParser.java), a reader for database diagrams
- [Revision history](https://www.pacestar.com/edge/revision.htm) of the program, with notes on changes to the files
- No description of the format by the maker was found. The layout below was read from example files

## Samples

- [silc_priv1.edg](https://github.com/silc/silc/blob/8e9df94b7ce223a6a332cf0c29a1f78608dd248b/doc/whitepaper/silc_priv1.edg) and [silc_packet.edg](https://github.com/silc/silc/blob/8e9df94b7ce223a6a332cf0c29a1f78608dd248b/doc/whitepaper/silc_packet.edg), version 3.50, from the documents of the SILC protocol, with others in the same folder
- [Courses.edg](https://github.com/wmcbain/java-refactoring-project/blob/c4b8b1c251f2788e9e6534400e15be5def13c297/old-codebase/Courses.edg), version 6.14, a database diagram

## Original software

EDGE Diagrammer. Version 7.58 is dated November 2026.

## Related formats

- [RFFlow](../r/rfflow-diagram.md), [SuperFlow](../s/superflow-diagram.md), [Diagram Designer](../d/diagram-designer.md) and [RAPTOR](../r/raptor-flowchart.md), other formats for flowcharts

## Technical specification

The file is a list of `Name value` lines and of blocks. A block has a type, a name in quotes or a number, and its lines between `{` and `}`. Colours are red, green and blue in decimal, `255,0,0`. Lines that begin with `##` name the sections, always in this order:

| Section | Contents |
|---|---|
| Globals | view, scale, number of sheets, sixteen colours `Color1` to `Color16`, grid, shadow, name of the template; then blocks of hexadecimal digits with the Windows printer settings (`DevMode`, `DevNames`) and what seems to be a small picture (`Preview`), each with its length in bytes |
| Graphics | empty in the files that were read |
| Figure Symbols | `FigureSymbol`: the shapes of the boxes |
| End Symbols | `EndSymbol`: the shapes of the arrow heads |
| Figure Styles | `FigureStyle`: named settings for boxes |
| Connector Styles | `ConnectorStyle`: named settings for lines |
| Figures & Connectors | `Figure` and `Connector`: the drawing itself |
| Staples | empty in the files that were read |
| Groups | in the newer file only, and empty there |

### Shapes

A shape is drawn in a square of 1000 by 1000 units, which is stretched to the box. `Fill` and `Outline` list what to draw, `MiniOutline` is a simpler outline that some shapes have, `TextBox` gives the place of the text, and `Hot` a polygon around the shape.

| Command | Values |
|---|---|
| `Rect`, `Ellipse` | left,top,right,bottom |
| `Line` | two points |
| `Arc` | left,top,right,bottom of an ellipse, then two points |
| `Polygon`, `Polyline` | number of points, then the points |

A long line is broken with `-` at its end. Many numbers have a `>` or `<` in front, always `>` for the smaller ones near the left or top and `<` for those near the right or bottom. The rounded box suggests that such distances keep their size when the box is stretched, but this is not described anywhere.

### Boxes and lines

A `Figure` has a number, the name of its `Style` and its `Symbol`, the `Text`, the `Bounds` (left,top,right,bottom), colours for border, filling and text, the width of the border and the font. A new line in the text is written `\line`.

A `Connector` has a number, a `Style`, the numbers of the two figures that it joins (`Figure1`, `Figure2`), its two end points, and the name of the arrow head at each end (`End1`, `End2`; `null` for none) with its length.

`TextFormat` and `Behavior` are hexadecimal numbers whose bits have not been explained.

## Open questions and notes

- The unit of the coordinates is not known. The settings of the newer file have a sheet of 2176 by 2816, which would be 8.5 by 11 inches at 256 to the inch
- The layout of the `Preview` picture was not worked out

## Sources

- First lines: [TrID](https://mark0.net/soft-trid-deflist-e.html)
- [EdgeFileParser.java](https://github.com/Iste422FrontRow/FrontRowProj/blob/62625280dc5f67dc8c90e9ea52fe9371d4f79e4d/src/main/java/EdgeFileParser.java)
- [Revision history](https://www.pacestar.com/edge/revision.htm)
- [Amatérské Radio 7/1996: EDGE Diagrammer (in Czech)](https://archive.org/details/amaterske_radio_1996)
