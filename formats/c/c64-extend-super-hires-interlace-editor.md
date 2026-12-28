---
id: c64-extend-super-hires-interlace-editor
name: "C64 Extend Super Hires Interlace Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["esh"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Vermes"]
first_released: "1995"
date_basis: "sourced: the year of the program in the TOSEC collection"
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

# C64 Extend Super Hires Interlace Editor

A picture for the Commodore 64 made of two images shown in turn, so that their colours mix. Movable objects (sprites) lie on top and add colours.

## How to recognise it

There is no signature. The extension is `.esh`. The third byte is zero in a plain file, which has 20,454 bytes.

## Versions and variants

Plain and packed files both exist, with the same extension.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain and packed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeEsh` and `DecodeEshUnpacked`

## Samples

None recorded yet.

## Original software

- [ESHI Editor](https://archive.org/download/Commodore_C64_TOSEC_2012_04_23/Commodore_C64_TOSEC_2012_04_23.zip/Commodore%20C64%20%5BTOSEC%20v2012-04-23%5D/Applications/Commodore%20C64%20-%20Applications%20-%20%5BPRG%5D%20%28TOSEC-v2012-04-14_CM%29/ESHI%20Editor%20%281995%29%28Vermes%29.zip) (Vermes, 1995): from TOSEC's collection
- [Page in the Commodore 64 Scene Database](https://csdb.dk/release/?id=143803) (not checked: the site refuses automated readers)

## Related formats

- [Super Hires Interlace Editor](../c/c64-super-hires-interlace-editor.md): the same for a narrower picture

## Technical specification

From RECOIL's source. The picture has 192 × 200 pixels. Unpacked, the pixels of the two images start at offsets 3 and 4,803. In a packed file the packing starts at offset 3: a byte below 128 says how many plain bytes follow, a higher one how often the next byte is repeated.

## Open questions and notes

None recorded yet.

## Sources

- Date: the file name in [TOSEC's collection](https://archive.org/details/Commodore_C64_TOSEC_2012_04_23)
- [recoil: `recoil.fu` line 11844](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11844)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
