---
id: msx2-interlaced-screen-5-8
name: "MSX2 interlaced Screen 5-8"
also_known_as: []
kinds: ["raster"]
extensions: ["s15", "s16", "s17", "s18"]
mime_types: []
platforms: ["MSX2"]
developers: []
first_released: "~1985"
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

# MSX2 interlaced Screen 5-8

The second half of a picture for MSX2 computers with twice as many rows as normal. The first half is an ordinary [MSX BASIC](../m/msx-basic-graphics.md) file, such as `.sc5`.

## How to recognise it

Begins with `FE 00 00`, like the first half. The extension is `.s1` and the last digit of the screen mode.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | puts both halves together when it opens the first one |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found. RECOIL's source is the only description.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [MSX BASIC graphics](../m/msx-basic-graphics.md): the first half, and the layout of both

## Technical specification

Each half has 212 rows. The computer shows them in turn, one half a row lower than the other, so that the picture seems to have 424 rows.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [recoil: `recoil.fu` line 7832](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L7832)
