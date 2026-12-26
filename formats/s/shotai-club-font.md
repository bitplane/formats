---
id: shotai-club-font
name: "Shotai Club vector font (VF1, VF2)"
also_known_as: ["書体倶楽部", "Syotai Kurabu", "Syotai Club", "Zeit font"]
kinds: ["vector"]
extensions: ["vf1", "vf2"]
mime_types: []
platforms: ["NEC PC-98", "Sharp X68000"]
developers: ["Zeit"]
first_released: "<=1994"
date_basis: "sourced limit: an advertisement in Oh!X"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Shotai Club vector font (VF1, VF2)

Outlines of Japanese characters made of straight lines only, from the font series 書体倶楽部 (Shotai Club) by the Japanese company Zeit. A font has two files: `.vf1` holds the more common characters and `.vf2` the rest.

## How to recognise it

There is no signature. Both files start with 2 unknown bytes, and a table of 4418 numbers follows. So the outlines start at offset 17674.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VFlib 3](https://kakugawa.math.ryukoku.ac.jp/VFlib) by Hirotsugu Kakugawa (open source) | draws the characters |
| [dviout and dviprt](https://www.ms.u-tokyo.ac.jp/~oshima/dviout/doszip/texjman.pdf) (DOS) | use them to show and print pages of TeX |

## Documentation

- [VFlib 3.6.12, `zeit.c`](https://kakugawa.math.ryukoku.ac.jp/VFlib/src-browse/VFlib3-3.6.12/HTML/S/src%20zeit.c.html) and [`zeit.h`](https://kakugawa.math.ryukoku.ac.jp/VFlib/src-browse/VFlib3-3.6.12/HTML/S/src%20zeit.h.html): the reader
- [Technical guide of dviout and dviprt 2.43.2](https://www.ms.u-tokyo.ac.jp/~oshima/dviout/doszip/texjman.pdf), section 4.8.1, in Japanese: how the fonts are used. It says that they are made of lines, and it names the two files

## Samples

None recorded yet.

## Original software

None found. The names of the series and of its maker were looked for at the Internet Archive and on the web.

## Related formats

- [JG vector font (FN0, FN1, FN2)](../j/jg-font.md): the later fonts of the same maker, with curves
- [Z's STAFF picture (ST4)](../z/z-s-staff-st4.md): pictures of the same maker

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | not used by the reader |
| 2 | 4 × 4418 | place of the outline of each character, counted from offset 17674. 0xFFFFFFFF: no such character |
| 17674 | | outlines |

**Order of the characters.** The code is JIS X 0208, with a row R and a column C from 0x21 to 0x7E. The place in the table is (R − S) × 94 + C − 0x21. S is 0x21 in `.vf1`, for the rows up to 0x4F, and 0x50 in `.vf2`. The reader takes the code 0x2121, a blank, as empty without looking.

**Outline.** A stream of numbers with 10 bits. It is read in groups of 2 bytes, low byte first, and the highest bit of a group comes first. Two numbers make a point, x and y, both from 0 to 1022.

1. The points of a shape follow each other and are joined by lines
2. The point (1023, 1023) ends the shape
3. If (1023, 1023) follows at once in place of a new shape, the character is finished

## Open questions and notes

- This rests on one reader. No font file was found to test it
- The source doesn't say where the point (0, 0) lies

## Sources

- Date: [Oh!X, October 1994, as text](https://archive.org/download/OhX1990-1995/Oh%21X_1994-10_djvu.txt): the small print of an advertisement by Sharp says that it uses a font of Shotai Club by Zeit
- [VFlib 3.6.12, `zeit.c`](https://kakugawa.math.ryukoku.ac.jp/VFlib/src-browse/VFlib3-3.6.12/HTML/S/src%20zeit.c.html)
- [`zeit.h`](https://kakugawa.math.ryukoku.ac.jp/VFlib/src-browse/VFlib3-3.6.12/HTML/S/src%20zeit.h.html)
- [Technical guide of dviout and dviprt 2.43.2](https://www.ms.u-tokyo.ac.jp/~oshima/dviout/doszip/texjman.pdf)
