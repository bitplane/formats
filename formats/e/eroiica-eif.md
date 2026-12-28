---
id: eroiica-eif
name: "Eroiica EIF"
also_known_as: []
kinds: ["fax or scanned page"]
extensions: ["eif"]
mime_types: []
platforms: ["Windows"]
developers: ["Parallax69 Software International"]
first_released: "<=1998"
date_basis: "sourced limit: a Czech magazine of 1998 on the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["eroiicaEIF"]
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "specification", "original software"]
---

# Eroiica EIF

A document format that holds scanned pages, for a viewer called Eroiica.

## How to recognise it

Extension `.eif`. Files begin with `7C 3E 24 24 27 58 21 01` (PNGCrushCS, from one sample). Many other kinds of file use this extension.

Names other tools give it: `Eroiica :eif:`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: real sample files; one sample plus probing of XnView; pulls out the TIFF pages inside the document; no outside check claimed |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: real sample files.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: eroiicaEIF](https://sembiance.com/fileFormatSamples/image/eroiicaEIF/)

## Original software

No copy of the program was found. An archived copy of eroiica.com from 2007 has no useful text.

## Related formats

- [TIFF](../t/tiff.md): the pages inside

## Technical specification

From PNGCrushCS: after the 8-byte signature, TIFF files are stored whole inside the document. This was worked out from one sample.

## Open questions and notes

None recorded yet.

## Sources

- Date: [CHIPweek 36/1998](https://archive.org/details/cz-chipweek) (Czech): Technodat of Zlín is to sell Eroiica by Parallax69 Software International, of Brno. A new version for Windows 95 and NT was to be shown at the Invex fair in 1998
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Eroiica`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Eroiica)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 142
