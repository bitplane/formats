---
id: bodypaint-3d
name: "BodyPaint 3D"
also_known_as: []
kinds: ["raster"]
extensions: ["b3d"]
mime_types: []
platforms: []
developers: []
first_released: "~1999"
date_basis: "estimate, with a sourced limit of >=1990"
registry_ids:
  just_solve: "BodyPaint 3D"
  pronom: ["fmt/1181"]
  wikidata: []
  loc: []
  dexvert: ["b3dImage"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["date", "versions", "specification"]
---

# BodyPaint 3D

BodyPaint 3D is an image and texture editor designed for use by 3D artists. Its native B3D format is apparently actually a 2D image format, but the images are intended to be imported into 3D modeling software for use on objects therein (where they are transformed to appear as if they are actually on a 3D object seen with proper perspective and angle).

This file format is unrelated to the [Blitz3D Model](https://fileformats.archiveteam.org/wiki/Blitz3D_Model) format or [BVE object formats](https://fileformats.archiveteam.org/wiki/BVE_object_formats), which also use a .b3d extension.

## How to recognise it

Names other tools give it: `B3D :b3d:`.

## Versions and variants

As PRONOM lists them:

| Name | Version | PRONOM |
|---|---|---|
| Bodypaint 3D | not given | [fmt/1181](https://pronom.nationalarchives.gov.uk/fmt/1181) |

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: walks the tag stream and decompresses the painted bitmap; not independently checked |
| XnView | stored pictures only |

PNGCrushCS says its layout came from: real sample files (ten samples).

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor)
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) (This seems to the unnamed "B3D" format supported by XnView. The level of support is unknown.)

## Documentation

### More links

- [Official site](http://www.maxon.net/products/bodypaint-3d/why-this-package.html)

## Samples

- [dexvert samples: b3dImage](https://sembiance.com/fileFormatSamples/image/b3dImage/)

## Original software

- Where: R3 on archive.org

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Cinema_4D>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/BodyPaint_3D), CC0
- <https://github.com/Hawkynt/PNGCrushCS/tree/main/Hawkynt.FileFormats.Images/Formats/BodyPaint3D>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 63
- <https://archive.org/details/bodypaint_3d_r3>
