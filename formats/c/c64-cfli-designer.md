---
id: c64-cfli-designer
name: "C64 CFLI Designer"
also_known_as: ["CFLI"]
kinds: ["raster"]
extensions: ["cfli"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1991"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["cfliDesigner"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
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

None recorded yet.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses

## Technical specification

From RECOIL's source. The picture shows 296 × 200 pixels. After the load address (2 bytes) come eight tables of 1,024 bytes, one for each line of a square. A byte holds two colours for a group of 8 pixels in one line, and odd and even pixels take one each. There is no picture data; the pattern of pixels is always the same.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source; the first survey named a page on csdb.dk, a site that refuses automated readers, so it could not be checked
- [recoil: `recoil.fu` line 10603](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10603)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
