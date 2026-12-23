---
id: axialis-screensaver-producer
name: "Axialis ScreenSaver Producer"
also_known_as: ["SSP", "AXSSP"]
kinds: ["document, catalogue or container"]
extensions: ["ssp"]
mime_types: []
platforms: ["Windows"]
developers: ["Axialis"]
first_released: "~1999"
date_basis: "estimate, with a sourced limit of <=1999"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["axialisProScreensaverProducerProject"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "samples"]
---

# Axialis ScreenSaver Producer

A project of Axialis Professional ScreenSaver Producer, a Windows program for making screen savers. It holds the pictures and the plan of how to show them.

## How to recognise it

The file starts with the letters `AXSSP`. The extension is `.ssp`.

## Versions and variants

None recorded yet.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| XnView | stored pictures only |
| PNGCrushCS (C#, LGPL-3.0, 2025-26) | stored pictures only: hands back every picture inside; the animation is not drawn |

## Documentation

- [PNGCrushCS: AxialisScreensaver](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AxialisScreensaver/AxialisScreensaverFile.cs), notes on the layout

## Samples

- [dexvert samples: axialisProScreensaverProducerProject](https://sembiance.com/fileFormatSamples/image/axialisProScreensaverProducerProject/)

## Original software

- ScreenSaver Producer 3.02 (1999); Windows 32-bit; not stated
- Where: 3.02 (1999) on archive.org

## Related formats

None recorded yet.

## Technical specification

From PNGCrushCS, which worked it out from 12 files; there is no other source. After `AXSSP` come four digits for the version. There is no list of contents. Each picture is stored whole, as a JPEG or PNG file, with its original path and its length (4 bytes, little-endian) just before it. The rest of the project is not described.

## Open questions and notes

- the pictures inside are ordinary JPEG and PNG files, so there is little to work out for picture readers

## Sources

- Date: <https://archive.org/details/axscr-prod-corp>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 62
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/AxialisScreensaver/AxialisScreensaverFile.cs`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AxialisScreensaver/AxialisScreensaverFile.cs)
- <https://archive.org/details/axscr-prod-corp>
- [PNGCrushCS: AxialisScreensaver](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/AxialisScreensaver/AxialisScreensaverFile.cs)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Axialis Professional Screensaver Producer project`
