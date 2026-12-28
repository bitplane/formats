---
id: pixel-power-collage
name: "Pixel Power Collage"
also_known_as: []
kinds: ["raster"]
extensions: ["ib7", "i17", "i18", "if9"]
mime_types: []
platforms: []
developers: ["Pixel Power"]
first_released: "<=2010"
date_basis: "sourced limit: XnView's format list of February 2010 names it; our estimate without a source: about 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples"]
---

# Pixel Power Collage

The picture format of Collage, a television graphics system by Pixel Power.

## How to recognise it

Not recorded yet.

## Versions and variants

The four extensions mean the same, says PNGCrushCS. Files can have 8, 24 or 32 bits per pixel.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: 8, 24 and 32 bits; the file must keep the name stored inside it; layout taken from XnView's reader; no outside check claimed |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Filestar: I18](https://filestar.com/skills/i18), a converter site's short description
- [PNGCrushCS: `PixelPowerCollageFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PixelPowerCollage/PixelPowerCollageFile.cs), a layout

## Samples

None recorded yet.

## Original software

[Collage 2.90](https://archive.org/details/pixel-power-ver-2-90) by Pixel Power, six disks for the European television standard with 625 lines. The list of contents shows no file with one of the four extensions. The disks were not opened for this page.

## Related formats

None recorded yet.

## Technical specification

According to PNGCrushCS, which worked from XnView's converter: the first 32 bytes hold the file's own name, and readers refuse the file if it was renamed. The colour depth is given at offset 0x40. The pixels are not compressed, with blue first.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20100203105104/http://www.xnview.com/en/formats.html), archived 3 February 2010
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/PixelPowerCollage`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/PixelPowerCollage)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 346
