---
id: intellifont
name: "Intellifont"
also_known_as: ["IntelliFont", "Compugraphic typeface library", "FAIS"]
kinds: ["vector"]
extensions: ["type", "lib", "typ"]
mime_types: []
platforms: ["Amiga", "printers"]
developers: ["Compugraphic", "Agfa"]
first_released: ">=1987"
date_basis: "sourced limit: the year of the patent"
registry_ids:
  just_solve: "IntelliFont"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["intelliFont"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification"]
---

# Intellifont

Outline fonts by Compugraphic, a maker of typesetting machines. Hewlett-Packard built the technology into its LaserJet III in 1990, and Commodore into AmigaOS 2.04 in 1991. On the Amiga a font has a `.type` file, and `.lib` files belong to it.

## How to recognise it

By TrID's list, `.type` and `.lib` files begin with `00 44 00 01 00 00 00`, and files that end in `.typ`, called a typeface library there, with `44 00 01 00 20`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| AmigaOS, from 2.04 | shows and prints them |
| HP LaserJet III and later printers with PCL 5 | print them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: Intellifont](https://en.wikipedia.org/wiki/Intellifont)
- [Just Solve the File Format Problem: IntelliFont](http://fileformats.archiveteam.org/wiki/IntelliFont)
- [Peter Karow: Digital Typefaces, Description and Formats (1994)](https://archive.org/details/digital-typefaces-description-and-formats), chapter 8.2 by Jochen Lau: what the files of a font disk are for
- [AmigaWorld Tech Journal, October 1991](https://archive.org/details/AmigaWorld_Tech_Journal_Volume_1_Number_4_1991-10_IDG_Communications_US), "Font Formats", pages 52 and 53: for programmers, without a full layout

## Samples

- [Aminet: text/ifont](http://aminet.net/text/ifont), 75 packages of fonts for the Amiga, the oldest from March 1992

## Original software

- [HP Intellifont Kit 1.1](https://archive.org/details/IFW11_ZIP) (1992) at the Internet Archive, to use the fonts with Windows and a LaserJet III. It was not opened for this page

## Related formats

- [HP PCL soft font](../h/hp-pcl-soft-font.md): the form in which a printer gets them
- [Amiga bitmap font (strike)](../a/amiga-bitmap-font.md): the Amiga's older fonts

## Technical specification

The exact layout has not been found. HP's PCL manuals and the book by Karow point to a paper called Intellifont Scalable Typeface Format (Agfa Compugraphic, 1991) for it, which was not found on the web.

What the book and an article for Amiga programmers say:

- A disk of fonts has a directory, an index of the fonts, and two files for each font: the font attribute file and the font display file.
- The directory is text. It has the size and date of the disk and the name of each font, says whether it is for text or for headlines, and names its kerning table.
- The font attribute file has the licence, the numbers of the characters, their widths and other measures.
- The font display file has the outlines and the rules for fitting them to the dots of a small letter.
- Each file is divided into blocks that are known by a 16-bit number, the key name. The list at the start of the file gives for each key name the value itself or the place of the block.
- Numbers have the low byte first, on the Amiga too.
- The curves are not Béziers. The file has points on the outline, with further points that belong to them.

## Open questions and notes

None recorded yet.

## Sources

- Date, printers and Amiga: [Wikipedia: Intellifont](https://en.wikipedia.org/wiki/Intellifont)
- First bytes: [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
- [Just Solve the File Format Problem: IntelliFont](http://fileformats.archiveteam.org/wiki/IntelliFont)
- [Peter Karow: Digital Typefaces, Description and Formats (1994)](https://archive.org/details/digital-typefaces-description-and-formats)
- [AmigaWorld Tech Journal, October 1991](https://archive.org/details/AmigaWorld_Tech_Journal_Volume_1_Number_4_1991-10_IDG_Communications_US)
- [HP: PCL 5 Printer Language Technical Reference](https://archive.org/details/printermanual-pcl-5-printer-language-technical-reference)
