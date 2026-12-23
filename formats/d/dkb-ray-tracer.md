---
id: dkb-ray-tracer
name: "DKB ray tracer (dis)"
also_known_as: []
kinds: ["raster"]
extensions: ["dis"]
mime_types: []
platforms: ["Amiga", "DOS", "Unix"]
developers: ["David Buck", "Aaron Collins"]
first_released: "~1989"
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

# DKB ray tracer (dis)

The "dump" output of DKBTrace, the ray tracer by David Buck and Aaron Collins that later became POV-Ray. It is a 24-bit picture in the same format as the [QRT ray tracer](../q/qrt-ray-tracer-bitmap.md)'s.

## How to recognise it

Extension `.dis`. No signature: the first four bytes are the width and height.

## Versions and variants

DKBTrace could also write a "raw" format (three files, `.red`, `.grn` and `.blu`) and 24-bit Targa.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |
| PNGCrushCS (C#, LGPL-3.0) | reads and writes `.dis` files under the name Vivid; checked by its author against XnView's DKB reader |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

Readers of the QRT format should also work; see [QRT Ray Tracer bitmap](../q/qrt-ray-tracer-bitmap.md).

## Documentation

- [DKBTrace 2.12 manual](https://github.com/OS2World/APP-GRAPHICS-Dkbtrace/blob/master/dkb212dc/dkb212.doc) (text): `+fd` writes the "dump format (QRT-style)"
- [TGA2Dump](https://github.com/OS2World/APP-GRAPHICS-Dkbtrace/blob/master/dkb212dc/tga2dump.doc), a converter that came with it

## Samples

None recorded yet.

## Original software

- [DKBTrace 2.12](https://github.com/OS2World/APP-GRAPHICS-Dkbtrace); writes the format
- [DKBTrace 2.12, AGPL re-release](https://archive.org/details/dkb-trace212agpl) (archive.org)

## Related formats

- [QRT Ray Tracer bitmap](../q/qrt-ray-tracer-bitmap.md): the same format

## Technical specification

Uncompressed. A 2-byte width and a 2-byte height, then the rows. Each row has a 2-byte row number, then all its red values, all its green and all its blue, one byte each (row order from PNGCrushCS).

## Open questions and notes

- This is the QRT format under another name; the two pages could be merged.
- When DKBTrace first wrote this format was not found. Version 2.12 still did.

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 110
- [DKBTrace manual](https://github.com/OS2World/APP-GRAPHICS-Dkbtrace/blob/master/dkb212dc/dkb212.doc)
- [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/QRT_Ray_Tracer_bitmap)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Vivid/VividFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Vivid/VividFile.cs)
