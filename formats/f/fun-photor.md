---
id: fun-photor
name: "Fun Photor"
also_known_as: []
kinds: ["raster"]
extensions: ["fpr"]
mime_types: []
platforms: ["Windows"]
developers: ["Zeallsoft"]
first_released: "<=2004"
date_basis: "sourced limit: a copy of 2004"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["funPhotor"]
opened_by: "closed program only"
status: researched
needs: ["date"]
---

# Fun Photor

FunPhotor is a Windows program that puts a face into a funny picture. A `.fpr` file is one of its picture templates: a [PNG](../p/png.md) with a few bytes in front.

## How to recognise it

Extension `.fpr`. A PNG file starts at offset 4 (TrID, from 223 files).

Names other tools give it: `FunPhotor :fpr:`, `funPhotor project/template`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| PNGCrushCS (C#) | takes out the picture; worked out from three sample files |
| XnView | named in its format list, depth unknown |
| any PNG reader | after the first 4 bytes are removed |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found yet.

## Samples

- [dexvert samples: funPhotor](https://sembiance.com/fileFormatSamples/image/funPhotor/)

## Original software

- [FunPhotor](https://www.funphotor.com/), Windows, shareware
- [Funphotor](https://archive.org/details/tucows_376689_Funphotor), a copy from the Tucows collection, 2004

It was not opened for this page.

## Related formats

- [PNG](../p/png.md): the picture inside

## Technical specification

Four bytes whose meaning was not found, then a complete PNG file.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Funphotor](https://archive.org/details/tucows_376689_Funphotor), the copy of 2004
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/FunPhotor`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/FunPhotor)
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 166
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (funPhotor project/template)
- [FunPhotor website](https://www.funphotor.com/)

