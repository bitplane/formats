---
id: nec-pc-pr201
name: "NEC PC-PR201 printer graphics"
also_known_as: ["PC-PR201", "201PL"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["NEC PC-PR printers"]
developers: ["NEC"]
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
needs: ["date", "samples", "documentation"]
---

# NEC PC-PR201 printer graphics

Black-and-white dot graphics for NEC's PC-PR201 printer and its relatives, the printers sold for NEC's PC-98 computers in Japan. The page is sent as strips, column by column, between printer commands.

## How to recognise it

There is no fixed signature. Files from Ghostscript start with `1B 63 6C` ("ESC c l"), `1B 50`, and then `1B 54` with two digits. Strips begin with `1B 4A` and four digits, or with `1C` and the text `bP,48,`.

## Versions and variants

| Printer | Dots per inch | Dots in a column | Command |
|---|---|---|---|
| PC-PR201 | 160 | 24 | `ESC J` |
| PC-PR1000 | 240 | 40 | `FS bP,48,` |
| PC-PR150 | 320 | 48 | `FS bP,48,` |
| PC-PR1000/4 | 400 | 60 | `FS bP,48,` |

## What opens it

| Program | What it does |
|---|---|
| Ghostscript, devices `pr201`, `pr150`, `pr1000`, `pr1000_4` | write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Ghostscript, [`gdevp201.c`](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevp201.c): the writer

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [NPDL (NEC)](../n/npdl-nec-printer-description-language.md): NEC's language for laser printers
- [Epson Printer Bitmaps](../e/epson-printer-bitmaps.md): strips of 24 dots in Epson's language

## Technical specification

Numbers in commands are decimal digits as text, except where a byte is named. ESC is `1B`, FS is `1C`.

| Command | Meaning |
|---|---|
| `ESC c l` | start again |
| `ESC P` | proportional text |
| `FS d320.` | 320 dots per inch, on the PC-PR150 |
| `ESC T` + 2 digits | distance of lines in 1/120 inch: 18, on the PC-PR1000 20 |
| `1F` + byte | go down (byte − 16) lines, at most 72 |
| `ESC F` + 4 digits | go to this column of dots |
| `ESC J` + 4 digits + data | strip on the PC-PR201; the number counts columns of 3 bytes |
| `FS bP,48,` + 4 digits + `.` + data | strip on the other models; the number counts columns |
| `0D` | end of the strip |
| `0C` | end of the page |

**Strip:** columns from left to right. Each column has one byte for every eight dots, from the top down. In a byte the **lowest** bit is the top dot. That is the opposite of Epson's printers. A set bit is a dot. Nothing is packed.

## Open questions and notes

- The driver writes `48` in the command on all models that use it, also on those with 40 and 60 dots. What the 48 stands for isn't said.
- For 60 dots in a column the driver counts 60 / 8 = 7 whole bytes, so its output for the PC-PR1000/4 looks doubtful.
- One search for a second description in English found none.

## Sources

- Date: no source
- [`gdevp201.c`](https://github.com/ArtifexSoftware/ghostpdl/blob/08c174469786167ef285beaf72906a4a3b38abf8/contrib/japanese/gdevp201.c)
