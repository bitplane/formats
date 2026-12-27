---
id: kinupix-skin
name: "KinuPix Skin"
also_known_as: []
kinds: ["raster"]
extensions: ["thb"]
mime_types: []
platforms: ["Windows"]
developers: ["COMIRAM Innovation", "David Cox"]
first_released: "<=2001"
date_basis: "sourced limit: the date of a program file on a cover CD"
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

A small picture from KinuPix, a slide show program for Windows. A [list of file extensions](https://archive.org/details/CompleteListOfAllFileExtensionsAndInformation) calls `.thb` "KinuPix Preview THumBnail", by COMIRAM Innovation, so it is most likely the preview of a skin. XnView calls it "KinuPix Skin". TrID names David Cox as the author of the program. XnView and PNGCrushCS treat it as an ordinary [BMP](../b/bmp.md) with another extension.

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

- [Cover CD of PC World Italia 131](https://archive.org/details/PC_World_Italia_131_Gennaio_2002_January_2002), January 2002: KinuPix Web Edition 1.02 in Italian, for Windows, as `inprova/Kinupix/kwe102it.exe` (3.7 MB, 23 November 2001). Whether it is the full program is not said

It was not opened for this page.

## Related formats

- [BMP](../b/bmp.md): the same file
- [KinuPix KWS file](../k/kinupix-presentation.md): the program's other file

## Technical specification

See [BMP](../b/bmp.md). That it is a plain BMP rests on PNGCrushCS, which took it from XnView's behaviour.

## Open questions and notes

- The program's site was kinupix.com, according to TrID. It refuses automated readers, so it was not opened for this page.

## Sources

- Date: the [cover CD](https://archive.org/details/PC_World_Italia_131_Gennaio_2002_January_2002)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Bmp`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Bmp)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 235
- [TrID definitions](https://mark0.net/soft-trid-deflist.html)
- [A list of file extensions](https://archive.org/details/CompleteListOfAllFileExtensionsAndInformation)
