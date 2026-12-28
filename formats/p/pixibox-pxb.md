---
id: pixibox-pxb
name: "Pixibox PXB"
also_known_as: []
kinds: ["raster"]
extensions: ["pxb"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "developer"]
---

# Pixibox PXB

A picture format known mainly from XnView's list. It is probably from Pixibox, a French animation studio in Arcueil. Pixibox wrote its own software from 1987 on and later sold it as Pixiscan, a program for drawn films on Silicon Graphics workstations and PCs.

## How to recognise it

According to PNGCrushCS: `49 49 00 04 02 00 01 00 08 00 04 00`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: run-length coded RGB; layout taken from XnView's reader; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: `PixiboxFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Pixibox/PixiboxFile.cs), a layout

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

According to PNGCrushCS, which worked from XnView's converter: low byte first, with 16-bit width and height after the signature. The picture starts at offset 1024. It is run-length coded, with a count and four colour bytes, the last unused. Rows run from the bottom up.

## Open questions and notes

- TrID has no definition for it, and no web page about the program could be opened.
- That the file belongs to Pixiscan is a guess from the name. No copy of the program was found.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Pixibox`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Pixibox)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 348
- [Computer Graphics World, June 1994](https://archive.org/details/computer-graphics-world-june-1994): Pixibox and Pixiscan
