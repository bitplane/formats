---
id: imaging-fax
name: "Imaging Fax"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["g3n"]
mime_types: []
platforms: []
developers: []
first_released: "?1994"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Imaging Fax"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["imagingFax"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# Imaging Fax

Imaging Fax is an image format for storing fax images. Possibly TIFF based?

## How to recognise it

Names other tools give it: `TIFF :g3n:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| TIFF readers (libtiff, Pillow and others) | decodes the picture: the sample is an ordinary Group 3 TIFF with a different extension (header read, not tried) |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [dexvert samples: imagingFax](https://sembiance.com/fileFormatSamples/image/imagingFax/)

## Original software

None recorded yet.

## Related formats

- Compression: TIFF, CCITT Group 3

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS's ImagingFax entry uses a made-up "IMFX" header
- not credited

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Imaging_Fax), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 209
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/ImagingFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/ImagingFax)
