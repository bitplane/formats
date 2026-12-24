---
id: xerox-spline-font
name: "Xerox spline font (SF)"
also_known_as: ["SF font", "FRED font"]
kinds: ["vector"]
extensions: ["lc1-sf", "lc2-sf", "uc1-sf", "uc2-sf", "num-sf", "s1-sf", "s2-sf"]
mime_types: []
platforms: ["Xerox Alto"]
developers: ["Xerox PARC"]
first_released: "<=1980"
date_basis: "sourced limit: the date of a report that describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "samples", "original software"]
---

# Xerox spline font (SF)

Outlines of letters as plain text, from Xerox's research centre in Palo Alto. FRED, a program on the Alto computer, was used to draw them. A Lisp system can read the file.

## How to recognise it

Text made of lists in round brackets, which begins with `((FAMILY`. It ends with the word `STOP`. The report shows a different ending for each part of a font, such as `.LC1-SF` for the first small letters.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FRED, PrePress (Xerox Alto) | the programs that wrote and read it |

No other reader was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf), report of 1 October 1980 by Bob Sproull, Dan Swinehart and Lyle Ramshaw, section 5.1

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Xerox PrePress font](../x/xerox-prepress-font.md): `.SD` is the binary form of this

## Technical specification

From the report. Everything is written as lists in the manner of INTERLISP. A number that ends in `Q` is octal.

A font usually has seven files: two for small letters, two for capitals, one for figures and two for signs. A file has one list for each character, and then `STOP`. The list has these parts:

| Part | Meaning |
|---|---|
| `FAMILY` | name of the typeface |
| `CHARACTER` | code of the character |
| `FACE` | three letters: `B`, `M` or `L` for weight, `R` or `I` for upright or italic, `C`, `R` or `E` for condensed, regular or expanded |
| `WIDTH` | how far the next character is moved, x and y |
| `FIDUCIAL` | the length in x and in y that stands for the size of the font |
| `VERSION` | number and date |
| `MADE-FROM` | name of the picture it was drawn over, with origins |
| `SPLINES` | the closed curves |

Instead of the parts after `CHARACTER`, a list can have `USE` with a family, code and face: then the character is a copy of that one. `COMMENT` can stand anywhere at the top level.

**Curves.** A closed curve is a list of splines. A spline has the number of its points, the points as x and y, their weights or `NIL`, a list with the first, second and third derivatives of x and y for each piece, and one of the words `NATURAL`, `CYCLIC` or `PSEUDOCYCLIC` for how it was worked out. Points are whole numbers in dots of the Alto's screen. Only `FIDUCIAL` tells how large they are in print.

## Open questions and notes

None recorded yet.

## Sources

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf)
