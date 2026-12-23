---
id: fit-image
name: "FIT image"
also_known_as: []
kinds: ["raster"]
extensions: ["fit"]
mime_types: []
platforms: []
developers: []
first_released: "?1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fitImage"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# FIT image

No description yet.

## How to recognise it

Names other tools give it: `FIT :fit:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| GDAL FIT driver (C++, open source) | decodes the picture: its header check accepts IT01 and IT02; read in the 3.8.0 source; the driver directory is not in the local copy of the current tree |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: real sample files; one sample; no outside check claimed |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>
- Notes: iflFIT manual page: Silicon Graphics' own format for its ImageVision library, "primarily intended as a programming example"

## Samples

- [dexvert samples: fitImage](https://sembiance.com/fileFormatSamples/image/fitImage/)
- begins "IT01"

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
- <https://raw.githubusercontent.com/OSGeo/gdal/v3.8.0/frmts/fit/fitdataset.cpp>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/It01`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/It01)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 146
- <https://nixdoc.net/man-pages/IRIX/man3/iflFIT.3.html> samples/fitImage
