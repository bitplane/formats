---
id: prisms-pri
name: "Prisms PRI"
also_known_as: []
kinds: ["raster"]
extensions: ["pri"]
mime_types: []
platforms: []
developers: []
first_released: "<=2000"
date_basis: "sourced limit: XnView's format list of January 2000 names it; our estimate without a source: about 1987"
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

# Prisms PRI

A picture format known only from XnView's list, where it is called "Prisms". There was a 3D program named PRISMS by the makers of Houdini, but no source was found that links it to this format.

## How to recognise it

According to PNGCrushCS: begins `EB E8 00 00`, with the text `R8G8B8A8` at offset 134.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout taken from XnView's converter; own claims: written files checked with XnView |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [PNGCrushCS: `PrismsFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Prisms/PrismsFile.cs): the only layout found, worked out from XnView's converter

## Samples

None recorded yet.

## Original software

- [PRISMS 6.4](https://archive.org/details/sideffects_prisms64_irix) (1995) for Silicon Graphics workstations: the program with this name. Its guide to getting started lists many endings, but not `.pri`

It was not opened for this page.

## Related formats

- [Lucasfilm picture](../l/lucasfilm-picture.md): may be related. That format begins `80 E8`

## Technical specification

The only layout found is from PNGCrushCS, which worked it out from XnView's converter. The height is at offset 460 and the width at 462. A number at 512 says where the picture starts. The picture is a series of commands for plain pixels and runs, from the bottom row up.

## Open questions and notes

- TrID has no definition for it.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20000118231501/http://perso.wanadoo.fr:80/pierre.g/html/formatsgb.html), archived 18 January 2000
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Prisms`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Prisms)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 372
- <https://en.wikipedia.org/wiki/SideFX> (the PRISMS program)
- [PRISMS 6.4](https://archive.org/details/sideffects_prisms64_irix)
