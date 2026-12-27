---
id: bitstream-speedo-font
name: "Bitstream Speedo font (SPD)"
also_known_as: ["Speedo", "SPD", "Speedo outline font"]
kinds: ["vector", "game graphics, sprite or bitmap font"]
extensions: ["spd"]
mime_types: []
platforms: ["DOS", "Windows", "Atari ST", "Unix"]
developers: ["Bitstream"]
first_released: "1990"
date_basis: "sourced"
registry_ids:
  just_solve: "Speedo"
  pronom: ["fmt/1569"]
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["specification"]
---

# Bitstream Speedo font (SPD)

A scalable font by Bitstream. The letters are outlines of lines and Bézier curves. Each letter also has rules that keep its stems and heights even when it is drawn small. They were made for DOS and Windows programs such as Bitstream's own FaceLift, and Atari's SpeedoGDOS used them too. Bitstream gave its program for drawing these fonts to the X Window System, together with the font Charter.

## How to recognise it

Bytes 4 to 7 are always `0D 0A 00 00`. The four bytes before them are a version such as `D4.0`.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Bitstream FaceLift (Windows; WordPerfect for DOS) | draws and prints with the fonts |
| SpeedoGDOS (Atari ST) | the same, for Atari's computers |
| [libXfont before 2009](https://github.com/qtmlabs/libXfont/tree/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo) (open source) | let X servers draw the fonts, with Bitstream's own code. The code [was removed in January 2009](https://github.com/qtmlabs/libXfont/commit/85b66b8a7f3095f10437c8ecb3dcbfe68c9cfced) |

## Documentation

- Bitstream's own code in libXfont: [`speedo.h`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/speedo.h) and [`spdo_prv.h`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/spdo_prv.h) with the header, [`do_char.c`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/do_char.c) with the letters, [`do_trns.c`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/do_trns.c) with the outlines, [`set_trns.c`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/set_trns.c) with the scaling rules
- [PRONOM fmt/1569](https://www.nationalarchives.gov.uk/PRONOM/fmt/1569): the National Archives' entry. It looks for Bitstream's copyright line between bytes 100 and 300
- [PC Magazine, 27 October 1992](https://archive.org/details/PC-Mag-1992-10-27): an article on type formats. It says that Bitstream did not publish the format, and that it came out in 1990

## Samples

- [Typefaces for FaceLift 1.5 for WordPerfect](https://archive.org/details/bitstream-facelift-1.5-for-word-perfect-1991-typefaces), Bitstream, 1991: the packed copies of the discs hold `.SPD` files such as `BX000013.SPD`
- [The Speedo fonts of the X Window System](https://github.com/freedesktop-unofficial-mirror/xorg__font__bitstream-speedo): eight `.spd` files

## Original software

- [Bitstream FaceLift 1.0 for Windows](https://archive.org/details/BitstreamFaceLiftForWindows1990), 1990, four discs
- [Bitstream FaceLift for DOS and Windows](https://archive.org/details/bitstream-facelift-1993_202609), 1992 or 1993, three discs. The item is dated 1992 and its files are named 1993
- [SpeedoGDOS](https://www.atarimania.com/utility-atari-st-speedogdos_34198.html), Atari, 1992, with its instructions

None of them was opened for this page.

## Related formats

- [Portable Font Resource (PFR)](../p/portable-font-resource.md): the later font format of Bitstream
- [PostScript Type 1 font](../p/postscript-type-1-font.md)

## Technical specification

**Numbers.** Plain numbers have the high byte first. Numbers of 2 bytes inside the letters and rules have the low byte first. The offsets of 3 bytes are stored in the order middle, high, low. Lengths are in units of the font. The header says how many of them make one em.

**Scrambling.** Every font names a customer. For customer 0 the numbers are plain. For others a fixed byte is mixed by exclusive or into each byte of the 2-byte numbers in the letters and rules, into the middle and low byte of the 3-byte offsets, and into the numbers of the rules. Single bytes elsewhere stay plain. The [source](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/set_spcs.c) shows how.

**Header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | version, line end, two zero bytes |
| 8 | 4 | size of the font |
| 12 | 4 | least memory for the font |
| 16 | 2 | least memory for a letter |
| 18 | 2 | size of this header, and so the offset of the second header |
| 20 | 2 + 2 | number and version of the font |
| 24 | 70 | name |
| 94 | 10 | date |
| 104 | 70 | name of the character set |
| 174 | 78 | copyright |
| 252 | 2 + 2 | number of letters in the character set, and in the font |
| 256 | 2 | number of the first letter |
| 258 | 2 + 2 | number of kerning tracks, and of kerning pairs |
| 262 | 1 | flags; bit 0 marks an extended font |
| 263 | 1 | bits 0 to 3: italic, fixed width, serif, display |
| 264 | 1 | family: 1 serif, 2 sans serif, 3 fixed width, 4 script, 5 decorative |
| 265 | 1 | low 4 bits width, from 4 condensed over 8 normal to 12 expanded; high 4 bits weight, from 1 thin over 6 normal to 14 black |
| 266 | 32 + 16 + 14 | short font name, short face name, form |
| 328 | 2 | slant in 1/256 degree |
| 330 | 2 | units in an em |
| 332 | 5 × 2 | widths of word space, em space, en space, thin space and figure space |
| 342 | 4 × 2 | least x, least y, largest x, largest y of the font |
| 350 | 2 + 2 | place and thickness of the underline |
| 354 | 11 × 6 | sizes and places for small capitals, raised and lowered figures and fractions |
| 420 | 2 | units in an em for widths; only if the header is longer than 420 bytes |

**Second header**

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 + 2 | largest unit and pixel value |
| 4 | 2 | customer |
| 6 | 3 | offset of the list of letters |
| 9 | 3 | offset of the rules for the whole font |
| 12 | 3 + 3 | offset of the track kerning, and of the pair kerning |
| 18 | 3 | offset of the letters |
| 21 | 3 | size of the file |

**List of letters.** One byte, then an offset for each letter and one more for the end. If the byte is 0, offsets have 2 bytes, low byte first, otherwise 3 bytes in the order above. They count from the start of the file. Two equal offsets mean that the letter is missing.

**Letter.** Its number (2 bytes), its width (2) and a format byte:

| Bit | Meaning |
|---|---|
| 0 | made of other letters |
| 1 | a length byte and that many extra bytes follow, to be skipped |
| 2, 3 | a byte with the number of fixed x values follows, and one for y |
| 4 | zones are given in short form |
| 6, 7 | a byte with the number of stretches in x follows, and one for y |

A simple letter goes on in this order:

1. The two counts of fixed values, then the values, 2 bytes each, x before y. They rise. The value 0 belongs to both lists, and a reader inserts it at its place if the list lacks it.
2. The zones, for x and then y: one fewer than there are fixed values, with the inserted zero counted. Each names a start and an end among the values, in the low and high half of one byte, or in two bytes in the long form. The number of a rule follows. The start already has its pixel, and the zone fixes the pixel of the end.
3. The two counts of stretches, then the stretches. They say how to place points that lie between fixed values.
4. The box around the letter. The first byte has the kinds of the smallest x (bits 0–1), smallest y (2–3) and largest x (4–5); bits 6 and 7 say that the largest x and y belong to stretch 1 and not 0. After these three values comes a second byte with the kind of the largest y in its low half and the way back in its high half.
5. The outline.

**Outline.** Each command begins with a byte. The low half often holds the kinds of x (bits 0–1) and y (bits 2–3) of a point.

| First byte | Command |
|---|---|
| `0n` | line to a point |
| `1n`, `2n` | choose stretch n for x, or for y |
| `30` | end of the letter |
| `31`, `32` | choose the stretch for x, or y, given in the next byte |
| `4n`, `5n` | start an inner, or an outer, outline at a point |
| `80`–`FF` | curve. The next byte has the kinds for the second point in its low half and for the end point in its high half. Then come the three points. Bits 4 to 6 of the first byte say how often to halve the curve when it is drawn as lines |

| Kind | Value of x or y |
|---|---|
| 0 | one byte: the number of a fixed value |
| 1 | two bytes: the value |
| 2 | one byte with sign: the difference from the value before |
| 3 | nothing: the same as before |

The first point is measured from 0, 0.

**Letter made of others.** After the format byte and any extra bytes comes the box, then one entry for each part, until a zero byte. The first byte of an entry has the kinds of the shift in x (bits 0–1) and y (2–3): 1 is two bytes, 2 is one byte with sign, others mean 0. Bits 4 and 5 say that a scale for x and y follows, 2 bytes each, where 4096 is full size. Then comes the number of the part in the list of letters, in two bytes if bit 6 is set and otherwise one. This number counts from the start of the list and not from the number of the first letter.

**Rules.** The number of rules for x and for y, then the rules. Numbers 0 and 1 are not stored: 0 sets no least size and 1 sets one pixel, so the first stored rule is number 2. A rule has a format byte, and a limit: it holds only when an em has fewer pixels than the limit, or always for 255. It then gives a thickness for all zones that use it, so that equal stems stay equal. The thickness comes from another rule or from a length, with an adjustment and a least size.

## Open questions and notes

- This page rests on one reader, but that is the maker's own code.
- The fonts with the X Window System and those sold to users were scrambled with different values. libXfont refuses a font of a customer that it doesn't know.
- The code reads the start of both kerning tables but does not say here how their entries look.

## Sources

- libXfont: [`speedo.h`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/speedo.h), [`spdo_prv.h`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/spdo_prv.h), [`set_spcs.c`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/set_spcs.c), [`do_char.c`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/do_char.c), [`do_trns.c`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/do_trns.c), [`set_trns.c`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/set_trns.c), [`spfile.c`](https://github.com/qtmlabs/libXfont/blob/b6f793d7d5c7f7c55911e6524dede41b92dcbc22/src/Speedo/spfile.c)
- Date: [PC Magazine, 27 October 1992](https://archive.org/details/PC-Mag-1992-10-27)
- [PRONOM fmt/1569](https://www.nationalarchives.gov.uk/PRONOM/fmt/1569)
