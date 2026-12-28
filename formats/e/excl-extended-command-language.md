---
id: excl-extended-command-language
name: "EXCL (Talaris Extended Command Language)"
also_known_as: ["Talaris EXCL"]
kinds: ["document, catalogue or container", "vector"]
extensions: []
mime_types: []
platforms: ["printers"]
developers: ["Talaris Systems"]
first_released: "<=1989"
date_basis: "sourced limit: a review in DEC Professional, May 1989"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "documentation only"
status: researched
needs: ["date", "software that opens it", "samples", "original software"]
---

# EXCL (Talaris Extended Command Language)

The page language of the laser printers by Talaris. It has the form of the control sequences of ANSI terminals. The plotting programs gnuplot and PGPLOT write it.

## How to recognise it

Text with escape sequences. Files by PGPLOT start with `ESC [0*s`, `ESC [1;0r`, `ESC [1;0u`, those by gnuplot with `ESC [*[`, `ESC [0*s`, `ESC [1;0r`.

## Versions and variants

None known.

## What opens it

| Program | What it does |
|---|---|
| Laser printers by Talaris | print the data |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- PGPLOT: [`exdriv.f`](https://github.com/kirxkirx/vast/blob/003708cea94565c9833f1c1f957991eced83c569/src/pgplot/drivers/exdriv.f), a writer
- gnuplot: [`excl.trm`](https://github.com/gnuplot/gnuplot/blob/079926581424c7c53616a3939dc389a21bdbf639/term/excl.trm), a writer, with the names of the commands and the pages of Talaris' manual

## Samples

None recorded yet.

## Original software

No copy was found. The items of the Internet Archive were searched by title and maker. The address talaris.com now belongs to another firm.

## Related formats

- [QMS Code V](../q/qms-code-v.md): another page language that PGPLOT can write

## Technical specification

Only the commands that the two programs use. `ESC` is the byte 27. Numbers are text, split by `;`. A number that is left out is 0. Places count from the top left corner of the page.

| Command | Meaning |
|---|---|
| `ESC [0*s` | use the sequences of ANSI |
| `ESC [1;0r` | switch the printer to EXCL |
| `ESC [1;0u` | number of copies |
| `ESC [3y` | units of 1/1000 inch |
| `ESC [0p`, `ESC [1;0p` | page upright, page on its side |
| `ESC [`*x*`;`*y*`o` | sets the zero point |
| `ESC [`*w*`;`*h*`;`*mode*`;1;112;5279*w` | pen: width and height, and how it draws. 8 is black, 11 rubs out |
| `ESC [`*on*`;`*off*`*t` | dashes. Without numbers a full line |
| `ESC [112;5279;`*mode*`*r` | how areas are filled: 0 is black, 11 rubs out |
| `ESC [0;`*x*`;`*y*`*m` | moves the pen |
| `ESC [0;`*x*`;`*y*`*d` | draws a line to this place |
| `ESC P4;1;0;1}` *points* `ESC \` | filled area. Each point is `x:y;` |
| `ESC P5;1}` *points* `ESC \` | line through many points |
| `ESC Q` *text* `ESC R` | remark |
| `ESC [0*F` | prints the page |
| `ESC [*[`, `ESC [*]` | keep the settings, and bring them back |

The numbers 112 and 5279 of the pen are a sign and a font. The printer smears this sign along the line. PGPLOT writes one more number, `;1`, behind them.

## Open questions and notes

- Bitmaps of EXCL aren't described here. Neither program sends any.
- Only PGPLOT fills areas. gnuplot has the command for a line through many points in its list, but never writes it. Its notes say that `5;0` at the start of a line through many points means whole numbers of 16 bits in a coded form.

## Sources

- Date: [DEC Professional, May 1989](https://archive.org/details/bitsavers_DECProfesslV08N05198905_111495548), page 152: a review of a Talaris printer that names EXCL and a program that converts the older QUIC files
- [`exdriv.f`](https://github.com/kirxkirx/vast/blob/003708cea94565c9833f1c1f957991eced83c569/src/pgplot/drivers/exdriv.f)
- [`excl.trm`](https://github.com/gnuplot/gnuplot/blob/079926581424c7c53616a3939dc389a21bdbf639/term/excl.trm)
