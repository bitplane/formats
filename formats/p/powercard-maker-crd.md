---
id: powercard-maker-crd
name: "PowerCard maker CRD"
also_known_as: []
kinds: ["raster"]
extensions: ["crd"]
mime_types: []
platforms: []
developers: []
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: about 1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "original software"]
---

# PowerCard maker CRD

A greeting card file known only from XnView's list, where it is called "PowerCard maker".

## How to recognise it

According to PNGCrushCS: begins with the byte 9 and the text `CardMaker`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | unpacks the pictures inside: layout from: XnView's converter; a JPEG inside a card file; the rest of the card is not read; own claims: written files checked with XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: `CrdFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Crd/CrdFile.cs): the only layout found, worked out from XnView's converter

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026.

## Related formats

- [JPEG](../j/jpeg.md): the picture inside

## Technical specification

The only layout found is from PNGCrushCS, which worked it out from XnView's converter. XnView looks for the first JPEG picture after the name and reads that. The rest of the card is not described.

## Open questions and notes

- TrID has no definition for it.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Crd`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Crd)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 365
