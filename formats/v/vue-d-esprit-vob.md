---
id: vue-d-esprit-vob
name: "Vue d'Esprit VOB"
also_known_as: []
kinds: ["raster"]
extensions: ["vob", "mat"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["e-on software"]
first_released: "~1997"
date_basis: "estimate, with a sourced limit of >=1997"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["vueDEspritVOB"]
opened_by: "closed program only"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# Vue d'Esprit VOB

Objects (`.vob`) and materials (`.mat`) from Vue d'Esprit, later called Vue, a program for making landscapes in three dimensions. The files hold a small picture as a preview.

## How to recognise it

TrID's pattern for objects from Vue 4 starts with `FF FF FF 5D 00 00 00 02`. No pattern for other versions was found.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| Vue | the original program; free to download since 2024 |
| XnView | shows the preview, it seems; how much it reads was not found |
| PNGCrushCS | reads only the preview, a GIF; worked out from samples |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/SUPPORTED.md>

## Samples

- [dexvert samples: vueDEspritVOB](https://sembiance.com/fileFormatSamples/image/vueDEspritVOB/)

## Original software

- [Bentley: e-on software](https://www.bentley.com/software/e-on-software-free-downloads/): free copies of Vue by its present owner
- [Vue d'Esprit 4](https://archive.org/details/VueDEsprit4) (May 2001), for Windows and Mac: a disc with the program and one with extras. It was not opened for this page

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

- The date is a limit: the program first came out on 8 November 1997.

## Sources

- Date: <https://en.wikipedia.org/wiki/E-on_Vue>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 465
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Vue`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Vue)
- [TrID definitions](https://mark0.net/soft-trid-e.html)
- [Vue d'Esprit 4](https://archive.org/details/VueDEsprit4): platforms and date
