---
id: atari-st-gdos-font
name: "Atari ST GDOS font"
also_known_as: ["GEM font", "GFT"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["fnt"]
mime_types: []
platforms: ["Atari ST"]
developers: []
first_released: "~1986"
date_basis: "unsourced estimate"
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

# Atari ST GDOS font

A set of letters made of pixels for GDOS, the part of the GEM system on the Atari ST that loads fonts. Each file holds one size of one typeface.

## How to recognise it

There is no real signature. The highest bytes of some numbers, at offsets 1 and 3 or their neighbours, are zero, and many files have `55 55` at offsets 62 and 64. The extension is `.fnt`; TrID also names `.gft`.

## Versions and variants

Autodesk Animator, a paint program for DOS, uses the same layout with the low byte first for its own fonts. It reads the three parts one after another, right behind the header, and ignores the numbers at offset 68. Two numbers in the first field have a meaning there:

- 9000h: the font comes from the Macintosh. A third table with 2 bytes for each character follows the picture. Both FFh mean that the character is missing. Otherwise they say how far to move before and after drawing it.
- B000h: all characters have the width of the widest cell.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: proportional font, both byte orders |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: GDOS font](https://temlib.org/AtariForumWiki/index.php/GDOS_Font_file_format), with the full header
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)

- [Files of Autodesk Animator](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/FILES.DOC), a text by the makers of that program, section on fonts
- [`stfont.c`](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/font/stfont.c): the part of Animator Pro that reads such fonts
- [The Atari Compendium, appendix C](http://cd.textfiles.com/ataricompendium/BOOK/HTML/APPENDC.HTM): the header with the meaning of each field, the picture and the two tables.

## Samples

- [NeoPaint 2.1](https://archive.org/details/NEOPAINT_ZIP) (DOS, 1993), at the Internet Archive, has fonts with the ending `.gft`

## Original software

- [NeoPaint 2.1](https://archive.org/details/NEOPAINT_ZIP) for DOS uses this format for its own fonts (`.gft`)

## Related formats

None recorded yet.

## Technical specification

From the Atari Forum Wiki. Numbers are little-endian unless bit 2 of the flags is set. The header has 88 bytes.

| Offset | Size | Content |
|---|---|---|
| 0 | 2 | number of the typeface |
| 2 | 2 | size in points |
| 4 | 32 | name |
| 36 | 4 | first and last character |
| 40 | 10 | distances of the top, ascent, half, descent and bottom lines from the line the letters stand on, 2 bytes each |
| 50 | 4 | widest character and widest cell |
| 54 | 4 | left and right offset |
| 58 | 4 | how much bold letters get wider, and height of the underline, in pixels |
| 62 | 4 | two masks, for grey and for slanted letters; usually `5555` |
| 66 | 2 | flags: system font, table of offsets, byte order, fixed width |
| 68 | 12 | where to find the table of offsets, the table of characters and the picture |
| 80 | 4 | width of the picture in bytes, and its height |
| 84 | 4 | place of the next font; only used in memory |

All letters stand side by side in one picture, one bit per pixel. The leftmost pixel is in the highest bit, and 1 is black. The table of characters gives the left edge of each letter in pixels, 2 bytes each. It has one entry more than there are letters, which is where the last one ends. RECOIL doesn't look at the flags: it takes the order of the bytes from which half of the size at offset 2 is zero.

## Open questions and notes

- The `.gft` fonts of NeoPaint fit this layout. In 8 fonts of version 2.1 the table of characters ends where the picture begins, and the picture ends at the end of the file.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 12684](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12684)
- [Atari Forum Wiki: GDOS font](https://temlib.org/AtariForumWiki/index.php/GDOS_Font_file_format)
- [Files of Autodesk Animator](https://github.com/AnimatorPro/docs/blob/8c6c59c41c4a33601e02a59c34dc0609ca2ff09b/text/pro/FILES.DOC)
- [Animator Pro, stfont.c](https://github.com/AnimatorPro/Animator-Pro-C/blob/b38e313891cebd43dfcab1bc72d05c587cfd4104/src/PJ/font/stfont.c)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `GEM GDOS font`
- [The Atari Compendium, appendix C](http://cd.textfiles.com/ataricompendium/BOOK/HTML/APPENDC.HTM)
- [NeoPaint 2.1](https://archive.org/details/NEOPAINT_ZIP): 8 of its fonts were read
