---
id: mac-fbit-font
name: "Macintosh Japanese bitmap font (fbit and HFNT)"
also_known_as: ["Resolvable Font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Apple"]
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
needs: ["date", "samples", "original software"]
---

# Macintosh Japanese bitmap font (fbit and HFNT)

Dot fonts with thousands of characters for KanjiTalk, the Japanese system of the Macintosh. The common Mac font was made for alphabets, so Japanese got resources of its own, `fbit` and `HFNT`.

## How to recognise it

In a resource fork by the type. The data of an `fbit` has these four letters at offset 2.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/fbit.py) (Python) | reads both. If the letters are in the data fork, that file must be named |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `fbit.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/fbit.py), source of a reader, with a header from a technical note of Apple Japan

## Samples

None recorded yet.

## Original software

- [KanjiTalk 7.5](https://archive.org/details/maclife-kanjitalk-75) (Apple, January 1995): a disc of the magazine MacLife
- [KanjiTalk 7.5.3 for the PowerBook 1400](https://archive.org/details/pb1400-kt753.iso) (1996)

Whether these versions still have fonts of this kind isn't known. None of them was opened for this page.

## Related formats

- [Macintosh bitmap font (FONT and NFNT)](../m/mac-nfnt-font.md): the common dot font
- [Macintosh font suitcase](../m/mac-font-suitcase.md): the file around it

## Technical specification

From the source of monobit. Numbers have two bytes, the high one first, except where the size says 4.

**`fbit`**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | flags |
| 2 | 4 | `fbit` |
| 6 | 2 | number of this resource |
| 8 | 2 | version |
| 10 | 2 | number of the `fdef` code that reads it |
| 12 | 4 | not used in a file |
| 16 | 2 | number of the `FOND` family |
| 18 | 2 | priority |
| 20 | 4 | reserved |
| 24 | 2 | height of a character |
| 26 | 2 | width |
| 28 | 2 | style |
| 30 | 2 | reserved |
| 32 | 2 | first character |
| 34 | 2 | last character |
| 36 | | depends on the number at 10 |

- `fdef` 0: a table of runs and then the letters.
- `fdef` 5: 78 bytes that monobit skips, then the table. The letters are in the data fork, from its start.
- `fdef` 7: 16 bytes that are skipped, 4 bytes with the place of the letters in the data fork, 44 more bytes, then the table.

**Table of runs.** The number of runs, then for each the first and the last character and how many there are. A character is counted from the start of Shift-JIS, with 188 to a page.

**Letters.** Width × height bits, rows from the top. Rows follow each other without gaps, and only a whole letter is filled up to a full byte.

**`HFNT`.** Three unknown words, the number of words in a letter, and a count. Then half as many character codes as the count says, a word that ends the list, and the letters. A letter is square. Its side is the square root of 16 × its words, and the rows are filled up to whole bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [monobit: `fbit.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/apple/fbit.py)
