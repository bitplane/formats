---
id: freebsd-vt-font
name: "FreeBSD console font (VFNT)"
also_known_as: ["vt font", "VFNT0002"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["FreeBSD"]
developers: ["FreeBSD"]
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
needs: ["date"]
---

# FreeBSD console font (VFNT)

Fonts for `vt`, the text console of FreeBSD that knows Unicode. One file can hold normal and bold letters, and letters that take two places on the screen.

## How to recognise it

`VFNT0002`

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| FreeBSD's `vt` | shows them |
| [monobit](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/vtfont.py) (Python) | reads and writes them |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FreeBSD: `font.h`](https://github.com/freebsd/freebsd-src/blob/0f76e1c4408fcbcc397e38ffe2dc53133f4ae8ba/sys/sys/font.h), the definition in the system's source
- [monobit: `vtfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/vtfont.py), source of a reader

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [PC Screen Font (PSF)](../p/pc-screen-font.md): the same job on Linux
- [NetBSD wsfont](../n/netbsd-wsfont.md): the same job on NetBSD

## Technical specification

From both sources. Numbers have the high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `VFNT0002` |
| 8 | 1 | width in pixels |
| 9 | 1 | height |
| 10 | 2 | not used |
| 12 | 4 | number of pictures |
| 16 | 16 | number of entries in each of four tables |
| 32 | | pictures, then the tables |

**Pictures.** One bit for each pixel, rows from the top, each filled up to whole bytes. The highest bit is the left pixel.

**Tables.** The four are: normal letters, right halves of normal letters, bold letters, right halves of bold letters. An entry has 8 bytes:

| Size | Meaning |
|---|---|
| 4 | first Unicode character |
| 2 | number of its picture |
| 2 | how many more characters follow in order, with the pictures after it |

Entries are sorted by character. A character that is missing in bold is taken from the normal table. Picture 0 stands for characters that are missing altogether.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [FreeBSD: `font.h`](https://github.com/freebsd/freebsd-src/blob/0f76e1c4408fcbcc397e38ffe2dc53133f4ae8ba/sys/sys/font.h)
- [monobit: `vtfont.py`](https://github.com/robhagemans/monobit/blob/806eb16420ab541cd10ea76045e25b43cce14eef/monobit/storage/fontformats/unix/vtfont.py)
