---
id: bbc-micro-soft-font
name: "BBC Micro soft font"
also_known_as: ["BBCFont", "VDU 23 font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: []
mime_types: []
platforms: ["BBC Micro", "RISC OS"]
developers: ["Acorn"]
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

# BBC Micro soft font

A screen font as a row of commands. The BBC Micro had a command, VDU 23, that gave a character a new shape. A file with one command for each character can simply be printed to the screen, and the font is there.

## How to recognise it

The first byte is mostly `17` hex (23), and it comes back every ten bytes. On RISC OS the file type is `FF7`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| BBC Micro, RISC OS | printing the file to the screen sets the font. On RISC OS the command is `*Print` |
| [PSF Tools](https://www.seasip.info/Unix/PSF/index.html) (C) | turns it into a PSF font and back |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/terminal/bbc.py) (Python) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [monobit: `bbc.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/terminal/bbc.py), source of a reader
- [J.G.Harston: list of Acorn file types](https://mdfs.net/Docs/Comp/Acorn/Filetypes): `FF7`

## Samples

None recorded yet.

## Original software

None found. In December 2026 archive.org was searched for fonts of the BBC Micro and nothing fitting was found. No single program belongs to this form: any BASIC program could write it.

## Related formats

- [PC Screen Font (PSF)](../p/pc-screen-font.md): what PSF Tools turns it into
- [DEC soft font (DRCS)](../d/dec-drcs-font.md), [Wyse WY-60 soft font](../w/wyse-60-font.md): the same idea on terminals

## Technical specification

From the source of monobit. A character takes 10 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | 23 |
| 1 | 1 | code of the character, from 32 on |
| 2 | 8 | picture of 8 × 8 pixels: a byte for each row, from the top. The highest bit is the left pixel |

Other bytes can stand between the commands. monobit skips all until the next 23.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [monobit: `bbc.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/terminal/bbc.py)
- [J.G.Harston: list of Acorn file types](https://mdfs.net/Docs/Comp/Acorn/Filetypes)
