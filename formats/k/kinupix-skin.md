---
id: kinupix-skin
name: "KinuPix Skin"
also_known_as: []
kinds: ["raster"]
extensions: ["thb"]
mime_types: []
platforms: ["Windows"]
developers: ["David Cox"]
first_released: "?2002"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "unproven decoder only"
status: researched
needs: ["date", "samples", "documentation"]
---

# KinuPix Skin

A picture used as a "skin" by KinuPix, a slide show and presentation program for Windows by David Cox. XnView and PNGCrushCS treat it as an ordinary [BMP](../b/bmp.md) with another extension.

## How to recognise it

By the `.thb` extension; the contents start like a BMP (`BM`).

TrID also knows a "KinuPix Skin" file with the extension `.kws`, which starts with `KWE1`. That is a different file.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| `.thb` | not known | A BMP picture | [PNGCrushCS](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp), [NConvert](https://www.xnview.com/en/nconvert/) |
| `.kws` | not known | Starts with `KWE1`; contents not known | [TrID](https://mark0.net/soft-trid-deflist.html) |

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | reads it as a BMP |
| XnView | named in its format list, depth unknown |
| Other BMP readers | should open it if the extension is changed; not tested |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [BMP](../b/bmp.md): the same file
- [KinuPix KWS file](../k/kinupix-presentation.md): the program's other file

## Technical specification

See [BMP](../b/bmp.md). That it is a plain BMP rests on PNGCrushCS, which took it from XnView's behaviour.

## Open questions and notes

- The program's site was kinupix.com, according to TrID. It was not looked up.

## Sources

- Date: no source
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Bmp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 235
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
