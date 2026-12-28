---
id: ability-photopaint-apx
name: "Ability Photopaint APX"
also_known_as: ["MXPaint"]
kinds: ["raster"]
extensions: ["apx"]
mime_types: []
platforms: ["Windows"]
developers: ["Ability Plus Software"]
first_released: "2000"
date_basis: "estimate, with a sourced limit of <=2000"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples"]
---

# Ability Photopaint APX

The older picture format of the Photopaint program in Ability Office, used by versions 2000 to 2002. It keeps layers and transparency. The signature names Nick Avrionov, author of MXPaint, the program it seems to come from.

## How to recognise it

The first 21 bytes are one of two texts: `MXPaint-NickAvrionov` followed by a zero byte, or `MXPaintPro-NickAvrion`. The extension is `.apx`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| MXPaint | by 2000 | Signature `MXPaint-NickAvrionov` | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ability_Office_PhotoPaint) |
| MXPaintPro | not found | Signature `MXPaintPro-NickAvrion` | [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Apx/ApxFile.cs) |
| Newer files | not found | A different format that begins `SD3S`; see [Ability Office PhotoPaint](../a/ability-office-photopaint.md) | [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/Ability_Office_PhotoPaint) |

## What opens it

| Program | What it does |
|---|---|
| XnView | named in its format list; PNGCrushCS found that its reader takes only the two older signatures |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | reads and writes one flattened picture; its layout was worked out from XnView's converter |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://www.xnview.com/en/nconvert/>

## Samples

None recorded yet.

## Original software

- [Ability Office 2000](https://archive.org/details/pc-treasures-new-pc-essentials-2000-2000-06-english-cd), on a disc by PC Treasures
- [Ability Office 2002](https://archive.org/details/pc-treasures-pc-works-deluxe-featuring-ability-office-2002-2003-02-english-cd), on a disc by PC Treasures

They were not opened for this page.

## Related formats

- [Ability Office PhotoPaint](../a/ability-office-photopaint.md): the newer format with the same extension

## Technical specification

The only description is in PNGCrushCS, whose author worked it out from XnView's reader, not from documents. All numbers are little-endian 32-bit words.

- 21 bytes: signature
- 3 words, meaning unknown
- 2 words, a and b; then skip a × b × 4 + 40 bytes
- dots per inch, width, height, number of layers (0 is refused)
- 2 words unknown, then 16 bytes skipped
- for each layer: 4 words unknown, a length, that many bytes (the name), 3 words unknown
- the picture: 4 bytes per pixel, uncompressed, in the order alpha, blue, green, red, with the bottom row first

What the unknown words mean, and where the separate layers are kept, was not found.

## Open questions and notes

- A German magazine of 2005 says that Photopaint in Ability Office Essentials 2002 has a lossless format of its own.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Apx`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Apx)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 25
- [ArchiveTeam wiki: Ability Office PhotoPaint](https://fileformats.archiveteam.org/wiki/Ability_Office_PhotoPaint)
- [PC Games Hardware, April 2005](https://archive.org/details/pcgh-2005-04)
