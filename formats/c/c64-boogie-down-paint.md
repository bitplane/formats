---
id: c64-boogie-down-paint
name: "C64 Boogie Down Paint"
also_known_as: ["BDP"]
kinds: ["raster"]
extensions: ["bdp"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~2006"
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

# C64 Boogie Down Paint

A picture from Boogie Down Paint, a drawing program for the Commodore 64.

## How to recognise it

Files of version 5 have the text `BDP 5.00` at offset 2. An older kind has `02 04 10 36 30 30` there. The first kind has no signature. The extension is `.bdp`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| Oldest | not found | Packed with the bytes `FE` and `FF` as marks | [RECOIL](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu) |
| Second | not found | Packed with one mark, which stands in the header | as above |
| 5.00 | not found | Two marks, for short and long runs | as above |

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: several kinds told by header, packed or not |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeBdp`

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org, the names in TOSEC's collection for the Commodore 64 and the directory of [zimmers.net](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/) gave nothing for the name. csdb.dk refuses automated readers.

## Related formats

- [KoalaPainter](../k/koalapainter.md): the picture after unpacking

## Technical specification

From RECOIL's source. The unpacked data has 10,001 bytes, the same as a KoalaPainter picture without its load address: 160 × 200 pixels with 16 colours.

- Oldest: the data starts at offset 2. `FF` is followed by a count (1 byte, 0 means 256) and the byte to repeat. `FE` is followed by a count of 2 bytes, low byte first, and that many plain bytes. RECOIL accepts nothing else.
- Second: the mark is at offset 8 and the data starts at 10. After a mark come the count (1 byte, 0 means 256) and the value. All other bytes stand for themselves.
- 5.00: the marks are at offsets 10 and 11 and the data starts at 12. Both are followed by a count and the value to repeat. The first has a count of 1 byte (0 means 256), the second one of 2 bytes, low byte first. All other bytes stand for themselves.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 10896](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10896)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
