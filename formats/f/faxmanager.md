---
id: faxmanager
name: "FaxManager"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["fmf"]
mime_types: []
platforms: []
developers: ["Data Techniques"]
first_released: "?1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "FaxManager"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["faxMan"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "original software"]
---

# FaxManager

A fax format by Data Techniques, known as FaxMan. The one sample looked at is a [TIFF](../t/tiff.md) file with its first two bytes changed.

## How to recognise it

Extension `.fmf`. Files begin with `FF`, `2A 00` (TrID, from 3 files); the text `Man by Data Techniques` is also inside.

Names other tools give it: `Fax man :fmf:`, `FaxMan/ImageMan image`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: faxMan](https://sembiance.com/fileFormatSamples/image/faxMan/)

## Original software

None recorded yet.

## Related formats

- [TIFF](../t/tiff.md): the files are built the same way

## Technical specification

The header of one sample reads as a little-endian TIFF directory for a page of 1,728 by 2,156 pixels, packed with CCITT Group 3. Only the first two bytes differ: `FF` instead of `II`.

## Open questions and notes

- Changing the first two bytes to `II` should let any TIFF reader open the file. This was not tried
- PNGCrushCS has a reader with this name. No source was found for the header it expects, so it is not counted as a reader here.

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FaxManager), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 150
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/FaxMan`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/FaxMan)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FaxMan/ImageMan image)
