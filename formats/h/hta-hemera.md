---
id: hta-hemera
name: "HTA (Hemera)"
also_known_as: []
kinds: ["raster"]
extensions: ["hta"]
mime_types: []
platforms: []
developers: []
first_released: "late 1990s"
date_basis: "sourced"
registry_ids:
  just_solve: "HTA (Hemera)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# HTA (Hemera)

.HTA is a file format associated with products from Hemera Technologies. An HTA file contains a collection of thumbnail images, and is usually named "thumbs.hta".

## How to recognise it

An HTA file starts with bytes `89 'H' 'T' 'A' 0d 0a 1a 0a`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| deark (C, open source) | unpacks the pictures inside: takes out the PNG or GIF thumbnails |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: XnView's converter; own claims: written files checked with XnView, IrfanView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)
- [deark](https://entropymine.com/deark/)

## Documentation

None found yet.

## Samples

- [Photo Clip Art 10,000](https://archive.org/details/photo-clip-art-10000) → Data/Photo Clip Art 10,000/thumbs.hta (GIF)
- [PC Answers #87](https://archive.org/details/pc-answers-87) → graphics/HEMERA/INSTALL/THUMBS.HTA (PNG)
- [PC Format issue 112](https://archive.org/details/pc-format-112_202204) → 101/Creative/PoGd63/INSTALL/THUMBS.HTA (PNG)
- [dexvert samples: hemeraThumbnailsArchive](https://sembiance.com/fileFormatSamples/archive/hemeraThumbnailsArchive/)

## Original software

None recorded yet.

## Related formats

- [Hemera Photo-Object](../h/hemera-photo-object.md)

## Technical specification

Not written yet.

What the ArchiveTeam wiki says:

### Format details

HTA is a simple container format for embedded image files in some standard format. Internal formats of [PNG](../p/png.md) and [GIF](../g/gif.md) have been observed.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/HTA_(Hemera)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/HTA_(Hemera)), CC0
- [deark's format list](https://github.com/jsummers/deark/blob/316a2c52a3c54ec7fc81a211f2ffd376329026c0/formats.txt)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Hta`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Hta)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 190
