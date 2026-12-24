---
id: hexdraw-font
name: "hexdraw font text"
also_known_as: ["draw font"]
kinds: ["game graphics, sprite or bitmap font", "text or character art"]
extensions: ["draw"]
mime_types: []
platforms: []
developers: ["Roman Czyborra"]
first_released: "1998"
date_basis: "sourced limit: copyright of the program"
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

# hexdraw font text

A dot font drawn with minus signs and number signs, to be changed in a text editor. The small program `hexdraw` made it from a [Unifont HEX font](../u/unifont-hex.md) file and turned it back after the work.

## How to recognise it

Plain text. A line has a character code in hex and a colon, and then rows of `-` and `#`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [hexdraw](https://manpages.ubuntu.com/manpages/noble/man1/hexdraw.1.html) (Perl) | turns `.hex` into this and back |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/draw.py) (Python) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [hexdraw(1)](https://manpages.ubuntu.com/manpages/noble/man1/hexdraw.1.html), manual page
- [monobit: `draw.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/draw.py), source of a reader

## Samples

None recorded yet.

## Original software

- [Unifoundry: Unifont utilities](https://unifoundry.com/unifont/unifont-utilities.html), with Roman Czyborra's programs of 2008

## Related formats

- [Unifont HEX font](../u/unifont-hex.md): the short form of the same font
- [Consoleet glyph (CLT)](../c/consoleet-glyph.md): one letter in a file

## Technical specification

From the source of monobit.

- A character begins with its Unicode number in hex and a colon at the start of a line. The first row of dots stands after it.
- The other rows are lines that begin with a space or a tab.
- `#` is a pixel that is on and `-` one that is off. Rows go from the top, and pixels from the left.
- A character ends at an empty line or the next number.
- A block that begins with any other sign is a comment.

monobit also takes several numbers with commas between them, or a name in place of a number.

## Open questions and notes

None recorded yet.

## Sources

- [hexdraw(1)](https://manpages.ubuntu.com/manpages/noble/man1/hexdraw.1.html)
- [monobit: `draw.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/text/draw.py)
