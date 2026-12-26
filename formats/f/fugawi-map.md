---
id: fugawi-map
name: "Fugawi map"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["fx3"]
mime_types: []
platforms: []
developers: []
first_released: "~1995"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software"]
---

# Fugawi map

A map file of Fugawi, a navigation program. According to PNGCrushCS, it is a [TIFF](../t/tiff.md) picture with another extension.

## How to recognise it

Extension `.fx3`. If the description is right, files begin like TIFF files.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | reads the picture as a TIFF; the map position is lost |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md)

## Technical specification

No layout of its own was found. If PNGCrushCS is right, see [TIFF](../t/tiff.md).

## Open questions and notes

PNGCrushCS also quotes the developer of Global Mapper saying that the files are TIFF. Fugawi's own site asks automated programs to stay away, so it was not opened.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Tiff`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Tiff)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 163
