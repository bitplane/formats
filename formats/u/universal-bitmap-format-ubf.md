---
id: universal-bitmap-format-ubf
name: "Universal Bitmap Format (UBF)"
also_known_as: ["UBF92a"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ubf"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "developer", "samples", "original software", "documentation"]
---

# Universal Bitmap Format (UBF)

A font with letters in up to 256 colours. All letters have the same size.

## How to recognise it

`UBF92a`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [abydos](http://snisurset.net/code/abydos/) (C) | shows each letter as a picture; can't read files with simple packing |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from the maker.

- [abydos 0.2.12](http://snisurset.net/code/abydos/files/abydos-0.2.12.tar.xz): source of a reader, `plugins/ubf.c`

## Samples

None recorded yet.

## Original software

Not found. "Universal bitmap" was looked for in the titles of archive.org.

## Related formats

None known.

## Technical specification

From the source of abydos.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 6 | `UBF92a` |
| 6 | 1 | number of letters |
| 7 | 1 | width of a letter |
| 8 | 1 | height of a letter |
| 9 | 1 | flags |

Flags:

- **1:** a table follows, one byte for each letter; abydos calls it a conversion table
- **2:** a palette of 768 bytes follows: 256 colours with red, green and blue from 0 to 63
- **4:** simple packing of repeated bytes (not described)
- **8:** packed in the way below

Then come the letters. A letter has one byte for each pixel, and is stored in columns: from the top down, starting with the left column.

**Packing.** This is LZHUF, a method used by many programs, which joins the copying of earlier bytes with a Huffman code that changes while it is read. The first 4 bytes are the length after unpacking, low byte first. Bits are taken from the high end of each byte.

There are 314 symbols. All begin with the same weight, and each use of a symbol adds 1 to it. When the sum at the top of the tree reaches 58,000, all weights are halved and rounded up. Symbols 0 to 255 are bytes. A higher symbol means: copy (symbol − 253) bytes from an earlier place.

The place follows the symbol. The number read is the distance minus 1. Its high 6 bits have a fixed prefix code, and its low 6 bits come as they are. The prefix codes are given out in order, starting from zeros:

| Values | Bits in the code |
|---|---|
| 0 | 3 |
| 1–3 | 4 |
| 4–11 | 5 |
| 12–23 | 6 |
| 24–47 | 7 |
| 48–63 | 8 |

## Open questions and notes

The source of abydos doesn't say which program made these files. The `92a` in the mark may be a date.

## Sources

- Date: no source
- [abydos 0.2.12](http://snisurset.net/code/abydos/files/abydos-0.2.12.tar.xz)
