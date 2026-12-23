---
id: brooktrout
name: "Brooktrout"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["301", "302", "300", "brk"]
mime_types: []
platforms: []
developers: []
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "Brooktrout"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["brooktroutFaxImage"]
opened_by: "PNGCrushCS only"
status: draft
needs: ["date", "versions", "specification"]
---

# Brooktrout

Brooktrout is an image format for storing fax images.

## How to recognise it

Names other tools give it: `Brooktrout 301 :brk:`, `Brooktrout fax image`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: the 301 form; fax coding from a fixed boundary; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: not stated.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [dexvert samples: brooktroutFaxImage](https://sembiance.com/fileFormatSamples/image/brooktroutFaxImage/)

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
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Brooktrout), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/BrooktroutFax`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/BrooktroutFax)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 75
