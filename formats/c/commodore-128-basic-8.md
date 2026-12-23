---
id: commodore-128-basic-8
name: "Commodore 128 BASIC 8"
also_known_as: ["BRUS"]
kinds: ["raster"]
extensions: ["brus", "pict"]
mime_types: []
platforms: ["Commodore 128"]
developers: ["Walrusoft", "Patech Software"]
first_released: "1986"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Commodore 128 BASIC 8

Pictures from BASIC 8, which gave the Commodore 128 more commands for graphics. Louis Wallace and David Darus of Walrusoft wrote it, and Patech Software sold it.

## How to recognise it

The files have `BRUS` at 2.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | decodes the picture: packed brush, header BRUS, up to 720 by 700 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/BASIC_8>

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [I Paint](../c/commodore-128-i-paint.md): the same format with colours added

## Technical specification

From RECOIL's source. After `BRUS` come a 4 at byte 6, a 1 at 10 and a 2 at 11. Byte 12 has the width in groups of 8 pixels, up to 90. Bytes 13 and 14 have the height, low byte first, up to 700. The packed pixels start at 18, one bit each, in black and white.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/BASIC_8>
- [recoil: `recoil.fu` line 10245](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L10245)
