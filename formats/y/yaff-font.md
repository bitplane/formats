---
id: yaff-font
name: "yaff"
also_known_as: ["monobit-yaff"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["yaff"]
mime_types: []
platforms: ["cross-platform"]
developers: ["Rob Hagemans"]
first_released: "2019"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# yaff

A bitmap font as text that a person can read and change in any editor. Each character is drawn with `@` for ink and `.` for paper. It is the own format of the font converter monobit, which uses it to keep what it finds in old fonts, with all their measures and notes.

## How to recognise it

There is no fixed start. The first property can be `yaff:` with the version. Typical are lines that end in a colon, followed by indented rows of `.` and `@`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [monobit](https://github.com/robhagemans/monobit) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: the yaff font file format](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/YAFF.md), version 1.0.4
- monobit, [`yaff.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/yaff.py)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Glyph Bitmap Distribution Format (BDF)](../g/glyph-bitmap-distribution-format.md): a much older text form
- [Bits'N'Picas font (KBITS, KBITX)](../b/bits-n-picas-font.md)

## Technical specification

The text is UTF-8. A line can end in CR, LF or both. The file has properties first and characters after them. A line that starts with `#` is a note.

**Property.** A name, a colon and a value. The name stands at the start of the line and has only letters, digits, `_`, `-` and `.`. Capital letters do not matter, and `-` is the same as `_`. The value is on the same line, or on indented lines below. Quotes around a line keep spaces at its ends.

**Character.** One or more labels, each on its own line with a colon at the end, and then the picture.

| Label | Meaning |
|---|---|
| starts with a digit, such as `65`, `0x41`, `0o101` | code in the font's own encoding. Several bytes are written with commas |
| starts with `u+`, or in single quotes | Unicode character, or several with commas |
| in double quotes | free name |

A label can also be empty. Then only the colon is there.

**Picture.** Every row is indented by the same amount and all rows are equally long. `@` is ink, `.` is paper, and the top row comes first. A single `-` is a character without any pixels. After an empty line, properties of this one character may follow with the same indent.

**Shades of grey.** This part is marked as not final. The font has a property `levels` with 2, 4, 16 or 256. With 4 levels the shades between are written `1` and `2`, with 16 levels `1` to `E`. With 256 levels a pixel has two letters: `..` for paper, `@@` for ink and `01` to `FE` between them. The property `path` can hold a character as pen strokes; that is not final either.

**Measures**, for the whole font or for one character. If both are given, they are added.

| Property | Meaning |
|---|---|
| `left-bearing`, `right-bearing` | free space before and after the picture; the sum with the width of the picture is the step to the next character |
| `shift-up` | from the baseline up to the lower edge of the picture |
| `top-bearing`, `bottom-bearing`, `shift-left` | the same for vertical writing |
| `line-height`, `line-width` | distance of lines, for the whole font only |
| `left-kerning`, `right-kerning` | changes for pairs, for one character only: label of the other character and a number |

Other properties name the font, its maker, its encoding, or give hints for making bold or slanted letters. Names that a program makes up should have a `.` in them or start with `_`.

## Open questions and notes

None recorded yet.

## Sources

- Date: monobit's [change of 22 May 2019](https://github.com/robhagemans/monobit/commit/51ed577087e66c60e151cbca2d8b43f7bfb0923b), which gave the reader the name yaff
- [monobit: the yaff font file format](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/YAFF.md)
- [`yaff.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/yaff.py)
