---
id: c64-fli-designer-2
name: "C64 FLI Designer 2"
also_known_as: []
kinds: ["raster"]
extensions: ["fd2"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1990"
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

# C64 FLI Designer 2

A picture from FLI Designer 2, a drawing program for the Commodore 64. It shows more colours than the computer normally can.

## How to recognise it

There is no signature. The file has exactly 17,218 bytes. The extension is `.fd2`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 17,218 or 17,409 bytes, multicolour FLI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeFli`

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [C64 FLI raw screen](../c/c64-fli-raw-screen.md): the same layout with a longer file

## Technical specification

From RECOIL's source. After the load address (2 bytes) come 1,000 bytes with a colour for each square, at 1,026 eight tables of 1,024 bytes with two more colours for each line of a square, and at 9,218 the pixels, 2 bits each. The picture shows 148 × 200 pixels. The background is black.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=98073>, a site that refuses automated readers
- [recoil: `recoil.fu` line 11179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11179)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
