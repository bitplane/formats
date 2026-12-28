---
id: fugawi-map
name: "Fugawi map"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["fx3", "fxf", "fx4"]
mime_types: []
platforms: []
developers: ["Northport Systems"]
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
needs: ["date", "samples"]
---

# Fugawi map

A map file of Fugawi, a navigation program. According to PNGCrushCS, it is a [TIFF](../t/tiff.md) picture with another extension.

## How to recognise it

Extension `.fxf` (Fugawi 2), `.fx3` (Fugawi 3) or `.fx4`. If the description is right, files begin like TIFF files.

## Versions and variants

- `.fxf`: maps of Fugawi 2
- `.fx3`: maps of Fugawi 3
- `.fx4`: newer

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | reads the picture as a TIFF; the map position is lost |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

The maker's own description was not found. Two German manuals of other map programs speak of the files:

- [Karten](https://archive.org/details/manualzilla-id-6802657): its program imports all three kinds and tells them apart
- [Downloaden](https://archive.org/details/manualzilla-id-6723763): says that `.fxf` and `.fx3` are TIFF pictures packed with PackBits, with the data on their place added at the end. Renamed to `.tif` they open in other programs, without the place

## Samples

None recorded yet.

## Original software

- [Fugawi Digital Maps](https://archive.org/details/uswest-3) (2001), a disc by Northport Systems. By its list of contents it has heights and bitmaps, but no `.fx3` files. It was not opened for this page.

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
- [Karten](https://archive.org/details/manualzilla-id-6802657)
- [Downloaden](https://archive.org/details/manualzilla-id-6723763)
- [Fugawi Digital Maps](https://archive.org/details/uswest-3)
