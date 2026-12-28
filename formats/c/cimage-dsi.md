---
id: cimage-dsi
name: "CImage DSI"
also_known_as: []
kinds: ["raster"]
extensions: ["dsi"]
mime_types: []
platforms: []
developers: []
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: perhaps 1992"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples"]
---

# CImage DSI

Black and white pictures named "CImage" in the format list of XnView. Nothing was found about the program or its maker.

## How to recognise it

The files start with `DI`, by PNGCrushCS.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; two-tone document page behind a 164-byte header; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

From PNGCrushCS, whose author worked it out from how XnView reads the files; there is no second source. The header has 164 bytes. The resolution is at 0x28 and 0x2A, the kind of packing at 0x84, and the width at 0x86. The picture is stored plain or packed with [CCITT Group 4](../c/ccitt-group-4.md). A set bit is white.

## Open questions and notes

- The layout has one source only.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/CImage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/CImage)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 81
