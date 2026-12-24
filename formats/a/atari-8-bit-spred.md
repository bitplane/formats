---
id: atari-8-bit-spred
name: "Atari 8-bit SprEd"
also_known_as: ["SPR"]
kinds: ["game graphics, sprite or bitmap font"]
extensions: ["spr"]
mime_types: []
platforms: ["Atari 8-bit"]
developers: []
first_released: "~2008"
date_basis: "estimate, with a sourced limit of <=2015"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["sprEd"]
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Atari 8-bit SprEd

Moving figures (sprites) for Atari 8-bit computers, with one or more pictures for animation, from the editor SprEd.

## How to recognise it

The file starts with `Spr!`. The extension is `.spr`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Older kind | not found | Number of pictures at offset 16, height at 17 | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| Newer kind | not found | Zero at offset 16, then the same values one byte later | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: header Spr!, frames with joined or overlaid players |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeSprEd`

## Samples

- [dexvert samples: sprEd](https://sembiance.com/fileFormatSamples/image/sprEd/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From RECOIL's source. The Atari draws figures 8 pixels wide, so an image is built from 2 or 4 of them, side by side or on top of each other. The header has 19 bytes. It says if rows are doubled (offset 9), how the parts are joined (10), the gaps between them (11 to 13) and if colours change on each row (14). There are 4 figures if bit 2 of the byte at 10 is set, else 2. The background is at offset 6.

From offset 19 come the colours, one byte for each picture, first all of the first figure, then all of the next. Then the pictures, one byte per row, in the same order: all pictures of the first figure, then of the next. If bit 0 of the byte at 10 is set, the missiles (2-pixel figures) follow. If bit 0 at 14 is set, five lists of colours come last, one byte for every row of every picture; the first list is the background.

## Open questions and notes

- A newer sprite editor of the same name runs in web browsers and was announced in 2022. Whether it is related was not checked, as the forum refuses automated readers.

## Sources

- Date: [recoil: `www/news.xml`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/www/news.xml) (RECOIL 3.3.0, 2015-08-07)
- [recoil: `recoil.fu` line 17380](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L17380)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeSprEd`
- [TrID definitions](https://mark0.net/soft-trid-e.html): `SprEd Sprite`, from 3 files
