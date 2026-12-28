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

Not found. The titles on archive.org, the names in TOSEC's collection for the Commodore 64 and the directory of [zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) gave nothing for the name. csdb.dk refuses automated readers.

## Related formats

- [MUFLI Editor](../c/c64-mufli-editor.md): the single picture

## Technical specification

The file starts with an address of two bytes. The first picture is stored as in a [MUFLI file](../c/c64-mufli-editor.md), from offset 0. The second has the same layout but lies in two pieces:

| Offset | Size | Part of the second picture |
|---|---|---|
| 22,018 (`0x5602`) | 10,496 | its bytes 11,264 to 21,759, counted without the address |
| 32,770 (`0x8002`) | 11,264 | its bytes 0 to 11,263 |

Both show 296 × 200 pixels. The computer shows them in turn, and RECOIL gives the mean of both colours for each pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 12356](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L12356)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
