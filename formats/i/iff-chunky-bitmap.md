---
id: iff-chunky-bitmap
name: "IFF Chunky bitmap (CIFF)"
also_known_as: []
kinds: ["raster"]
extensions: ["ciff"]
mime_types: []
platforms: ["Amiga"]
developers: []
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["iffChunkyBitmap"]
opened_by: "open tool"
status: researched
needs: ["date", "specification", "original software"]
---

# IFF Chunky bitmap (CIFF)

An Amiga picture format in which each pixel has its own bytes, unlike the usual ILBM format. The program that made it was not found.

## How to recognise it

Files begin with `FORM`, with `CHKYCHHD` at offset 8 (TrID, from 6 files).

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: iffChunkyBitmap](https://sembiance.com/fileFormatSamples/image/iffChunkyBitmap/)

## Original software

Not found. Aminet was searched on 28 December 2026 for "chunky", "CIFF" and "CHKY".

## Related formats

- [ILBM](../i/ilbm.md): the usual Amiga format

## Technical specification

An IFF file with a header `CHHD` and the picture in `CBDY` (TrID and wuimg).

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [wuimg: `src/auto.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (IFF Chunky bitmap)
