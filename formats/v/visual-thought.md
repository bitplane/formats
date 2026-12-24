---
id: visual-thought
name: "Visual Thought"
also_known_as: []
kinds: ["vector"]
extensions: ["vthought"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Confluent, Inc."]
first_released: "<=1996"
date_basis: "a catalogue entry of September 1996 lists version 1.1"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "software that opens it", "second reader"]
---

# Visual Thought

Drawing of Visual Thought, a program for diagrams and flowcharts by Confluent of San Francisco. It ran on Unix workstations and Windows. The file is text in nested brackets that can be read without help.

## How to recognise it

Text that begins with `; Visual Thought 1.0`. In the example seen a longer comment had been added above that line. Then `(header (program "vthought")` follows.

## Versions and variants

A file of version 1.4 of the program from the year 2000 still begins with `; Visual Thought 1.0`. So that number is probably the version of the format.

## What opens it

No program for current systems was found.

## Documentation

- [Visual Thought](https://www.chapelhill.homeip.net/horton/CiTR/old/rds/entries/22.html), an entry of a catalogue of tools from September 1996.
- [old_imr_class.vthought](https://github.com/eclipse-ee4j/orb/blob/37578cbc347bb7f63f07b5fa36dc614397c865f9/www/design/SAF/old_imr_class.vthought), a class diagram. The section below was read from it.

## Samples

- [Eclipse ORB](https://github.com/eclipse-ee4j/orb/blob/37578cbc347bb7f63f07b5fa36dc614397c865f9/www/design/SAF/old_imr_class.vthought), one class diagram.

## Original software

Visual Thought (Confluent).

## Related formats

None known.

## Technical specification

The file is one list after another in round brackets. The first word names a list, and values or further lists follow. `T` and `F` mean yes and no, texts stand in quotes, and a semicolon begins a comment.

| List | Holds |
|---|---|
| `header` | `program`, `version`, `buildDate`, `writeDate`, `documentPath` |
| `document` | `palette` and `layout`: `page` ("Letter"), `units` ("Inches"), `orientation`, `numberOfPages`, `scale`, `margins` |
| `views` | windows: `location`, `size`, `zoom`, grid, rulers |
| `shapes` | the shapes |
| `connections` | the lines between shapes |
| `groups` | groups |

A `shape` has:

| Entry | |
|---|---|
| `id`, `layer` | numbers |
| `type` | for example `"Rectangle"` |
| `location`, `size` | x and y; width and height |
| `rotation`, `flipHorizontal`, `flipVertical`, `locked` | |
| `style` | `filled`, `fillColor`, `stroked`, `strokeColor`, `lineWidth`, `shadowed`, `shadowColor` |
| `showText`, `textVerticalAlignment` | |
| `rtfText` | the text as RTF |

A colour is three numbers for red, green and blue from 0 to 65535.

A `connection` has `start` and `end` with the numbers of two shapes, `curved`, a `style`, a text with `textDistancePercentage`, `textWidth` and `textOffset`, and arrowheads: `drawStartArrowhead`, `drawEndArrowhead`, `startArrowhead`, `endArrowhead` (for example `"StandardArrow"` or `"HollowFlatArrow"`).

The unit of the coordinates is not named. The margins of 18 on a Letter page fit points of 1/72 inch, which would be a quarter of an inch.

## Open questions and notes

- The layout was read from one file, a class diagram with rectangles. The names of other shapes and arrowheads are not known
- `documentPath` keeps the full path of the file on the disk of its maker

## Sources

- [Visual Thought](https://www.chapelhill.homeip.net/horton/CiTR/old/rds/entries/22.html)
- [old_imr_class.vthought](https://github.com/eclipse-ee4j/orb/blob/37578cbc347bb7f63f07b5fa36dc614397c865f9/www/design/SAF/old_imr_class.vthought)
