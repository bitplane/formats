---
id: c64-create-with-garfield
name: "C64 Create with Garfield"
also_known_as: ["CWG"]
kinds: ["raster"]
extensions: ["cwg"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Ahead Designs"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["artworxDrawing"]
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# C64 Create with Garfield

A cartoon picture made with Create with Garfield, a program for children with ready-made figures and backgrounds. Ahead Designs wrote it and Development Learning Materials published it.

## How to recognise it

There is no signature. The file has exactly 10,007 bytes. The extension is `.cwg`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain multicolour bitmap |
| dexvert | identifies only |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIpt`
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03), an archived copy: names the program under Koala Painter, as one that uses the same layout, but isn't sure about it

## Samples

None recorded yet.

## Original software

- [Create with Garfield, side A](https://archive.org/details/d64_Create_with_Garfield_1986_Ahead_Designs_Side_A), 1986, for the Commodore 64
- [Side B](https://archive.org/details/d64_Create_with_Garfield_1986_Ahead_Designs_Side_B), of the same disk

None of them was opened for this page.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same mode of the computer, without the trick

## Technical specification

The parts follow each other without gaps, in the order of a [KoalaPainter](../k/koalapainter.md) picture. RECOIL's offsets:

| Offset | Content |
|---|---|
| 0 | load address; `$8000` in the C64 format list |
| 2 | bitmap, 8,000 bytes |
| 8,002 | screen memory, 1,000 bytes |
| 9,002 | colour memory, 1,000 bytes |
| 10,002 | background |

The picture has 160 × 200 pixels with 2 bits each: 00 is the background, 01 the high half of the byte in the screen memory, 10 its low half and 11 the colour memory. The C64 format list says that the files have 4 more bytes at the end. Their meaning isn't known.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Create_with_Garfield>
- [recoil: `recoil.fu` line 10785](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10785)
- [dexvert: `src/format/image/artworxDrawing.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/artworxDrawing.js)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [C64 Graphics File Format Specs](http://web.archive.org/web/2022id_/http://codebase64.org/doku.php?id=base:c64_grafix_files_specs_list_v0.03)
