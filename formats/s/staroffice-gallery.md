---
id: staroffice-gallery
name: "StarOffice Gallery"
also_known_as: []
kinds: ["document, catalogue or container"]
extensions: ["sdg", "sdv", "thm"]
mime_types: []
platforms: []
developers: []
first_released: "~1996"
date_basis: "estimate, with a sourced limit of >=1985"
registry_ids:
  just_solve: "StarOffice Gallery"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["starOfficeGallery"]
opened_by: "open tool"
status: draft
needs: ["date", "versions", "specification"]
---

# StarOffice Gallery

StarOffice Gallery is a format associated with the StarOffice office suite, and early versions of OpenOffice.org. It is apparently for clip art, and document themes/templates. For related formats, see [StarOffice binary formats](https://fileformats.archiveteam.org/wiki/StarOffice_binary_formats).

It is usually in the form of three files, with extensions .sdg, .sdv, and .thm. The SDG file apparently contains images. The SDV file uses [Microsoft Compound File](https://fileformats.archiveteam.org/wiki/Microsoft_Compound_File) format.

## How to recognise it

Names other tools give it: `Star Office Gallery :sdg:`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| LibreOffice (C++, open source) | decodes the picture: its gallery code opens the theme and rebuilds each picture from it |
| XnView | named in its format list, depth unknown |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | preview only: layout from: not stated; thumbnails only; no outside check claimed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- <https://archive.apache.org/dist/incubator/ooo/stable/> - Old versions of OpenOffice.org
- [XnView](https://fileformats.archiveteam.org/wiki/XnView) claims to support SDG

## Documentation

None found yet.

## Samples

- [A forum thread with some samples](https://newsgroup.xnview.com/viewtopic.php?f=36&t=39611)
- [dexvert samples: starOfficeGallery](https://sembiance.com/fileFormatSamples/image/starOfficeGallery/)
- 3 local .SDG, without their .sdv and .thm partners

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/StarOffice>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/StarOffice_Gallery), CC0
- `sources/p3/galtheme.cxx` (survey file; public link needed)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 425
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Sdg`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Sdg)
