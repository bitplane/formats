---
id: xerox-spline-font
name: "Xerox spline font (SF)"
also_known_as: ["SF font", "FRED font"]
kinds: ["vector"]
extensions: ["sf", "lc1-sf", "lc2-sf", "uc1-sf", "uc2-sf", "num-sf", "s1-sf", "s2-sf", "s3-sf"]
mime_types: []
platforms: ["Xerox Alto"]
developers: ["Xerox PARC"]
first_released: "<=1977"
date_basis: "sourced limit: a report of March 1977 describes it"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date"]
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
- [Font Representations and Formats, March 1977](https://archive.org/details/bitsavers_xeroxaltoptationsandFormatsMar77_1762159), 5 March 1977: an earlier form of the same report, by Bob Sproull
- [PrePress manual](https://xeroxalto.computerhistory.org/_cd8_/altodocs/.prepress.press!2.pdf), September 1980: how to bring the files into PrePress, section 3

## Samples

- [Letters of Gacha, Helvetica and others](https://xeroxalto.computerhistory.org/Indigo/PressFonts/OldSF/.index.html) in the Xerox Alto file archive, made with FRED in 1977. One of them, [`gachae.lc1-sf`](https://xeroxalto.computerhistory.org/Indigo/PressFonts/OldSF/.gachae.lc1-sf!1.html), can be read in the browser
- [`laurel-mrr.sf`](https://xeroxalto.computerhistory.org/Indigo/PressFonts/.index.html) of 1984, a font in one file

## Original software

- [FRED](https://xeroxalto.computerhistory.org/_cd8_/alto/.index.html), the editor of Patrick Baudelaire: `fred.dm`, a package of 6 April 1980 that holds the program `Fred.Run`
- [PrePress](https://xeroxalto.computerhistory.org/_cd8_/alto/.index.html) (`prepress.run`, 20 January 1982) turns these files into `.SD`. The archive has [its source](https://xeroxalto.computerhistory.org/Indigo/AltoSource/PREPRESSSOURCES.DM!2_/.index.html) too

All of it is in the [Xerox Alto file archive](https://xeroxalto.computerhistory.org/xerox_alto_file_system_archive.html) of the Computer History Museum, which shows files from the servers of Xerox PARC with PARC's permission.

None of them was opened for this page.

## Related formats

- [Xerox PrePress font](../x/xerox-prepress-font.md): `.SD` is the binary form of this

## Technical specification

From the report. Everything is written as lists in the manner of INTERLISP. A number that ends in `Q` is octal.

A font usually has seven files: two for small letters, two for capitals, one for figures and two for signs. The archive also has fonts in a single `.sf` file. A file has one list for each character, and then `STOP`. The list has these parts:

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
- [Font Representations and Formats, March 1977](https://archive.org/details/bitsavers_xeroxaltoptationsandFormatsMar77_1762159)
- [PrePress manual](https://xeroxalto.computerhistory.org/_cd8_/altodocs/.prepress.press!2.pdf)
- [Xerox Alto file archive](https://xeroxalto.computerhistory.org/xerox_alto_file_system_archive.html)
