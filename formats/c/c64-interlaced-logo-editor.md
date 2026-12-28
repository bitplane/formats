---
id: c64-interlaced-logo-editor
name: "C64 Interlaced Logo Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["ile"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1995"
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

# C64 Interlaced Logo Editor

A wide, low picture for the Commodore 64, meant for titles. Two images are shown in turn so that their colours mix.

## How to recognise it

There is no signature. The file has exactly 4,098 bytes. The extension is `.ile`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: one size, two frames of 48 lines |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeIle`

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org, the names in TOSEC's collection for the Commodore 64 and the directory of [zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) gave nothing for the name. csdb.dk refuses automated readers.

## Related formats

- [Centauri Logo-Editor](../c/centauri-logo-editor.md): another format for titles

## Technical specification

From RECOIL's source. After the load address (2 bytes) comes one image of 320 × 48 pixels, at 2,050 the other, moved by one pixel. Both use the same four colours, whose numbers are at 4,094.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=98590>, a site that refuses automated readers
- [recoil: `recoil.fu` line 10588](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10588)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
