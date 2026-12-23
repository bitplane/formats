---
id: pk-bitmap-font
name: "PK bitmap font (TeX)"
also_known_as: ["packed font"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["pk"]
mime_types: []
platforms: []
developers: ["Tomas Rokicki"]
first_released: "1985"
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

# PK bitmap font (TeX)

A packed bitmap font for the typesetting program TeX. It holds a small picture of each letter and is less than half the size of the GF format it was made from.

## How to recognise it

Begins `F7 59` (the numbers 247 and 89).

## Versions and variants

Only one version is in use; its number, 89, is in the second byte.

## What opens it

| Program | What it does |
|---|---|
| netpbm pktopbm | makes one PBM picture for each letter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [TUGboat 6:3, 1985: Packed (PK) Font File Format](https://tug.org/TUGboat/tb06-3/tb13pk.pdf), the full description
- [Netpbm: pktopbm](https://netpbm.sourceforge.net/doc/pktopbm.html)

## Samples

None recorded yet.

## Original software

- GFtoPK, PXtoPK and PKtype, part of METAFONTware; the first two write PK files

## Related formats

None known.

## Technical specification

High byte first. A preamble gives a comment, the design size, a checksum and the resolution. Each letter then has a packet with its length, width, smallest box and pixels, stored as run lengths in half bytes or as plain bits. Other commands may stand between letters. An end mark closes the file, filled to a multiple of four bytes.

## Open questions and notes

None recorded yet.

## Sources

- Date: [TUGboat 6:3, "Packed (PK) Font File Format"](https://tug.org/TUGboat/tb06-3/tb13pk.pdf)
- <https://netpbm.sourceforge.net/doc/pktopbm.html>
- <https://tug.org/TUGboat/tb06-3/tb13pk.pdf>
