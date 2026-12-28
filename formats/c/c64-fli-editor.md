---
id: c64-fli-editor
name: "C64 FLI Editor"
also_known_as: []
kinds: ["raster"]
extensions: ["fed"]
mime_types: []
platforms: ["Commodore 64"]
developers: []
first_released: "~1989"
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

# C64 FLI Editor

A picture from FLI Editor, an early program for a trick that shows more colours on the Commodore 64.

## How to recognise it

There is no signature. The file has exactly 17,665 bytes. The extension is `.fed`.

## Versions and variants

One version is known.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: hires FLI, 192 lines |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeFed`

## Samples

None recorded yet.

## Original software

- [FLI Editor](https://archive.org/details/d64_FLI_Editor_1992_Faces) (Faces, 1992): a disk image
- [FLI Editor](https://archive.org/download/Commodore_C64_TOSEC_2012_04_23/Commodore_C64_TOSEC_2012_04_23.zip/Commodore%20C64%20%5BTOSEC%20v2012-04-23%5D/Applications/Commodore%20C64%20-%20Applications%20-%20%5BPRG%5D%20%28TOSEC-v2012-04-14_CM%29/FLI%20Editor%20%281989%29%28Saga%29.zip) (Saga, 1989): from TOSEC's collection
- [FLI Editor 3.2](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/FLI-Editor-v3.2.prg) (Dolphins, 1989)

Which of the programs with this name writes `.fed` files isn't known.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line

## Technical specification

From RECOIL's source. After the load address (2 bytes) come lists for each line, one with the background and one for the colours at the left edge. At 258 is a table with a colour for each square, at 1,282 eight tables of 1,024 bytes with two more colours for each line, and at 9,474 the pixels, 2 bits each. The picture shows 148 × 200 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source that could be opened; the first survey named <https://csdb.dk/release/?id=222856>, a site that refuses automated readers
- [recoil: `recoil.fu` line 11134](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11134)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
