---
id: faxmanager
name: "FaxManager"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["fmf"]
mime_types: []
platforms: []
developers: []
first_released: "?1993"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "FaxManager"
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["faxMan"]
opened_by: "closed program only"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# FaxManager

FaxManager is an image format for storing fax images. Also possibly known as Fax man / FaxMan Jr / FaxWizard.

## How to recognise it

Names other tools give it: `Fax man :fmf:`, `FaxMan/ImageMan image`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

### Software listed by the ArchiveTeam wiki

Not all of these have been checked against the table above.

- [XnView](https://fileformats.archiveteam.org/wiki/XnView)

## Documentation

None found yet.

## Samples

- [dexvert samples: faxMan](https://sembiance.com/fileFormatSamples/image/faxMan/)

## Original software

None recorded yet.

## Related formats

- Compression: CCITT Group 3 in a TIFF directory

## Technical specification

Not written yet.

## Open questions and notes

- the sample is a TIFF whose first two bytes are "FF" instead of "II": its directory reads as a 1728 x 2156 Group 3 page, so a TIFF reader should need only those bytes changed (seen in the header, not tried)
- PNGCrushCS's FaxMan entry uses a made-up "FM" header
- not credited

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/FaxManager), CC0
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 150
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/FaxMan`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/FaxMan)
