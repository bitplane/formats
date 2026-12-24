---
id: emtex-font-library
name: "emTeX font library (FLI)"
also_known_as: ["FLIB", "font library"]
kinds: ["document, catalogue or container"]
extensions: ["fli"]
mime_types: []
platforms: ["MS-DOS", "OS/2"]
developers: ["Eberhard Mattes"]
first_released: "<=1995"
date_basis: "sourced limit: date of the libraries in emTeX's archive"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date"]
---

# emTeX font library (FLI)

Many printer fonts in one file, for emTeX, a version of TeX for DOS and OS/2. Inside are common [PK fonts](../p/pk-bitmap-font.md).

## How to recognise it

`FLIB`, then `02 00`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| emTeX (DOS, OS/2) | makes and uses them |
| [dvips](https://github.com/TeX-Live/texlive-source/blob/e05ca52df2ff99c9dc268b1d800db14d96326d28/texk/dvipsk/flib.c) (C) | uses them, if this part was built in |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [dvips: `flib.c`](https://github.com/TeX-Live/texlive-source/blob/e05ca52df2ff99c9dc268b1d800db14d96326d28/texk/dvipsk/flib.c), source of a reader

## Samples

- [emTeX at CTAN](https://mirrors.ctan.org/systems/msdos/emtex/): the files that end in `_base.fli`

## Original software

- [emTeX at CTAN](https://mirrors.ctan.org/systems/msdos/emtex/)

## Related formats

- [PK bitmap font (TeX)](../p/pk-bitmap-font.md): the fonts inside

## Technical specification

From the source of dvips. A word has two bytes, and the high one is read first.

| Size | Meaning |
|---|---|
| 4 | `FLIB` |
| 2 | version, 2 and 0 |
| 2 | length of the list |
| 2 | number of sizes |
| 2 | number of fonts |
| 2 | length of a comment |
| | comment |

Then for each size: length of the entry, 2 bytes, number of fonts, 2 bytes, and dots per inch × 65,536, 4 bytes. After it come the fonts of this size:

| Size | Meaning |
|---|---|
| 4 | length of the font |
| 4 | place of the font in the file |
| 1 | length of the name |
| | name |

## Open questions and notes

None recorded yet.

## Sources

- Date, developer: [emTeX at CTAN](https://mirrors.ctan.org/systems/msdos/emtex/)
- [dvips: `flib.c`](https://github.com/TeX-Live/texlive-source/blob/e05ca52df2ff99c9dc268b1d800db14d96326d28/texk/dvipsk/flib.c)
