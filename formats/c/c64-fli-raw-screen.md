---
id: c64-fli-raw-screen
name: "C64 FLI raw screen"
also_known_as: []
kinds: ["raster"]
extensions: ["fli"]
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

# C64 FLI raw screen

A copy of the memory of a Commodore 64 that shows a picture with the FLI trick. The file does not say which program made it.

## How to recognise it

There is no signature. The extension is `.fli`. RECOIL takes files of 17,218 and 17,409 bytes for this kind.

## Versions and variants

Other files with the extension `.fli` are pictures from FLI Graph; RECOIL tells them apart by size.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: two sizes, multicolour FLI; the program is not named |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeFli`

## Samples

None recorded yet.

## Original software

- [FLI Editor](https://archive.org/details/d64_FLI_Editor_1992_Faces) (Faces, 1992): a disk image
- [FLI Editor](https://archive.org/download/Commodore_C64_TOSEC_2012_04_23/Commodore_C64_TOSEC_2012_04_23.zip/Commodore%20C64%20%5BTOSEC%20v2012-04-23%5D/Applications/Commodore%20C64%20-%20Applications%20-%20%5BPRG%5D%20%28TOSEC-v2012-04-14_CM%29/FLI%20Editor%20%281989%29%28Saga%29.zip) (Saga, 1989): from TOSEC's collection
- [FLI Editor 3.2](https://www.zimmers.net/anonftp/pub/cbm/c64/graphics/editors/FLI-Editor-v3.2.prg) (Dolphins, 1989)

These programs make pictures with the FLI trick. Whether one of them writes this kind of file isn't known.

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line
- [FLI Designer 2](../c/c64-fli-designer-2.md): the same layout

## Technical specification

From RECOIL's source. After the load address (2 bytes) come 1,000 bytes with a colour for each square, at 1,026 eight tables of 1,024 bytes with two more colours for each line of a square, and at 9,218 the pixels, 2 bits each. The picture shows 148 × 200 pixels.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11179](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11179)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
