---
id: j6i
name: "J6I"
also_known_as: []
kinds: ["raster"]
extensions: ["j6i"]
mime_types: []
platforms: []
developers: []
first_released: "~1998"
date_basis: "sourced"
registry_ids:
  just_solve: "J6I"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["ricohJ6I"]
opened_by: "open tool"
status: draft
needs: ["versions", "specification"]
---

# J6I

J6I is a format used in Ricoh digital cameras, and was once in common use, though not any more. It is one of the many formats for which any attempt at a search for details results mostly in scads of the cookie-cutter sites that sprout up like kudzu to "document" every file format, but are exceedingly short in actually useful information. By putting this page here, we've probably added one more not-so-much-information page to that bunch, but at least it's a wiki so that if you do happen to have a bit more to say, you can edit it yourself to add it and help future information-seekers.

The format is apparently related to [JPEG](../j/jpeg.md), but given some proprietary twists.

J6I files are created by Ricoh RDC-2 and Ricoh RDC-2E. Maybe other models too. Format was in use around 1998. It seems this is just a JPEG with a custom header added before it. The header contains date. The image is saved in weird proportions 1:2. Which means the height needs to be doubled in order to display properly.
It's possible that Arcsoft's Photostudio 2.0 can convert JPEG images into J6I.
Ricoh RDC-2E captures images in resolution 768 x 576.

[Konvertor](https://fileformats.archiveteam.org/wiki/Konvertor) supposedly supports it.
[XnView](https://fileformats.archiveteam.org/wiki/XnView) is reported to support it.

## How to recognise it

Names other tools give it: `Ricoh digital camera image`, `Ricoh Digital Camera :j6i:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg (C, open source) | decodes the picture: listed under JPEG as "Ricoh J6I" |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: not stated; own claims: written files checked with ffmpeg, IrfanView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

[Tom's Viewer](https://fileformats.archiveteam.org/wiki/Tom%27s_Viewer)

## Documentation

None found yet.

## Samples

- [dexvert samples: ricohJ6I](https://sembiance.com/fileFormatSamples/image/ricohJ6I/)

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/J6I>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/J6I), CC0
- `sources/p2/wuimg_FORMATS.txt` (survey file; public link needed)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/RicohJ6i`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/RicohJ6i)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 389
