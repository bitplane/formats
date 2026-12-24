---
id: nec-pc-98-ebd
name: "NEC PC-98 EBD"
also_known_as: []
kinds: ["raster"]
extensions: ["ebd"]
mime_types: []
platforms: ["NEC PC-98"]
developers: []
first_released: "~1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["necEBD"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "documentation", "original software"]
---

# NEC PC-98 EBD

A plain picture for NEC's PC-98 computers, 640 pixels wide with 16 colours. The program it comes from was not found.

## How to recognise it

There is no signature. The length of the file is 48 bytes plus 320 bytes for each row. The extension is `.ebd`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: 16 colours, plain planes, 640 wide |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. The layout here comes from RECOIL's source.

## Samples

- [dexvert samples: necEBD](https://sembiance.com/fileFormatSamples/image/necEBD/)

## Original software

None recorded yet.

## Related formats

- [SWF EBD embroidery](../s/swf-ebd-embroidery.md): a stitch file for embroidery machines with the same ending, not related

## Technical specification

From RECOIL's source. The palette comes first: 16 colours of 3 bytes, in the order red, green, blue. Then come the rows. Each row has four planes of 80 bytes, one after another. The height is worked out from the length of the file.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 9555](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L9555)
