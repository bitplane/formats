---
id: c64-muifli-editor
name: "C64 MUIFLI Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["mui"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~2007"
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

# C64 MUIFLI Editor

Two MUFLI pictures for the Commodore 64 in one file. They are shown in turn, so that their colours mix.

## How to recognise it

There is no signature. The file has exactly 44,034 bytes. The extension is `.mui`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, 44,034 bytes, two frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeMui`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MUFLI Editor](../c/c64-mufli-editor.md): the single picture

## Technical specification

From RECOIL's source. The first picture is stored as in a MUFLI file. The second is in two pieces, at 32,770 and 22,018. Both show 296 × 200 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 12356](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12356)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
