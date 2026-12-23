---
id: clo-picture
name: "Cloé picture"
also_known_as: []
kinds: ["raster"]
extensions: ["clo", "cloe"]
mime_types: []
platforms: []
developers: []
first_released: ">=1997"
date_basis: "sourced"
registry_ids:
  just_solve: "Cloé picture"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "PNGCrushCS only"
status: draft
needs: ["versions", "samples"]
---

# Cloé picture

Cloé picture (also spelled CLOE or cloe) is a raster graphics format associated with the Cloé ray-tracer software by Pierre-e Gougelet (better known as the author of [XnView](https://fileformats.archiveteam.org/wiki/XnView)).

It supports images whose samples are 8-bit integers, 16-bit integers, or floating point numbers.

## How to recognise it

Files start with ASCII "`CLOEII`" or "`CLOEMM`", followed by `0x8b 0x8b`, `0x8c 0x8c`, or `0x8d 0x8d`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: not stated; no outside check claimed |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [Cloé](http://cloe.xnview.com/)

## Documentation

- [docrtf.zip](http://cloe.xnview.com/html/download/docrtf.zip) → CLOE.RTF, p. 76–77 (in French)

- Notes: CLOE.RTF, pages 76-77, in French, by the author of XnView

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

- Date: <http://fileformats.archiveteam.org/wiki/Clo%C3%A9_picture>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Clo%C3%A9_picture), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Cloe`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Cloe)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 92
- <http://cloe.xnview.com/html/download/docrtf.zip>
