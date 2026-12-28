---
id: sabriel-bitmap-font
name: "Sabriel Bitmap Font (SBF)"
also_known_as: ["SBF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["sbf"]
mime_types: []
platforms: []
developers: []
first_released: "<=2018"
date_basis: "sourced limit: the first reader"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "platform", "samples", "original software", "specification"]
---

# Sabriel Bitmap Font (SBF)

A small bitmap font with up to 255 characters. Each can have a width, a height and a place of its own, and all pixels have one bit.

## How to recognise it

The file starts with `10 B1 7E 5C`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [Bits'N'Picas](https://github.com/kreativekorp/bitsnpicas) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Bits'N'Picas, [`SBFBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/SBFBitmapFontImporter.java) and [`SBFBitmapFontExporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/exporter/SBFBitmapFontExporter.java)

## Samples

None recorded yet.

## Original software

Not found. archive.org was searched for the name, titles and full text, and GitHub for a repository. Nothing found is known to be the original program.

## Related formats

- [Bits'N'Picas font (KBITS, KBITX)](../b/bits-n-picas-font.md)

## Technical specification

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `10 B1 7E 5C` |
| 4 | 1 | width of all characters, 0 if they differ |
| 5 | 1 | height of a line |
| 6 | 1 | height above the baseline |
| 7 | 1 | depth below it |
| 8 | 255 × 8 | the characters 1 to 255. Character 0 has no entry |
| 2,048 | | the pixels |

**Entry of a character**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | offset of the pixels from the start of the file, low byte first; 0 if there is no such character |
| 2 | 1 | bytes in a row |
| 3 | 1 | rows |
| 4 | 1 | from the origin to the left edge, with a sign |
| 5 | 1 | from the baseline up to the top edge, with a sign |
| 6 | 1 | step to the next character |
| 7 | 1 | pixels at the end of each row that are not used |

So a character is 8 × (bytes in a row) − (pixels not used) wide. The rows go from the top down. The highest bit is the left pixel, and 1 is ink.

The file does not say which letters the codes mean. Bits'N'Picas takes a set of its own, in which 32 to 126 are ASCII and 160 to 255 are Latin-1. The other places have signs from the Macintosh and from Windows.

## Open questions and notes

- This page rests on one program, Bits'N'Picas. A search of the code on GitHub for the first four bytes found no other.
- Who or what Sabriel is was not found.

## Sources

- Date: the reader came into the [Bits'N'Picas repository](https://github.com/kreativekorp/bitsnpicas) in February 2018
- [`SBFBitmapFontImporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/importer/SBFBitmapFontImporter.java)
- [`SBFBitmapFontExporter.java`](https://github.com/kreativekorp/bitsnpicas/blob/21622abd6d6f4617cec528fd8a8126180219c325/main/java/BitsNPicas/src/com/kreative/bitsnpicas/exporter/SBFBitmapFontExporter.java)
