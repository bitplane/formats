---
id: netbsd-wsfont
name: "NetBSD wsfont"
also_known_as: ["WSF"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["wsf", "h"]
mime_types: []
platforms: ["NetBSD"]
developers: ["NetBSD"]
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
needs: ["date", "samples"]
---

# NetBSD wsfont

Fonts for the text console of NetBSD. The same font exists in two forms: a `.wsf` file that is loaded while the system runs, and a C header that is built into it.

## How to recognise it

`WSFT`. The C form has `wsdisplay_font` in its text.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [wsfontload](https://man.netbsd.org/wsfontload.8) (NetBSD) | loads it, also a file without a header |
| [bdfload](https://ftp.iij.ad.jp/pub/NetBSD/NetBSD-release-10/xsrc/local/programs/bdfload/bdfload.c) (NetBSD) | makes both forms from a BDF font |
| [PSF Tools](https://www.seasip.info/Unix/PSF/index.html) (C) | writes the C form |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/wsfont.py) (Python) | reads and writes both forms |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [wsfontload(8)](https://man.netbsd.org/wsfontload.8), manual page
- [NetBSD: `bdfload.c`](https://ftp.iij.ad.jp/pub/NetBSD/NetBSD-release-10/xsrc/local/programs/bdfload/bdfload.c), source of the writer
- [monobit: `wsfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/wsfont.py), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FreeBSD console font (VFNT)](../f/freebsd-vt-font.md): the same job on FreeBSD
- [PC Screen Font (PSF)](../p/pc-screen-font.md): the same job on Linux

## Technical specification

From both sources. Numbers have 4 bytes, the low one first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `WSFT` |
| 4 | 64 | name |
| 68 | 4 | first character |
| 72 | 4 | number of characters |
| 76 | 4 | character set |
| 80 | 4 | width in pixels |
| 84 | 4 | height |
| 88 | 4 | bytes for each row |
| 92 | 4 | order of bits |
| 96 | 4 | order of bytes |
| 100 | | characters, rows from the top |

| Value | Character set | Order |
|---|---|---|
| 0 | ISO 8859-1 | as the computer wants it; monobit takes it as 1 |
| 1 | IBM code page 437 | left to right: the highest bit is the left pixel |
| 2 | that of the older `pcvt` console | right to left |
| 3 | ISO 8859-7 | |
| 4 | ISO 8859-2 | |
| 5 | KOI8-R | |

The C form has the same fields in the same order, with the rows as an array of bytes in hex.

## Open questions and notes

- monobit's author notes that some headers in NetBSD's source give the width in pixels where the bytes for each row should be.

## Sources

- Date: no source
- [wsfontload(8)](https://man.netbsd.org/wsfontload.8)
- [NetBSD: `bdfload.c`](https://ftp.iij.ad.jp/pub/NetBSD/NetBSD-release-10/xsrc/local/programs/bdfload/bdfload.c)
- [monobit: `wsfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/wsfont.py)
