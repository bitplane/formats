---
id: embroidery-bmc
name: "Embroidery BMC"
also_known_as: []
kinds: ["raster"]
extensions: ["bmc"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of November 2002 names it; our estimate without a source: about 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "original software"]
---

# Embroidery BMC

XnView lists `.bmc` as an embroidery format. According to PNGCrushCS, XnView only treats these files as Windows [BMP](../b/bmp.md) pictures with another extension.

## How to recognise it

Extension `.bmc`. PNGCrushCS warns that an embroidery format called "Bitmap Cache", which holds stitches, uses the same extension.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; a Windows bitmap under another extension, as XnView reads it. The embroidery "Bitmap Cache" .bmc that holds stitches is a different format; own claims: written files checked with ImageMagick, XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

Not found. The titles on archive.org and the repositories on GitHub were searched for the name on 28 December 2026. The programs for embroidery there, by Husqvarna, Bernina and Premier, show no tie to `.bmc`.

## Related formats

- [BMP](../b/bmp.md): what the files are said to be

## Technical specification

No layout of its own was found. If PNGCrushCS is right, see [BMP](../b/bmp.md).

## Open questions and notes

This may not be a format of its own. No source for the name was found other than XnView's list.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20021107161257/http://perso.wanadoo.fr:80/pierre.g/xnview/de_formats.html), archived 7 November 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Bmp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 137
