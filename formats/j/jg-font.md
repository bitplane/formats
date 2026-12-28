---
id: jg-font
name: "JG vector font (FN0, FN1, FN2)"
also_known_as: ["JG Font", "Zeit font"]
kinds: ["vector"]
extensions: ["fn0", "fn1", "fn2"]
mime_types: []
platforms: ["NEC PC-98"]
developers: ["Zeit"]
first_released: "<=1996"
date_basis: "sourced limit: the reader in VFlib"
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

# JG vector font (FN0, FN1, FN2)

Outlines of Japanese characters with lines and curves. They belong to version 3 and later of Z's WORD JG, a word processor by the Japanese company Zeit. A font has three files: `.fn0` for kana and signs, `.fn1` for the more common Kanji and `.fn2` for the rest.

## How to recognise it

There is no signature. The 2 bytes at offset 8 are a length P, and the table of the characters starts at offset 10 + P.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [VFlib 3](https://kakugawa.math.ryukoku.ac.jp/VFlib) by Hirotsugu Kakugawa (open source) | draws the characters |
| [dviout and dviprt](https://www.ms.u-tokyo.ac.jp/~oshima/dviout/doszip/texjman.pdf) (DOS) | use them to show and print pages of TeX |

## Documentation

- [VFlib 3.6.12, `jg.c`](https://kakugawa.math.ryukoku.ac.jp/VFlib/src-browse/VFlib3-3.6.12/HTML/S/src%20jg.c.html) and [`jg.h`](https://kakugawa.math.ryukoku.ac.jp/VFlib/src-browse/VFlib3-3.6.12/HTML/S/src%20jg.h.html): the reader
- [Technical guide of dviout and dviprt 2.43.2](https://www.ms.u-tokyo.ac.jp/~oshima/dviout/doszip/texjman.pdf), section 4.8.1, in Japanese: how the fonts are used. It says that the curves are cubic Bézier curves, and it names the three files
- [Wikipedia on Zeit](https://ja.wikipedia.org/wiki/%E3%83%84%E3%82%A1%E3%82%A4%E3%83%88), in Japanese: history of the word processor

## Samples

None recorded yet.

## Original software

- JG 3.0 for the PC-98 is in the [Neo Kobe set](https://archive.org/details/NeoKobe-NecPc-98012017-11-17) at the Internet Archive: [the disks](https://archive.org/download/NeoKobe-NecPc-98012017-11-17/Utility.zip/%5BUtility%5D%2FJG%20Ver.%203.0%2FJG%20Ver.%203.0%20%5BFD%5D.zip) (11,041,338 bytes) and [extras](https://archive.org/download/NeoKobe-NecPc-98012017-11-17/Utility.zip/%5BUtility%5D%2FJG%20Ver.%203.0%2FJG%20Ver.%203.0%20%5Bextras%5D.zip) (3,717,155 bytes). Neither was opened for this page

By Wikipedia the fonts were given away on the web in 1997, together with the paint program SUPER KiD FE.

## Related formats

- [Shotai Club vector font (VF1, VF2)](../s/shotai-club-font.md): the older fonts of the same maker, with lines only

## Technical specification

Numbers have the low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | not used by the reader |
| 8 | 2 | P |
| 10 | P | not used by the reader |
| 10 + P | 4 × N | place of the outline of each character, counted from the end of this table. 0xFFFFFFFF: no such character |
| 10 + P + 4 × N | | outlines |

**Order of the characters.** The code is JIS X 0208, with a row R and a column C from 0x21 to 0x7E. The place in the table is (R − S) × 94 + C − 0x21.

| File | Rows | S | N |
|---|---|---|---|
| `.fn0` | 0x21–0x2F | 0x21 | 1410 |
| `.fn1` | 0x30–0x4F | 0x30 | 3008 |
| `.fn2` | from 0x50 | 0x50 | 3478 |

**Outline.** A stream of numbers with 12 bits. It is read in groups of 2 bytes, low byte first, and the highest bit of a group comes first. Two numbers make a point, x and y. If both are 4095, the shape ends. If the same mark follows at once, the character is finished.

In other numbers the low 11 bits are the value v. The highest bit of x tells how the point is reached: 0 is a line, 1 belongs to a curve. The reader ignores this bit in y. It then works out the place on a square of about 2048:

- x: first 2048 − v if v is above 1024, else v + 1024. Then subtract 512, take 0 if this is negative, and double it
- y: first 1024 − v if v is below 1024, else v. Then subtract 640, take 0 if this is negative, and double it

## Open questions and notes

- This rests on one reader. No font file was found to test it. The rule for x looks odd, and the source doesn't explain it

## Sources

- Date: [VFlib, `jg.c`](https://kakugawa.math.ryukoku.ac.jp/VFlib/src-browse/VFlib3-3.6.12/HTML/S/src%20jg.c.html), whose first version is dated 3 December 1996
- [Neo Kobe set for the PC-98](https://archive.org/details/NeoKobe-NecPc-98012017-11-17): list of the files in `Utility.zip`
- [`jg.h`](https://kakugawa.math.ryukoku.ac.jp/VFlib/src-browse/VFlib3-3.6.12/HTML/S/src%20jg.h.html)
- [Technical guide of dviout and dviprt 2.43.2](https://www.ms.u-tokyo.ac.jp/~oshima/dviout/doszip/texjman.pdf)
- [Wikipedia on Zeit](https://ja.wikipedia.org/wiki/%E3%83%84%E3%82%A1%E3%82%A4%E3%83%88)
