---
id: printronix-plot-mode
name: "Printronix P-Series plot mode"
also_known_as: ["Printronix plot data", "ptx"]
kinds: ["raster"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Printronix"]
first_released: "<=1977"
date_basis: "sourced limit: the manual of the P300, November 1977"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["samples"]
---

# Printronix P-Series plot mode

The simple dot graphics of Printronix line printers. Every line of the file is one row of dots, six dots to a character, so a picture can be sent over the same line as text.

## How to recognise it

There is no header. Every row ends with a line feed and has the control code `05` in it: Netpbm puts it just before the line feed, the examples in the manual put it first. All other bytes are from `40` to `7F` in Netpbm's files.

## Versions and variants

| Mode | Control code | Source |
|---|---|---|
| Normal density | `05`: the bytes set the odd dot columns | [P3000 manual, page 4-6](https://www.manualsdir.com/manuals/172177/printronix-p3000-series.html?page=68) |
| Double density | `04` with the even dot columns and a line end, then `05` with the odd ones and a line end | same |

## What opens it

| Program | What it does |
|---|---|
| Netpbm `pbmtoptx` | writes only, in normal density |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Printronix P300 Application Manual](https://bitsavers.org/pdf/printronix/102487_P300_ApplMan_Nov77.pdf), November 1977 (PDF): the plot mode of an early printer, with 60 dots per inch across and 72 down
- [Printronix P3000 Series User Manual](https://www.manualsdir.com/manuals/172177/printronix-p3000-series.html?page=68): pages [4-6](https://www.manualsdir.com/manuals/172177/printronix-p3000-series.html?page=68) (densities), [4-7](https://www.manualsdir.com/manuals/172177/printronix-p3000-series.html?page=69) (the plot byte) and [4-8](https://www.manualsdir.com/manuals/172177/printronix-p3000-series.html?page=70) (the plot line)
- [Netpbm: `pbmtoptx.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmtoptx.c), Jef Poskanzer, 1988, in an unofficial mirror of Netpbm
- [Netpbm: manual of `pbmtoptx`](https://netpbm.sourceforge.net/doc/pbmtoptx.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PGL (Printronix Graphics Language)](../p/pgl-printronix-graphics-language.md): the maker's later page language

## Technical specification

**One byte, six dots.** Bits 1 to 6 are the dots, and bit 1, the lowest, is the leftmost. A set bit is a printed dot. Bit 6 or bit 7 must be set, and bit 8 isn't used. Netpbm always sets bit 7, so its bytes are 40 (hexadecimal) plus the six dots.

**One row.** The plot bytes, a control code and a line end. The code can stand anywhere before the line end, but the manual says that printing may be slower if it isn't at the start. A line feed (`0A`) prints the row and moves the paper down by one dot row. A form feed (`0C`) prints it and ends the page.

A line holds up to 132 plot bytes at 60 dots per inch, or 198 at 90 dots per inch. In double density the even columns are sent first as a line of their own, and the odd ones print on the same row.

Netpbm fills the last byte of a row from its row buffer, so there can be a few dots more than the picture is wide. The width isn't stored.

## Open questions and notes

- The height of a dot row depends on the print mode of the printer: 72 rows per inch in the normal one, 96 in the finer and 48 in the fast one.

## Sources

- Date: [P300 Application Manual](https://bitsavers.org/pdf/printronix/102487_P300_ApplMan_Nov77.pdf)
- [Printronix P3000 Series User Manual](https://www.manualsdir.com/manuals/172177/printronix-p3000-series.html?page=68)
- [4-7](https://www.manualsdir.com/manuals/172177/printronix-p3000-series.html?page=69)
- [4-8](https://www.manualsdir.com/manuals/172177/printronix-p3000-series.html?page=70)
- [Netpbm: `pbmtoptx.c`](https://github.com/jwilk-mirrors/netpbm/blob/d19b6511bec0b9f714f0397350cfecb8df115135/converter/pbm/pbmtoptx.c)
- [Netpbm: manual of `pbmtoptx`](https://netpbm.sourceforge.net/doc/pbmtoptx.html)
