---
id: xerox-xgp-font
name: "Xerox XGP font (XH and CU)"
also_known_as: ["XH font", "CU font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["xh", "cu"]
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

# Xerox XGP font (XH and CU)

Two simple kinds of fonts from the time of the Xerox Graphics Printer, the XGP. `.XH` files were for XPRINT, a program that printed text on it. `.CU` files are named after Carnegie-Mellon University and were once the standard form of picture fonts at Xerox's research centre.

## How to recognise it

No mark at the start. The file name ends in `.XH` or `.CU`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| XPRINT; PrePress (Xerox Alto) | the programs that used them |

No other reader was found.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf), report of 1 October 1980 by Bob Sproull, Dan Swinehart and Lyle Ramshaw, sections 6.3 and 7.6

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Xerox PrePress font](../x/xerox-prepress-font.md): replaced `.CU`

## Technical specification

From the report. Both are made of words of 16 bits, with the high byte first.

**`.CU`.** Two words with the height of the font in rows and the number of words in a row. Then for each character: its code, its width in pixels, and its picture, always height × words long. The top row comes first and the highest bit is the left pixel. The origin is not stored. By custom, the lowest left pixel of the capital A stands on it.

**`.XH`**

| Words | Meaning |
|---|---|
| 1 | number of characters, mostly 128 or 256 |
| 1 | number of words in the pictures |
| 1 | height in rows |
| 1 | largest width in words |
| one for each character | pointer to its picture, in words from the pointer's own place |
| one for each character | how far the next character is moved, or 0 if there is no such character |
| | the pictures |

A picture is cut into columns of up to 12 pixels. A column has a word for each row, the top row first: 12 bits of picture, then 4 bits with the number of pixels that count. This number is 12 in every column but the last.

## Open questions and notes

None recorded yet.

## Sources

- [Xerox: Font Representations and Formats](http://www.bitsavers.org/pdf/xerox/alto/printing/AltoFontFormats_Oct1980.pdf)
