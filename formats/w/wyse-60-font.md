---
id: wyse-60-font
name: "Wyse WY-60 soft font"
also_known_as: []
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["Wyse WY-60"]
developers: ["Wyse Technology"]
first_released: "<=1987"
date_basis: "sourced limit: date of the terminal's manual"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Wyse WY-60 soft font

A font for the WY-60, a text terminal by Wyse. The file is a row of commands, one for each character. Sent to the terminal, they put the shapes into its memory, which held four banks of characters.

## How to recognise it

`1B 63 41`, the escape character and `cA`. The same three bytes come back every 39 bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| WY-60 | loads it when it is sent |
| [PSF Tools](https://www.seasip.info/Unix/PSF/index.html) (C) | turns it into a PSF font and back |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/terminal/wyse.py) (Python) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wyse: WY-60 Programmer's Guide](http://bitsavers.org/pdf/wyse/WY-60/880261-01A_WY-60_Programmers_Guide_Jan87.pdf), January 1987, chapter 7, on loading and drawing characters
- [monobit: `wyse.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/terminal/wyse.py), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [DEC soft font (DRCS)](../d/dec-drcs-font.md): the same for terminals by DEC
- [PC Screen Font (PSF)](../p/pc-screen-font.md): what PSF Tools turns it into

## Technical specification

From the manual. A character is this command, all in plain letters:

| Characters | Meaning |
|---|---|
| 3 | escape (`1B` hex), `cA` |
| 1 | bank, 0 to 3 |
| 2 | place of the character in the bank, in hex |
| 32 | picture: 16 rows from the top, two hex digits each. The highest bit is the left pixel |
| 1 | `19` hex (control-Y) |

**Size.** The screen gives a character 10 dots, or 9 in the mode with 132 columns, and up to 16 rows. The file only has 8. monobit adds two empty columns, though a note in its source says that the last column should be repeated.

**Example** from the manual, a small b: `1B`, `cA062008080808080FC8282828282FC000000`, `19`.

## Open questions and notes

None recorded yet.

## Sources

- [Wyse: WY-60 Programmer's Guide](http://bitsavers.org/pdf/wyse/WY-60/880261-01A_WY-60_Programmers_Guide_Jan87.pdf)
- [monobit: `wyse.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/terminal/wyse.py)
