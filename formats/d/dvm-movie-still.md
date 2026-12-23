---
id: dvm-movie-still
name: "DVM movie still"
also_known_as: []
kinds: ["raster"]
extensions: ["dvm"]
mime_types: []
platforms: []
developers: []
first_released: "?1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["dvm"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# DVM movie still

DVM is a simple film format. Each frame is a small picture of up to 256 colours, and the frames follow each other without being compared.

## How to recognise it

Extension `.dvm`. Files begin with `DVM` and a letter: `F`, `Q` or `V`.

## Versions and variants

| Kind | Difference | Source |
|---|---|---|
| version 1, `DVMF` | 320 by 240 | wuimg |
| version 1, `DVMQ` | 160 by 120 | wuimg |
| later, `DVMV` | a version byte and flags for size, colours, packing, palette and text | wuimg |

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes the picture: every frame |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Described in the Encyclopedia of Graphics File Formats, according to wuimg's source; not found in the online copy

## Samples

- [dexvert samples: dvm](https://sembiance.com/fileFormatSamples/image/dvm/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Little-endian. From wuimg: `DVM` and the kind. Kind `V` then has a version byte and a flag byte: quarter or full screen, plain or packed, 1, 2, 4 or 8 bits per pixel, a palette for each frame or for the whole file, and whether there is text. Then the time per frame in milliseconds (2 bytes), the text if any, the palette if there is only one, and the frames. Palette values run from 0 to 63.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [wuimg: `src/lib/dvm.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/dvm.c)
