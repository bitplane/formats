---
id: oberon-graphics
name: "Oberon Graphics drawing"
also_known_as: ["Oberon Draw drawing", "Graph file"]
kinds: ["vector"]
extensions: ["graph", "lib"]
mime_types: []
platforms: ["Oberon"]
developers: ["Niklaus Wirth", "ETH Zurich"]
first_released: "1989"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Oberon Graphics drawing

Drawings of Draw, the line editor of the Oberon system: horizontal and vertical lines, captions, and macros, which are small drawings kept in a library. Circuit diagrams were the main example. Further modules add rectangles, slanted lines, circles, ellipses and splines, and the format lets a program skip kinds it doesn't know.

## How to recognise it

One byte at the start tells the four forms apart: F9 is a drawing and FD a library in the older system, FA is a drawing and FB a library in Project Oberon of 2013. The names usually end in `.Graph` and `.Lib`.

## Versions and variants

| Version | What changed | Source |
| --- | --- | --- |
| Oberon and System 3 | Marks F9 and FD; colour in two bytes; length of further kinds in two bytes | Graphics.Mod of System 3 |
| Project Oberon 2013 | Marks FA and FB; colour in one byte; length of further kinds in one byte | Graphics.Mod of Project Oberon |

## What opens it

| Program | What it does |
|---|---|
| Draw (Oberon) | the original editor; its source is public in both versions |
| polpo Draw | reads and writes the System 3 form; a port of the original source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Graphics.Mod of ETH Oberon System 3, in the port for polpo](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/src/Graphics.Mod): reading and writing of drawings and libraries, with lines, captions and macros. Dated 21 December 1989, with changes up to 1994.
- [Rectangles](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/src/Rectangles.Mod), [Curves](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/src/Curves.Mod) and [Splines](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/src/Splines.Mod): the bytes of the further kinds.
- [Files.Mod of System 3 release 2.3.7](https://github.com/OberonSystem3/Release_2.3.7_Sources/blob/e8538784b82225a5da05f004a7840ad9ddfbffb1/Files.Mod): numbers have the low byte first.
- [Graphics.Mod of Project Oberon](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Graphics.Mod.txt), with [Files](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Files.Mod.txt), [Rectangles](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Rectangles.Mod.txt) and [Curves](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Curves.Mod.txt): the newer form, on the author's pages.

## Samples

- [Drawings and libraries of the System 3 version](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/share/), with a [drawing that has every kind of element](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/test/sample.Graph), in the port's repository.

## Original software

- [Project Oberon](https://people.inf.ethz.ch/wirth/ProjectOberon/index.html), the author's pages (page not opened; its source files were).

## Related formats

- [Oberon screen and printer font](../o/oberon-font.md), the fonts named in the drawings.

## Technical specification

Numbers of two bytes are signed and have the low byte first. Strings end with a zero byte. The y axis goes up.

After the mark comes a list of elements. Each starts with a class number of one byte. FF ends the list.

**Class 0** is a definition, and doesn't draw anything. It gives a number to a name, which later elements use:

| Bytes | Meaning |
| --- | --- |
| 1 | 0 font, 1 library, 2 class of element |
| 1 | the number that is defined |
| string | name of the font, the library or the module |
| string | only for a class: the command of the module that makes such an element |

Classes 1, 2 and 3 are fixed: line, caption and macro. Other kinds are numbered from 4 in the order in which the drawing first uses them.

**Every other class** starts with a common part:

| Bytes | System 3 | Project Oberon |
| --- | --- | --- |
| x, y, w, h | 2 each | 2 each |
| colour | 2 | 1 |

What follows depends on the kind:

| Kind | Bytes after the common part |
| --- | --- |
| Line | nothing. It is a filled bar of w by h |
| Caption | font number (1 byte), then the characters, then a zero byte |
| Macro | library number (1 byte), then the name of the macro as a string |
| Rectangle | length 2, line width (1), shade (1). Not 0 means that the area is filled with a pattern |
| Curve, System 3 | length 4, kind (2), line width (2) |
| Curve, Project Oberon | length 2, kind (1), line width (1) |
| Spline, System 3 | length 4n + 1, a byte that is 1 for an open curve and 0 for a closed one, n values of x (2 each), then n values of y (2 each) |

The kinds of curve are 0 a line that goes up, 1 a line that goes down, 2 a circle and 3 an ellipse.

The length is a number of two bytes in System 3 and of one byte in Project Oberon. It counts what comes after it. A program that doesn't have the module uses it to skip the element. Lines, captions and macros have no length, because every program knows them.

**A library** has its own mark and then the macros one after another: a list of elements that ends with FF, the width and the height of the macro (2 bytes each), and its name as a string. The numbers given to fonts and libraries stay valid for the whole file. In Project Oberon the list of macros ends with one more FF; System 3 stops at the end of the file.

## Open questions and notes

- The module for splines was read only in the System 3 form.
- The Oberon system of 1988 to 1992 may have had an older form; its source wasn't looked at.

## Sources

- Date: the first date in the source of Graphics.Mod.
- [Graphics.Mod of ETH Oberon System 3, in the port for polpo](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/src/Graphics.Mod)
- [Rectangles](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/src/Rectangles.Mod)
- [Curves](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/src/Curves.Mod)
- [Splines](https://github.com/polpo-system/draw/blob/c669c31ecd6abd5c71faabfd81aaab05ab013d5c/src/Splines.Mod)
- [Files.Mod of System 3 release 2.3.7](https://github.com/OberonSystem3/Release_2.3.7_Sources/blob/e8538784b82225a5da05f004a7840ad9ddfbffb1/Files.Mod)
- [Graphics.Mod of Project Oberon](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Graphics.Mod.txt)
- [Files](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Files.Mod.txt)
- [Rectangles](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Rectangles.Mod.txt)
- [Curves](https://people.inf.ethz.ch/wirth/ProjectOberon/Sources/Curves.Mod.txt)
