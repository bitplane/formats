---
id: unifont-hex
name: "Unifont HEX font"
also_known_as: ["HEX", ".hex format"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["hex"]
mime_types: []
platforms: ["Any"]
developers: ["Roman Czyborra"]
first_released: "1998"
date_basis: "sourced"
registry_ids:
  just_solve: "HEX (Unifont)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Unifont HEX font

A plain text file with one line for each character of a bitmap font. It was made for GNU Unifont, which draws every character in 8 × 16 or 16 × 16 pixels.

## How to recognise it

Each line has the number of a Unicode character in hexadecimal digits, a colon, and 32 or 64 more hexadecimal digits. Intel HEX files have the same ending, but their lines start with the colon.

## Versions and variants

| Digits after the colon | Size |
|---|---|
| 32 | 8 × 16 |
| 64 | 16 × 16 |

monobit reads further sizes. A picture with fewer than 32 bytes is 8 pixels wide, with one row for each byte. Longer ones are 16 pixels wide.

## What opens it

| Program | What it does |
|---|---|
| [GNU Unifont utilities](https://unifoundry.com/unifont/unifont-utilities.html) | programs that draw, change and convert these files |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/hex.py) | reads and writes the format and converts it to other font formats |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual page `unifont.5`](https://github.com/Ferada/unifont/blob/413f51a449993f9ad5118a30b48a4c5a3d0a4cfc/man/unifont.5): the format
- [Roman Czyborra, GNU Unifont](http://czyborra.com/unifont/): the origin of the format
- [monobit, `hex.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/hex.py): a reader, with the forms that go beyond the manual page

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

A line for the letter A looks like this:

`0041:0000000018242442427E424242420000`

- The part before the colon is the Unicode number of the character, with 4 or more digits.
- After the colon each pair of digits is a byte. The highest bit is the leftmost pixel, and 1 is ink.
- The top row comes first. A character 8 pixels wide has 1 byte in a row, one 16 pixels wide has 2.
- The lines are in rising order of the character numbers.

There is no header, no name of the font and no measure for the baseline.

**Beyond the manual page.** monobit skips lines that start with `#` and accepts several character numbers, joined with commas, for one picture.

## Open questions and notes

- GNU Unifont keeps some facts in files of their own, such as which characters are combining marks.

## Sources

- Date: [Roman Czyborra, GNU Unifont](http://czyborra.com/unifont/)
- [Manual page `unifont.5`](https://github.com/Ferada/unifont/blob/413f51a449993f9ad5118a30b48a4c5a3d0a4cfc/man/unifont.5)
- [monobit, `hex.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/hex.py)
