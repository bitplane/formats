---
id: letafont-font
name: "LETAFONT and UDG fonts"
also_known_as: ["LetaEdit font", "UDG.BAS font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["com", "udg"]
mime_types: []
platforms: ["Amstrad PCW", "CP/M"]
developers: ["John P Stevenson"]
first_released: "1987"
date_basis: "sourced: year of UDG.BAS"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: []
---

# LETAFONT and UDG fonts

Screen fonts for the Amstrad PCW, a home computer for writing. John P Stevenson wrote two editors for them: UDG.BAS, of 1987, and later LETAEDIT, in a package called Letafont. Both kept a font in two ways, as plain data or as a program that loads it.

## How to recognise it

The plain file has no mark. It is 2,048 bytes long. The programs begin with these bytes:

| Made by | First 16 bytes |
|---|---|
| LETAEDIT | `21 0E 01 11 90 E2 01 64 08 ED B0 C3 90 E2 2A 01` |
| UDG.BAS | `21 0E 01 11 2C E2 01 34 08 ED B0 C3 2C E2 2A 01` |

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Amstrad PCW with CP/M | starting the `.com` file loads the font. It does not check that the computer is a PCW |
| [PSF Tools](https://www.seasip.info/Unix/PSF/index.html) (C) | turns `.com` fonts of Amstrad computers into PSF |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py) (Python) | reads both kinds of `.com` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [John Elliott: Letafont](https://www.seasip.info/Unix/PSF/Amstrad/Letafont/index.html) and [UDG.BAS](https://www.seasip.info/Unix/PSF/Amstrad/UDG/index.html): history, and what each font contains
- [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py), source of a reader

## Samples

- [Letafont](https://www.seasip.info/Unix/PSF/Amstrad/Letafont/index.html): the 16 fonts that came with it. [UDG.BAS](https://www.seasip.info/Unix/PSF/Amstrad/UDG/index.html): ten more. The `.com` files there were made anew, so that they also work on other Amstrad computers

## Original software

- [Letafont](https://www.seasip.info/Unix/PSF/Amstrad/Letafont/letafont.zip) (John P Stevenson, Amstrad PCW): the original package, in the public domain
- [UDG.BAS](https://www.seasip.info/Unix/PSF/Amstrad/UDG/udg.zip) (1987): the older editor, with its fonts

None of them was opened for this page.

## Related formats

- [PSF2AMS font](../p/psf2ams-font.md): a later loader for the same computers

## Technical specification

**Font.** 256 characters of 8 × 8 pixels: one byte for each row, from the top, and the highest bit is the left pixel. This makes 2,048 bytes. Many of the fonts only define the characters 0 to 249.

**`.udg`** has only this.

**`.com`** has the loader first. In files by LETAEDIT the font begins at offset 44, in files by UDG.BAS at 114.

## Open questions and notes

- The computer's own font has characters at places that differ from ASCII. Some fonts were drawn first for a Sinclair Spectrum and have its pound and copyright signs.

## Sources

- Date: [John Elliott: UDG.BAS](https://www.seasip.info/Unix/PSF/Amstrad/UDG/index.html)
- [John Elliott: Letafont](https://www.seasip.info/Unix/PSF/Amstrad/Letafont/index.html)
- [monobit: `comloaders.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/raw/comloaders.py)
