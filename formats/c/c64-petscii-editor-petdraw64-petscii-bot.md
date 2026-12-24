---
id: c64-petscii-editor-petdraw64-petscii-bot
name: "C64 PETSCII Editor / PetDraw64 / PETSCII BOT"
also_known_as: []
kinds: ["text or character art"]
extensions: ["pet", "pdr", "pbot", "scr", "col"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~2014"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["pet", "petsciiEditor"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# C64 PETSCII Editor / PetDraw64 / PETSCII BOT

Pictures made of the letters and signs of the Commodore 64, with a colour for each. Several programs save them, each in its own way, and they share this page.

## How to recognise it

There is no signature, except in C64 OS files of version 2, which start with `D0 C5 D4 32`. RECOIL tells the kinds apart by extension and size.

## Versions and variants

| Extension | Program | Size in bytes | Screen |
|---|---|---|---|
| `.pet` | PETSCII Editor | 2,026 | 40 × 25 signs |
| `.pet` | Petmate | 2,005 | 40 × 25 signs |
| `.pet` | C64 OS, screenshot version 2 ([own page](../c/c64-os-petscii-image.md)) | 4,105 | 40 × 25 signs, with its own characters |
| `.scr` and `.col` | PETSCII Editor | 1,002 each | 40 × 25 signs |
| `.pdr` | PetDraw64 | 2,029 | 40 × 25 signs |
| `.pbot` | PETSCII BOT | 70 or 384 | 5 × 7 or 12 × 16 signs |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: text screens told by size, one decoder each |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodePet`, `DecodeScrCol`, `DecodePdr` and `DecodePbot`
- [PETSCII Editor](https://petscii.krissz.hu/), an editor that runs in a web browser
- [C64 OS weblog: Image File Formats](https://www.c64os.com/post/imageformats): the `.pbot` and `.pet` files of C64 OS
### More links
- [PETSCII](https://en.wikipedia.org/wiki/PETSCII), the set of characters
- [GoDot: PETSCII loader](https://www.godot64.de/german/l_petscii.htm): the `.pet` files that the program Petmate writes (in German)

## Samples

- [dexvert samples: pet](https://sembiance.com/fileFormatSamples/image/pet/)
- [dexvert samples: petsciiEditor](https://sembiance.com/fileFormatSamples/image/petsciiEditor/)

## Original software

None recorded yet.

## Related formats

- [PETSCII screen dump](../p/petscii-screen-dump.md)

## Technical specification

From RECOIL's source. Each kind has one byte per place for the sign and one for its colour.

- PETSCII Editor, one file: signs at 2, background at 1,003, colours at 1,026.
- PETSCII Editor, two files: after a load address (2 bytes) `.scr` has the signs and `.col` the colours.
- PetDraw64: background at 3, signs at 5, colours at 1,029.
- PETSCII BOT: colours first, then signs, both from left to right and top to bottom, with the computer's built-in characters. The file has no header; C64 OS tells the two sizes apart by the length.
- C64 OS: signs at 55, colours at 1,055, background at 2,056, then the shapes of the characters.
- Petmate, from GoDot's description: five bytes for the width, the height, the colour of the border, the background and the set of characters (1 for capitals and graphics, 0 for capitals and small letters), then 1,000 signs and 1,000 colours. The size in the table is the sum of these parts. The file has no load address.

## Open questions and notes

- These are several formats on one page. They could be split.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11603](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11603)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
- [PETSCII Editor](https://petscii.krissz.hu/)
- [C64 OS weblog: Image File Formats](https://www.c64os.com/post/imageformats)
- [PETSCII](https://en.wikipedia.org/wiki/PETSCII)
- [GoDot: PETSCII loader](https://www.godot64.de/german/l_petscii.htm)
