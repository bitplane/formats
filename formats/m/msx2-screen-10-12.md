---
id: msx2-screen-10-12
name: "MSX2+ Screen 10 / 12 (YJK)"
also_known_as: []
kinds: ["raster"]
extensions: ["sca", "scb", "sra", "scc", "srs", "yjk", "s1a", "s1c"]
mime_types: []
platforms: ["MSX2+"]
developers: []
first_released: "~1988"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# MSX2+ Screen 10 / 12 (YJK)

Pictures from MSX2+ computers with up to 19,268 colours at 256×212 pixels, saved straight from the video chip's memory.

## How to recognise it

Plain files begin with `FE 00 00`. The extensions `.sca`, `.scb` and `.sra` are for screen 10, and `.scc`, `.srs` and `.yjk` for screen 12.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes plain and packed files, also with the second half (`.s1a`, `.s1c`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MSX BASIC graphics](../m/msx-basic-graphics.md): the same kind of file for other screens; that page lists these screens too
- [MSX2+ GLA / GLB / GLC / GLS](../m/msx2-gla-glb-glc-gls-screen.md): pieces of such pictures

## Technical specification

From RECOIL's source. After a header of seven bytes comes one byte per pixel, with 192, 212 or 256 rows. Every four pixels share two colour values, called J and K, and each pixel has its own brightness, Y, with five bits.

In screen 10 the lowest brightness bit is a switch: when it is set, the pixel takes one of 16 fixed colours. These may be in a file with the same name and `.pla`.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 8184](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L8184)
