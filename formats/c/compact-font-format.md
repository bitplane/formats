---
id: compact-font-format
name: "Compact Font Format (CFF)"
also_known_as: ["CFF", "bare CFF", "Type 2 font"]
kinds: ["vector"]
extensions: ["cff"]
mime_types: []
platforms: ["any"]
developers: ["Adobe"]
first_released: "1996"
date_basis: "sourced: the first publication of the description; 1996-11-18"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["samples"]
---

# Compact Font Format (CFF)

A small form of PostScript Type 1 fonts by Adobe. One file can hold several fonts. It is mostly found inside other files, such as PDF and OpenType fonts, and seldom as a file of its own.

## How to recognise it

Usually `01 00 04` and a byte from 1 to 4: version 1.0 and a header of 4 bytes

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [FreeType](https://freetype.org/) (C) | draws the letters |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Adobe Technical Note 5176: The Compact Font Format Specification](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5176.CFF.pdf), version of 4 December 2003, by the maker

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Macintosh Type 1 font (LWFN)](../m/mac-type-1-font.md): Type 1 fonts on the Macintosh
- [Intellifont](../i/intellifont.md): outline fonts by another maker

## Technical specification

From Adobe's description, which is complete with its companion on the outlines. This is a summary. Numbers have the high byte first.

**Header.** Four bytes: major version, minor version, length of the header, and the number of bytes in an offset that counts from the start of the file.

**INDEX.** A list of things of different lengths. It has the number of things (2 bytes), the size of an offset (1 byte, 1 to 4), one more offset than there are things, and the data. Offsets count from the byte before the data, so the first is 1. An empty list is just 2 zero bytes.

**DICT.** Settings, each stored as its values followed by an operator. The first byte tells them apart:

| First byte | Meaning |
|---|---|
| 0–21 | operator; 12 is followed by a second byte |
| 28 | number in the next 2 bytes |
| 29 | number in the next 4 bytes |
| 30 | real number, two digits in a byte, until the digit `F` |
| 32–246 | number: the byte minus 139 |
| 247–250 | number: (byte − 247) × 256 + next byte + 108 |
| 251–254 | number: −(byte − 251) × 256 − next byte − 108 |

**Order of the file.** After the header come four lists: names of the fonts, a DICT for each font, texts, and shared subroutines. The rest is found through the DICT of the font:

| Operator | Meaning |
|---|---|
| 15 | offset of the list of characters, or 0 to 2 for a ready-made one |
| 16 | offset of the encoding, or 0 or 1 for a ready-made one |
| 17 | offset of the INDEX with the outlines |
| 18 | length and offset of a second DICT with private settings |

Offsets count from the start of the file. The outlines are small programs. The first one is the sign for missing characters. Operator 12 6 says which kind they are: 2, the usual one, is described in Adobe's Technical Note 5177.

## Open questions and notes

None recorded yet.

## Sources

- [Wikipedia: PostScript fonts](https://en.wikipedia.org/wiki/PostScript_fonts): use in PDF and OpenType
- [Adobe Technical Note 5176: The Compact Font Format Specification](https://adobe-type-tools.github.io/font-tech-notes/pdfs/5176.CFF.pdf)
