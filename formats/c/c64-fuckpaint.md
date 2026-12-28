---
id: c64-fuckpaint
name: "C64 Fuckpaint"
also_known_as: []
kinds: ["raster"]
extensions: ["fp"]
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

# C64 Fuckpaint

A picture for the Commodore 64 from a drawing program of this name. Two images are shown in turn, one moved by half a pixel, so that colours mix and the picture looks finer.

## How to recognise it

There is no signature. The file has exactly 19,266 bytes. The extension is `.fp`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: multicolour with colours for each line, one size |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeFp` and `DecodeMciLike`

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org, the names in TOSEC's collection for the Commodore 64 and the directory of [zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) gave nothing for the name. csdb.dk refuses automated readers.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the same mode of the computer, without the trick

## Technical specification

From RECOIL's source. The two images start at 3,074 and 11,266, and their colour tables at 1,026 and 2,050. A third table at offset 2 and the background at 11,074 serve both. Each image has 160 × 200 pixels, 2 bits each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11062](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11062)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
