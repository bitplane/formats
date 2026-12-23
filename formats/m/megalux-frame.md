---
id: megalux-frame
name: "Megalux Frame"
also_known_as: []
kinds: ["raster"]
extensions: ["frm"]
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
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification", "samples"]
---

# Megalux Frame

No description yet.

## How to recognise it

Not recorded yet.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| FFmpeg (C, open source) | decodes the picture: frm demuxer, five pixel layouts; PNGCrushCS says XnView starts the picture 16 bytes later than FFmpeg does, so one of them may be shifted |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; one of the five pixel layouts; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://www.xnview.com/en/nconvert/>

## Samples

None recorded yet.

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
- [ffmpeg: `libavformat/frmdec.c`](https://github.com/FFmpeg/FFmpeg/blob/2f9b44c128c0c386325982e55d1fabb22c408c40/libavformat/frmdec.c)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/MegaluxFrame`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/MegaluxFrame)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 272
