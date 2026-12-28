---
id: mac-type-1-font
name: "Macintosh Type 1 font (LWFN)"
also_known_as: ["LWFN", "Mac PostScript Type 1 font", "laser font"]
kinds: ["vector"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Adobe"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "samples"]
---

# Macintosh Type 1 font (LWFN)

How a PostScript Type 1 font is stored on the Macintosh. The font is cut into pieces, and each piece is a resource of the type `POST`. Dot fonts for the screen are in a separate file.

## How to recognise it

The file type is `LWFN`. In a MacBinary copy TrID finds `LWFN` at offset 65, followed by the creator `ASPF`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FreeType](https://freetype.org/) (C) | reads the resources and draws the letters |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FreeType: `ftobjs.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/base/ftobjs.c), functions `Mac_Read_POST_Resource` and `IsMacResource`

## Samples

None recorded yet.

## Original software

- [Fontographer 2.4.1](https://archive.org/details/moofaday_Fontographer_241): 1987, by Altsys, for the Macintosh; a program for drawing fonts
- [Adobe Type On Call 4.0](https://archive.org/details/adobe-type-on-call-4.0-4.0-1994-04-english-cd): April 1994, disc image; the fonts of Adobe
- [Adobe Type Manager 3.0](https://archive.org/details/adobe-type-manager-3.0x): 1994, shows the fonts on the screen
- [Adobe Type Manager Deluxe 4.6](https://archive.org/details/Adobe_Type_Manager_Deluxe_4.6_for_Macintosh_Adobe_Systems_2000): 2000, for the Macintosh

## Related formats

- [Macintosh font suitcase](../m/mac-font-suitcase.md): where the Macintosh keeps other fonts
- [Macintosh bitmap font (FONT and NFNT)](../m/mac-nfnt-font.md): dot fonts of the Macintosh
- [Compact Font Format (CFF)](../c/compact-font-format.md): a later and smaller form of the same outlines

## Technical specification

From the source of FreeType. The font is in the resource fork, in resources of the type `POST`, taken in the order of their numbers.

The data of each resource begins with two bytes. The first says what the rest is:

| Value | Meaning |
|---|---|
| 0 | remark, to be skipped |
| 1 | text |
| 2 | binary data |
| 5 | end of the font |

FreeType does not use the second byte. Neighbouring pieces of the same kind belong together. Joined, they make the same font program as in a `.pfb` file on a PC: a part with text, the encrypted part, and a part with text at the end.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [TrID's list](https://mark0.net/soft-trid-deflist.html): the marks
- [Wikipedia: PostScript fonts](https://en.wikipedia.org/wiki/PostScript_fonts)
- [FreeType: `ftobjs.c`](https://github.com/freetype/freetype/blob/84255ea20269cfc0f92fd15cdfcd8afa1e7e9c8c/src/base/ftobjs.c)
