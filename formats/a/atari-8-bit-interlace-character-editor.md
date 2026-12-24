---
id: atari-8-bit-interlace-character-editor
name: "Atari 8-bit Interlace Character Editor"
also_known_as: ["ICE"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["ice"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: ["Bobby Clark"]
first_released: "2011"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Atari 8-bit Interlace Character Editor

A set of letters for Atari 8-bit computers that has more colours than usual. Two fonts are shown in turn, so fast that their colours mix. The editor was written by Bobby Clark for a contest of the ABBUC club in 2011.

## How to recognise it

There is no signature. The first byte is the number of the screen mode, 0 to 19 in version 1.0 and up to 37 in RECOIL. The extension is `.ice`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | shows the two fonts mixed; it knows modes 0 to 19, 22 to 28 and 31 to 37 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Manual of ICE 1.0](https://abbuc.de/%7Ebunsen/SW/Wettbewerb2011/manual/ice.pdf), with a description of the format by the author
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Ice`
- [ICE font editor](http://atarionline.pl/forum/comments.php?DiscussionID=450) on the forum of Atari Online: the author's announcements from 24 November 2009 on, with what the screen modes do. It says nothing about the file

## Samples

None recorded yet.

## Original software

- [ICE 1.0](https://abbuc.de/~bunsen/Ice.html), Atari 8-bit; it reads and writes the format

## Related formats

- [Atari 8-bit bitmap font (8x8)](../a/atari-8-bit-bitmap-font.md) and [FontMaker FN2](../a/atari-8-bit-atari-fontmaker-fn2.md): the editor also reads and writes these, without colours
- [Super IRG](../s/super-irg.md), [DIN](../d/din.md) and [ICE (Atari)](../i/ice-atari.md): whole pictures in modes 1, 2, 3 and 17 to 19
- [Super-IRG font](../a/atari-8-bit-super-irg-font.md): letters for mode 1

## Technical specification

From the appendix of the manual, checked against RECOIL's source. The file has three parts:

- the number of the screen mode, one byte
- the colours for that mode, one byte each
- two fonts of 1,024 bytes each, shown in turn; each has 128 characters of 8 bytes

There is no packing. The numbers of the colours below are places in the computer's memory: 704 to 707 are the colours of the sprites, 708 to 711 those of the picture, and 712 the background. With `a` and `b`, the first is for the first font and the second for the other one.

| Mode | Name | Colours | First font / second font |
|---|---|---|---|
| 0 | Super 0 | 709a, 709b, 710a, 710b | 0 / 0 |
| 1 | Super IRG | 712, 708, 709, 710, 711 | 12 / 12 |
| 2 | Super IRG 2 | 712, 708a, 708b, 709a, 709b, 710a, 710b, 711a, 711b | 12 / 12 |
| 3 | DIN | 710a and 712, 709a, 708, 709b, 710b, 711 | 0 / 12 |
| 4 | Super 10 | 704 to 712 | 0.10 / 0.10 |
| 5 | Super 10+ | 704, then 705a, 705b and so on to 711a, 711b, then 712 | 0.10 / 0.10 |
| 6 | Super 9 | 712a, 712b | 0.9 / 0.9 |
| 7 | Super 11 | 712a, 712b | 0.11 / 0.11 |
| 8 | HIP 0 | 704 and 712a, 705 to 711, 712b | 0.9 / 0.10 |
| 9 | CHIP 0 | 712a, 705 to 711, 712b | 0.11 / 0.10 |
| 10 | APAC | 712a, 712b | 0.9 / 0.11 |
| 11 | CIN 0 | 712b, 709 | 0 / 0.11 |
| 12 | MIN 0 | 712 and 710, 709 | 0 / 0.9 |
| 13 | PCIN 0 | 704, 710a and 712a, 709a, 705 to 708, 709b, 710b, 711, 712b | 0 / 0.10 |
| 14 | CIN 12 | 712b, 708 to 711 | 12 / 12.11 |
| 15 | MIN 12 | 712, 708 to 711 | 12 / 12.9 |
| 16 | PCIN 12 | 704 and 712a, 705 to 711, 712b | 12 / 12.10 |
| 17 | Super CIN | 712b, 708 to 711 | 0 / 12.11 |
| 18 | Super MIN | 712, 708 to 711 | 0 / 12.9 |
| 19 | Super PCIN | 704 and 712a, 705 to 711, 712b | 0 / 12.10 |

In the last column, 0 is the fine text mode with one bit per pixel and 12 the one with two bits per pixel. The number after the dot, 9, 10 or 11, is a setting of the GTIA chip that joins four bits to one wide pixel: 16 shades, 9 colours or 16 hues.

The manual keeps 20 to 31 for later. RECOIL reads more modes:

| Modes | What is different |
|---|---|
| 22 to 28 | the colours of 4 to 10; the fonts are the two-bit kind, and each row is drawn twice |
| 31 to 37 | two fonts of 512 bytes; the settings of 4 to 10 in the order 10/10 twice, 9/9, 11/11, 9/10, 11/10, 9/11, with 7, 13, 2, 2, 7, 7 and 2 colours |

In modes 31 to 37 each half of a byte is a row of a character, one bit per pixel. The program can draw each character in three colours.

## Open questions and notes

- A test version was out in November 2009, two years before version 1.0. Whether it saved the same files isn't known.
- For modes 17 to 19 the manual and RECOIL differ. RECOIL shows the first font in mode 12 and the second in mode 0 with the GTIA setting; the manual has it the other way round.
- In mode 5 RECOIL also takes a file with 17 colours in place of 16.

## Sources

- Date: [ABBUC Software Contest 2011](https://abbuc.de/~bunsen/Ice.html) (version 1.0)
- [recoil: `recoil.fu` line 19179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L19179)
- [Manual of ICE 1.0](https://abbuc.de/%7Ebunsen/SW/Wettbewerb2011/manual/ice.pdf)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeAtari8Ice`
- [ICE font editor](http://atarionline.pl/forum/comments.php?DiscussionID=450)
