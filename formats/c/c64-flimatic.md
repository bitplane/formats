---
id: c64-flimatic
name: "C64 Flimatic"
also_known_as: []
kinds: ["raster"]
extensions: ["flm"]
mime_types: []
platforms: ["Commodore 64"]
developers: ["Shape"]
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
needs: ["date", "samples"]
---

# C64 Flimatic

A picture from Flimatic, a drawing program for the Commodore 64.

## How to recognise it

There is no signature. The extension is `.flm`. A plain file has 17,410 bytes.

## Versions and variants

Plain and packed files both exist, with the same extension.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: plain, and packed from the end |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu), `DecodeFlm`

## Samples

None recorded yet.

## Original software

- [Shape FLImatic 3.7](https://archive.org/details/d64_Shape_FLImatic_v3.7_19xx_Shape) (Shape): a disk image
- [FLI Matic 3.7](https://archive.org/details/d64_FLI_Matic_v3.7_19xx_Shape) (Shape): another copy

## Related formats

- [FLI](../f/flexible-line-interpretation.md): the trick that it uses, new colours for each line

## Technical specification

From RECOIL's source. A plain file has a table with a colour for each square at 2, after the load address, at 1,026 eight tables of 1,024 bytes with two more colours for each line, and at 9,218 the pixels. The background is at 17,281. A packed file is read from its end to its start: the last byte is a mark. When the mark comes up, the next two bytes are a length (0 means 256) and the value to repeat. All other bytes stand for themselves. The picture is also written from its end to its start, 17,280 bytes without the load address, so all places in it are 2 less. Reading stops before the first two bytes of the file. If the first 1,000 bytes are all zero after unpacking, RECOIL shows 296 × 200 pixels with two colours per group of 8, else 148 × 200 with 2 bits each.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 11227](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L11227)
- [recoil: `recoil.fu`](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu)
