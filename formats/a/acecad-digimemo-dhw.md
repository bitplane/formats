---
id: acecad-digimemo-dhw
name: "ACECAD DigiMemo page"
also_known_as: ["DigiMemo Ink", "DigiMemo Hand Written memo", "DHW"]
kinds: ["vector"]
extensions: ["dhw"]
mime_types: []
platforms: ["Windows"]
developers: ["ACECAD"]
first_released: "<=2004"
date_basis: "sourced limit: the date of the oldest description"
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

# ACECAD DigiMemo page

Handwriting from ACECAD's DigiMemo, a pad that records what an ordinary pen writes on paper. Each page is a file with the path of the pen. The maker published a description, and Inkscape can open the files.

## How to recognise it

The first 32 bytes are the text `ACECAD_DIGIMEMO_HANDWRITING_____`. Byte 32 is the version, 1.

## Versions and variants

Only version 1.00 was found.

## What opens it

| Program | What it does |
|---|---|
| Inkscape | imports pages, with an extension |
| DM2SVG | turns pages into SVG; public source |
| inkpad | shows and exports pages; public source |
| dhw2ps | turns pages into PostScript; a Perl script |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [DigiMemo Ink File Format, version 1.00](https://github.com/thelonious/DM2SVG/blob/855669327fdd85738fcb09256dcec28fb687f692/docs/InkFileFormatV100.doc): the maker's description of 9 September 2004, kept with DM2SVG.
- [Inkscape's extension](https://github.com/deepin-community/inkscape/blob/f1cf214be9a773dd87eb929a9784d8c684327733/share/extensions/dhw_input.py): a reader, seen in a copy of Inkscape's source.
- [DM2SVG](https://github.com/thelonious/DM2SVG/blob/855669327fdd85738fcb09256dcec28fb687f692/DM2SVG.pl): a second reader, with layers.
- [inkpad's reader](https://github.com/maleadt/inkpad/blob/ba3efc0fca307f06eeb7e2bfc791d4332c785c4d/src/input.cpp): a third.
- [dhw2ps](https://github.com/benbernard/HomeDir/blob/02c04b8d5df088f38b58ae04c21a66fd7a26cb42/bin/dhw2ps.pl): a fourth, in a collection of private scripts. That collection has files for Claude (`.claude`), and some of its commits are marked as written with it.

## Samples

- [A page kept with DM2SVG](https://github.com/thelonious/DM2SVG/blob/855669327fdd85738fcb09256dcec28fb687f692/sample/PAGE_001.DHW).
- [A test page of inkpad](https://github.com/maleadt/inkpad/blob/ba3efc0fca307f06eeb7e2bfc791d4332c785c4d/tests/drawing.dhw).

## Original software

- [DigiMemo Manager 2.40 for the DigiMemo L2](https://web.archive.org/web/20160914161530/http://acecad.com.tw/download/dmm_v2.40L.zip), 9 July 2008, for Windows 2000, XP and Vista
- [DigiMemo Manager 2.40 for the DigiMemo A402](https://web.archive.org/web/20160914133306/http://acecad.com.tw/download/dmm_v2.40A.zip), of the same day
- [Download page of the maker](https://web.archive.org/web/20081221001455/http://www.acecad.com.tw/digimemo-dl.html), December 2008, with manuals; it also lists a version for the A501 and A502, which is not in the web archive

None of them was opened for this page.

## Related formats

- [WALTOP Digital Ink Pad page](../w/waltop-digital-ink-top.md), the same idea from another maker.

## Technical specification

From the maker's description. Numbers in the head have the low byte first.

**Head, 40 bytes**

| Offset | Bytes | Meaning |
| --- | --- | --- |
| 0 | 32 | `ACECAD_DIGIMEMO_HANDWRITING_____` |
| 32 | 1 | version, 1 |
| 33 | 2 | width of the page in steps |
| 35 | 2 | height of the page in steps |
| 37 | 1 | paper: 0 to 5 are A5, A4, A3, A2, A1, A0; 6 to 9 are B7, B6, B5, B4 (the description names only 0, 1, 8 and 9; the others are from inkpad's reader) |
| 38 | 2 | zero |

The example has 5,944 by 8,464 steps.

**Data.** Bytes with the highest bit set are marks. All others belong to points.

| Bytes | Meaning |
| --- | --- |
| 80 to 87 | pen. Bit 0 is 1 when it touches the paper and 0 when it is lifted. Bits 1 and 2 are the colour: 0 black, 1 red, 2 blue, 3 green |
| 88, then 1 byte | time since the last stroke, in steps of 20 ms; stands before every stroke but the first of a layer |
| 90, then 1 byte | number of the layer, written at its end |

**A point** has 4 bytes with 7 bits each: x low, x high, y low, y high. x and y run from 0 to 16,383. The origin is at the lower left corner.

After pen down come the points of a stroke. After pen up comes one more point, the place where the pen was lifted.

A layer ends when the page is changed, or when the pad is switched off, goes to sleep or has its battery opened.

## Open questions and notes

- In version 1.00 the pen is always black, and the time is always 7F.
- The description says that layers are numbered from 1, but its example starts with 0.

## Sources

- Date: the date of the maker's description.
- [DigiMemo Ink File Format, version 1.00](https://github.com/thelonious/DM2SVG/blob/855669327fdd85738fcb09256dcec28fb687f692/docs/InkFileFormatV100.doc)
- [Inkscape's extension](https://github.com/deepin-community/inkscape/blob/f1cf214be9a773dd87eb929a9784d8c684327733/share/extensions/dhw_input.py)
- [DM2SVG](https://github.com/thelonious/DM2SVG/blob/855669327fdd85738fcb09256dcec28fb687f692/DM2SVG.pl)
- [inkpad's reader](https://github.com/maleadt/inkpad/blob/ba3efc0fca307f06eeb7e2bfc791d4332c785c4d/src/input.cpp)
- [dhw2ps](https://github.com/benbernard/HomeDir/blob/02c04b8d5df088f38b58ae04c21a66fd7a26cb42/bin/dhw2ps.pl)
