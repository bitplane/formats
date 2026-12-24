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

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: proportional font, both byte orders |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Atari Forum Wiki: GDOS font](https://temlib.org/AtariForumWiki/index.php/GDOS_Font_file_format), with the full header
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)

## Samples

None recorded yet.

## Original software

None recorded yet.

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
| 40 | 10 | distances of the top, ascent, half, descent and bottom lines |
| 50 | 4 | widest character and widest cell |
| 66 | 2 | flags: system font, table of offsets, byte order, fixed width |
| 68 | 12 | where to find the table of offsets, the table of characters and the picture |
| 80 | 4 | width of the picture in bytes, and its height |

All letters stand side by side in one picture, one bit per pixel. The leftmost pixel is in the highest bit, and 1 is black. The table of characters gives the left edge of each letter in pixels, 2 bytes each. It has one entry more than there are letters, which is where the last one ends. RECOIL doesn't look at the flags: it takes the order of the bytes from which half of the size at offset 2 is zero.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 12684](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12684)
- [Atari Forum Wiki: GDOS font](https://temlib.org/AtariForumWiki/index.php/GDOS_Font_file_format)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `GEM GDOS font`
