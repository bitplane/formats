---
id: amapi-2d
name: "Amapi 2D"
also_known_as: []
kinds: ["raster"]
extensions: ["2d"]
mime_types: []
platforms: []
developers: []
first_released: "<=2002"
date_basis: "sourced limit: XnView's format list of June 2002 names it; our estimate without a source: about 1995"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "versions", "samples", "platform", "specification"]
---

# Amapi 2D

A picture that XnView lists as Amapi, with the extension `.2d`. By PNGCrushCS's account XnView reads it as a Windows bitmap. Amapi is a 3D modelling program, and no link from it to these files was found.

## How to recognise it

The same first bytes as a Windows bitmap, according to PNGCrushCS. Amapi's own files, which start with `AMAP` or `AMSH`, are 3D models and materials.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | decodes the picture: layout from: XnView's converter; a Windows bitmap under another extension: XnView is reported to use its BMP reader for .2d. The name "Amapi" may be wrong, as Amapi's own files are 3D models; own claims: written files checked with ImageMagick, XnView, IrfanView, ffmpeg |
| XnView | named in its format list, depth unknown |

PNGCrushCS says its layout came from: XnView's converter.

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

None recorded yet.

## Original software

- [Demo of Amapi 3D 5](https://archive.org/details/tiom-eovia) for Windows 95, 98 and NT 4
- Amapi 3D, downloads of 2001 from [TGS](https://archive.org/details/tucows_206466_Amapi_3D) and [Eovia](https://archive.org/details/tucows_196100_Amapi_3D)
- [Amapi 6.1](https://archive.org/details/amapi-6.1) (2005) by Eovia for Windows, once given away by the site polyloop.net

None of them was opened for this page. Whether Amapi writes `.2d` files at all isn't known, and their lists of contents show none.

## Related formats

- [Windows BMP](../b/bmp.md): said to be the same format

## Technical specification

Not written yet.

## Open questions and notes

- Searched TrID's definitions and the web; nothing else was found for `.2d`.

## Sources

- Date, as a limit: [XnView's format list](https://web.archive.org/web/20020604001613/http://perso.wanadoo.fr:80/pierre.g/xnview/enformats.html), archived 4 June 2002
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Bmp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 38
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Amapi 3D model`, `Amapi Shader`
