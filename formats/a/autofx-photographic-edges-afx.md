---
id: autofx-photographic-edges-afx
name: "AutoFX PhotoGraphic Edges AFX"
also_known_as: []
kinds: ["raster"]
extensions: ["afx"]
mime_types: []
platforms: []
developers: []
first_released: "~1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["autoFX"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["date", "versions", "specification"]
---

# AutoFX PhotoGraphic Edges AFX

No description yet.

## How to recognise it

Names other tools give it: `Auto/FX Image`, `Auto F/X :afx:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: real sample files; twelve samples; pulls out the picture JPEG by the offset in the header; the edge settings are not read; own claims: written files checked with XnView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: autoFX](https://sembiance.com/fileFormatSamples/image/autoFX/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AutoFx`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AutoFx)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 52
