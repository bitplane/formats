---
id: arn-astronomical-research-network
name: "ARN (Astronomical Research Network)"
also_known_as: ["ARN"]
kinds: ["scientific or geospatial"]
extensions: ["arn"]
mime_types: []
platforms: ["DOS"]
developers: []
first_released: "<=1992"
date_basis: "sourced"
registry_ids:
  just_solve: "ARN (Astronomical Research Network)"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["versions"]
---

# ARN (Astronomical Research Network)

ARN is an astronomical imagery format associated with an organization named Astronomical Research Network.

## How to recognise it

The file starts with a text label. According to PNGCrushCS it has a line `SIMPLE` with a value that begins `T  / ARN PROVISION`. FITS files also start with `SIMPLE`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; text label, then 8-bit samples; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Amazing Universe](https://archive.org/details/amazing-universe), a CD-ROM by the same organisation; not a description of the format

## Samples

- [STARLITE.ZIP](http://cd.textfiles.com/swsii/112/STARLITE.ZIP) → *.ARN
- [Amazing Universe](https://archive.org/details/amazing-universe), the CD-ROM of 1992, has 143 `.ARN` files in folders by subject, such as `EARTH/24_4.ARN` and `VENUS/VENUS_V.ARN`

## Original software

- `DOS/PROVIS.EXE` on the CD-ROM [Amazing Universe](https://archive.org/details/amazing-universe), 1992. Its name fits the word `PROVISION` in the files
- Other copies of the CD-ROM: [version 2.1a](https://archive.org/details/cdrinc_Amazing_Universe_Version_2.1a) and [101 Incredible Images](https://archive.org/details/Amazing_Universe_101_Incredible_Images)

None of them was opened for this page.

## Related formats

- PDS and FITS: the label uses the keywords of these two formats for space pictures

## Technical specification

The only source is PNGCrushCS, which worked it out from XnView's behaviour. The label is text with one keyword on each line. `RECORD_BYTES` times `LABEL_RECORDS` gives its length; `LINES`, `LINE_SAMPLES` and `SAMPLE_BITS` give the size and depth, always 8 bits. After the label 1,024 bytes are skipped, then come three tables of 256 bytes for red, green and blue, and the pixels, one byte each. Each part is filled up to a whole number of records.

## Open questions and notes

None recorded yet.

## Sources

- Date: <http://fileformats.archiveteam.org/wiki/ARN_(Astronomical_Research_Network)>
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/ARN_(Astronomical_Research_Network)), CC0
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Arn`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Arn)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 49
