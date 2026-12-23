---
id: epson-esc-p2-raster
name: "Epson ESC/P2 raster"
also_known_as: []
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["Epson printers"]
developers: ["Epson"]
first_released: "~1991"
date_basis: "unsourced estimate"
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

# Epson ESC/P2 raster

ESC/P2 is the language that programs use to control many Epson printers. It includes commands for sending pictures, so a file saved instead of printed can be turned back into one.

## How to recognise it

There is no signature. Pictures are sent with the command `ESC .` (bytes `1B 2E`).

## Versions and variants

ESC/P2 is a newer form of [ESC/P](../e/epson-printer-bitmaps.md), with better graphics commands.

## What opens it

| Program | What it does |
|---|---|
| Netpbm `escp2topbm` | converts black-and-white pictures, plain or run-length packed; made mainly for testing, and expects only one picture |
| Netpbm `pbmtoescp2` | writes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ESC/P Reference Manual](https://files.support.epson.com/pdf/general/escp2ref.pdf), Epson
- [Netpbm: escp2topbm](https://netpbm.sourceforge.net/doc/escp2topbm.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Epson Printer Bitmaps](../e/epson-printer-bitmaps.md): the older commands

## Technical specification

A stream of printer commands. `ESC .` prints raster graphics, and `ESC . 2` starts a compressed mode. See Epson's manual for each command.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Wikipedia: ESC/P](https://en.wikipedia.org/wiki/ESC/P)
- [Netpbm: escp2topbm](https://netpbm.sourceforge.net/doc/escp2topbm.html)
