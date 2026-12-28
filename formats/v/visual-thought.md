---
id: visual-thought
name: "Visual Thought"
also_known_as: []
kinds: ["vector"]
extensions: ["vthought"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Confluent, Inc."]
first_released: "1994"
date_basis: "a press release of June 1994 announces version 1.0 for the third quarter of that year"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "software that opens it", "second reader"]
---

# Visual Thought

Drawing of Visual Thought, a program for diagrams and flowcharts by Confluent of San Francisco. It ran on Unix workstations and later on Windows. In the first versions a document is a folder: a text file `vthought.txt` holds the drawing in nested brackets, and pictures and sounds lie beside it. The text can be read without help.

## How to recognise it

Text that begins with `; Visual Thought 1.0`. In the example seen a longer comment had been added above that line. Then `(header (program "vthought")` follows. TrID, a program that guesses file types from samples, has the same start from 26 files.

A folder whose name ends in `.vthought` and that holds a file `vthought.txt` is a document of version 1.2 or older.

## Versions and variants

| Version | Year | |
|---|---|---|
| 1.0 | 1994 | SunOS 4.1.3; versions for Solaris, HP-UX and AIX were promised for the same year |
| 1.1 | <=1995 | |
| 1.2 | 1995 | SunOS, Solaris and HP-UX; exports many picture formats and its own format |
| 1.3 | 1997 | also Windows 95 and NT; a version before the final one was given out in January 1997 |
| 1.4 | <=2000 | known from a file of that year |

Up to version 1.2 a document is always a folder. The makers wrote that single files might come later, and the file of version 1.4 seen for this page is a single file.

A file of version 1.4 of the program from the year 2000 still begins with `; Visual Thought 1.0`. So that number is probably the version of the format.

## What opens it

Only Visual Thought itself. No program for current systems was found.

## Documentation

- [Visual Thought](https://www.chapelhill.homeip.net/horton/CiTR/old/rds/entries/22.html), an entry of a catalogue of tools from September 1996.
- [old_imr_class.vthought](https://github.com/eclipse-ee4j/orb/blob/37578cbc347bb7f63f07b5fa36dc614397c865f9/www/design/SAF/old_imr_class.vthought), a class diagram. The section below was read from it.
- [Sun Solutions CD, April to September 1997](https://archive.org/details/sun-solutions-cd-apr-97-sep-97-704-3778-12-rev.-h-sun-microsystems-inc.-1997), a CD-ROM with advertisements. The folder `products/Confluent` holds the makers' web pages of early 1997.
- [Questions and answers](https://archive.org/download/sun-solutions-cd-apr-97-sep-97-704-3778-12-rev.-h-sun-microsystems-inc.-1997/Sun%20Solutions%20CD%20-%20APR%20%2797%20-%20SEP%20%2797%20%28704-3778-12%20Rev.%20H%29%28Sun%20Microsystems%2C%20Inc.%29%281997%29.iso/products%2FConfluent%2FFAQ.html) from that disc. They tell how a document is stored, what can be imported and exported, and how to write text into `vthought.txt` by hand.
- [What's new](https://archive.org/download/sun-solutions-cd-apr-97-sep-97-704-3778-12-rev.-h-sun-microsystems-inc.-1997/Sun%20Solutions%20CD%20-%20APR%20%2797%20-%20SEP%20%2797%20%28704-3778-12%20Rev.%20H%29%28Sun%20Microsystems%2C%20Inc.%29%281997%29.iso/products%2FConfluent%2Fvt-new.html) and the [press release of June 1994](https://archive.org/download/sun-solutions-cd-apr-97-sep-97-704-3778-12-rev.-h-sun-microsystems-inc.-1997/Sun%20Solutions%20CD%20-%20APR%20%2797%20-%20SEP%20%2797%20%28704-3778-12%20Rev.%20H%29%28Sun%20Microsystems%2C%20Inc.%29%281997%29.iso/products%2FConfluent%2Fvt-press-940617.html) from the same disc.

## Samples

- [Eclipse ORB](https://github.com/eclipse-ee4j/orb/blob/37578cbc347bb7f63f07b5fa36dc614397c865f9/www/design/SAF/old_imr_class.vthought), one class diagram.

## Original software

- Visual Thought (Confluent, San Francisco). The program itself was not found. The CD-ROM below has a file `confluent` of 1.2 MB next to the web pages; what it holds was not looked at.
- The makers gave away a CD-ROM for trying the program out, with a free key for a limited time. No copy of it was found.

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
What the makers say about the folder in version 1.2:

- `vthought.txt` holds the objects as plain text
- pictures lie beside it as `.gif` and sounds as `.au`
- when saving, the program deletes every other file in the folder unless it is called `RCS` or `SCCS`
- a shape may have `(text "...")` with plain text in place of `rtfText`
- links to other files may be full paths, or from version 1.2 also paths that start at the document

## Open questions and notes

- The layout was read from one file, a class diagram with rectangles. The names of other shapes and arrowheads are not known
- The 320 pages of the printed manual had an appendix on the file format. No copy was found
- `documentPath` keeps the full path of the file on the disk of its maker

## Sources

- [Visual Thought](https://www.chapelhill.homeip.net/horton/CiTR/old/rds/entries/22.html)
- [old_imr_class.vthought](https://github.com/eclipse-ee4j/orb/blob/37578cbc347bb7f63f07b5fa36dc614397c865f9/www/design/SAF/old_imr_class.vthought)
- [Questions and answers of the makers](https://archive.org/download/sun-solutions-cd-apr-97-sep-97-704-3778-12-rev.-h-sun-microsystems-inc.-1997/Sun%20Solutions%20CD%20-%20APR%20%2797%20-%20SEP%20%2797%20%28704-3778-12%20Rev.%20H%29%28Sun%20Microsystems%2C%20Inc.%29%281997%29.iso/products%2FConfluent%2FFAQ.html)
- [What's new with Visual Thought](https://archive.org/download/sun-solutions-cd-apr-97-sep-97-704-3778-12-rev.-h-sun-microsystems-inc.-1997/Sun%20Solutions%20CD%20-%20APR%20%2797%20-%20SEP%20%2797%20%28704-3778-12%20Rev.%20H%29%28Sun%20Microsystems%2C%20Inc.%29%281997%29.iso/products%2FConfluent%2Fvt-new.html)
- [Press release, June 17, 1994](https://archive.org/download/sun-solutions-cd-apr-97-sep-97-704-3778-12-rev.-h-sun-microsystems-inc.-1997/Sun%20Solutions%20CD%20-%20APR%20%2797%20-%20SEP%20%2797%20%28704-3778-12%20Rev.%20H%29%28Sun%20Microsystems%2C%20Inc.%29%281997%29.iso/products%2FConfluent%2Fvt-press-940617.html)
- [Prices](https://archive.org/download/sun-solutions-cd-apr-97-sep-97-704-3778-12-rev.-h-sun-microsystems-inc.-1997/Sun%20Solutions%20CD%20-%20APR%20%2797%20-%20SEP%20%2797%20%28704-3778-12%20Rev.%20H%29%28Sun%20Microsystems%2C%20Inc.%29%281997%29.iso/products%2FConfluent%2Fvt-price.html)
- [Definitions of TrID](https://mark0.net/soft-trid-e.html)
