---
id: c64-hcb-editor
name: "C64 HCB-editor"
also_known_as: []
kinds: ["raster"]
extensions: ["hcb"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# C64 HCB-editor

A picture for the Commodore 64 from the HCB-editor. The colours can change every four lines.

## How to recognise it

There is no signature. The file has exactly 12,148 bytes. The extension is `.hcb`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 12,148 bytes |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeHcb`

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org, the names in TOSEC's collection for the Commodore 64 and the directory of [zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) gave nothing for the name. csdb.dk refuses automated readers.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line

## Technical specification

From RECOIL's source. After the load address (2 bytes) come colour tables, two for each of the upper and lower halves of the squares, then the pixels at 4,098, 2 bits each. At 12,098 is a list of 50 backgrounds, one for every four lines. The picture shows 148 × 200 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11124](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11124)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
