---
id: texfont
name: "TexFont (TXF)"
also_known_as: ["texture mapped font"]
kinds: ["game graphics, sprite or bitmap font", "texture"]
extensions: ["txf"]
mime_types: []
platforms: ["Unix", "Windows"]
developers: ["Mark Kilgard"]
first_released: "1997"
date_basis: "sourced"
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

# TexFont (TXF)

A font as one picture that holds all letters, together with a list of where each letter is. Mark Kilgard of Silicon Graphics made it to show how text can be put into a 3D scene with OpenGL: each letter is a rectangle with a piece of the texture on it.

## How to recognise it

The file starts with the byte `FF` and the letters `txf`. The next four bytes are `12 34 56 78` or the same backwards.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [TexFont](https://web.archive.org/web/20010802003744/http://reality.sgi.com/mjk_asd/tips/TexFont/TexFont.html) | the author's own library, and `showtxf`, which shows the picture; `gentexfont` makes files from the fonts of an X server |
| wuimg | shows the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Mark Kilgard: A simple OpenGL-based API for texture mapped text](https://web.archive.org/web/20010802003744/http://reality.sgi.com/mjk_asd/tips/TexFont/TexFont.html)
- TexFont, [`texfont.c`](https://github.com/markkilgard/glut/blob/8cd96cb440f1f2fac3a154227937be39d06efa53/progs/texfont/texfont.c), the reader, and [`gentexfont.c`](https://github.com/markkilgard/glut/blob/8cd96cb440f1f2fac3a154227937be39d06efa53/progs/texfont/gentexfont.c), the writer

## Samples

- [Six fonts that came with the library](https://github.com/markkilgard/glut/tree/8cd96cb440f1f2fac3a154227937be39d06efa53/progs/texfont)

## Original software

- [`gentexfont.c`](https://github.com/markkilgard/glut/blob/8cd96cb440f1f2fac3a154227937be39d06efa53/progs/texfont/gentexfont.c)

## Related formats

None known.

## Technical specification

The number at offset 4 is 0x12345678 in the byte order of the machine that wrote the file. All other numbers have the same order.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | `FF`, `txf` |
| 4 | 4 | byte order |
| 8 | 4 | pixels: 0 one byte each, 1 one bit each |
| 12 | 4 | width of the texture |
| 16 | 4 | height |
| 20 | 4 | greatest height of a letter above the baseline |
| 24 | 4 | greatest depth below it |
| 28 | 4 | number of letters |
| 32 | 12 each | letters |
| | | texture |

**Letter**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | code |
| 2 | 1 | width |
| 3 | 1 | height |
| 4 | 1 | place of the left edge from the pen, with sign |
| 5 | 1 | place of the lower edge from the baseline, with sign; up is positive |
| 6 | 1 | step to the next letter, with sign |
| 7 | 1 | not used |
| 8 | 2 | x in the texture |
| 10 | 2 | y in the texture |

**Texture.** The bottom row comes first, and y of a letter also counts from the bottom. With one byte per pixel, the value is both brightness and opacity. With one bit, a row has (width + 7) / 8 bytes without the fraction, the lowest bit is the left pixel, and 1 means 255.

If a letter is missing, the library takes its capital or small form instead.

## Open questions and notes

None recorded yet.

## Sources

- Date: [`README`](https://github.com/markkilgard/glut/blob/8cd96cb440f1f2fac3a154227937be39d06efa53/progs/texfont/README) of 23 May 1997, and the copyright line of [`texfont.c`](https://github.com/markkilgard/glut/blob/8cd96cb440f1f2fac3a154227937be39d06efa53/progs/texfont/texfont.c)
- [Mark Kilgard: A simple OpenGL-based API for texture mapped text](https://web.archive.org/web/20010802003744/http://reality.sgi.com/mjk_asd/tips/TexFont/TexFont.html)
- [`gentexfont.c`](https://github.com/markkilgard/glut/blob/8cd96cb440f1f2fac3a154227937be39d06efa53/progs/texfont/gentexfont.c)
