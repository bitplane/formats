---
id: c64-cfli-designer
name: "C64 CFLI Designer"
also_known_as: ["CFLI"]
kinds: ["raster"]
extensions: ["cfli"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Chromance"]
first_released: "1991"
date_basis: "sourced: the year of version 1.0 in the TOSEC collection"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cfliDesigner"]
opened_by: "open tool"
status: researched
needs: []
---

# C64 CFLI Designer

A picture with four times the usual detail in colour for the Commodore 64: every small group of dots can have its own colour. It was made with CFLI Designer.

## How to recognise it

There is no signature. The file has exactly 8,170 bytes. The extension is `.cfli`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 8,170 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeCfli`

## Samples

- [dexvert samples: cfliDesigner](https://sembiance.com/fileFormatSamples/image/cfliDesigner/)

## Original software

- [CFLI Designer 1.0](https://archive.org/download/Commodore_C64_TOSEC_2012_04_23/Commodore_C64_TOSEC_2012_04_23.zip/Commodore%20C64%20%5BTOSEC%20v2012-04-23%5D/Applications/Commodore%20C64%20-%20Applications%20-%20%5BPRG%5D%20%28TOSEC-v2012-04-14_CM%29/CFLI%20Designer%20v.1.0%20%281991%29%28Chromance%29.zip) (Chromance, 1991): from TOSEC's collection

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses

## Technical specification

From RECOIL's source. The picture shows 296 × 200 pixels. After the load address (2 bytes) come eight tables of 1,024 bytes, one for each line of a square. A byte holds two colours for a group of 8 pixels in one line, and odd and even pixels take one each. There is no picture data; the pattern of pixels is always the same.

## Open questions and notes

None recorded yet.

## Sources

- Date: the file name in [TOSEC's collection](https://archive.org/details/Commodore_C64_TOSEC_2012_04_23)
- [recoil: `recoil.fu` line 10603](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10603)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
