---
id: f3-font
name: "F3 font"
also_known_as: ["TypeScaler font", "Type 7 font"]
kinds: ["vector"]
extensions: ["f3b"]
mime_types: []
platforms: ["SunOS", "Solaris"]
developers: ["Folio", "Sun Microsystems"]
first_released: "<=1989"
date_basis: "sourced limit: The NeWS Book, 1989, describes a program that makes them"
registry_ids:
  just_solve: "F3 font"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# F3 font

Outline fonts by Folio, a firm that Sun Microsystems bought in 1988. Sun's desktop OpenWindows came with 57 of them and with the program TypeScaler, which drew them in any size.

## How to recognise it

`13 7A 29`, by TrID's list. The files also have a long text about Sun's copyright.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| OpenWindows and the X system of Solaris up to version 10 | showed them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: F3 (font format)](https://en.wikipedia.org/wiki/F3_(font_format))
- [Just Solve the File Format Problem: F3 font](http://fileformats.archiveteam.org/wiki/F3_font)
- [Peter Karow: Digital Typefaces, Description and Formats (1994)](https://archive.org/details/digital-typefaces-description-and-formats), chapter 8.4 by Jochen Lau: what is in a font
- [The NeWS Book](https://archive.org/details/bitsavers_sunNeWSThe_11666863) (1989), page 221: the first fonts and the program TypeMaker, which made them

## Samples

None recorded yet.

## Original software

- [OpenWindows Version 2](https://archive.org/details/sun-openwindows-2) (1990) for Sun computers at the Internet Archive, a CD that has the fonts too. It was not opened for this page

## Related formats

- [Intellifont](../i/intellifont.md): another outline font of these years

## Technical specification

The exact layout has not been found. The book by Karow names Sun's own paper for it, F3 Font Format Specification (1991), and tells this:

- A font is a small program in a language of its own. Each command is one byte with a number, and its values follow.
- The file has a head with the box around all letters, a table for finding the characters by number, a part that is run before all characters, and then the characters.
- Outlines are straight lines, cubic Béziers or conics.
- There are no ready-made hints. The font's program itself works out how a letter is fitted to the dots.
- A separate text file, the F3 map file, gives the characters their PostScript names. Widths and kerning are in AFM files, a text form by Adobe.

## Open questions and notes

None recorded yet.

## Sources

- Date: [The NeWS Book, 1989](https://archive.org/details/bitsavers_sunNeWSThe_11666863)
- What it is: [Wikipedia: F3 (font format)](https://en.wikipedia.org/wiki/F3_(font_format)), [Just Solve](http://fileformats.archiveteam.org/wiki/F3_font)
- First bytes: [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [Peter Karow: Digital Typefaces, Description and Formats (1994)](https://archive.org/details/digital-typefaces-description-and-formats)
- [The NeWS Book, 1989](https://archive.org/details/bitsavers_sunNeWSThe_11666863)
- [Sun OpenWindows Version 2](https://archive.org/details/sun-openwindows-2)
