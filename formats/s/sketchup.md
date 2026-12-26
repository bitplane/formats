---
id: sketchup
name: "SketchUp model (SKP)"
also_known_as: ["SketchUp thumbnail"]
kinds: ["3D model or scene"]
extensions: ["skp"]
mime_types: []
platforms: ["Windows", "Classic Mac OS"]
developers: ["@Last Software"]
first_released: "2000"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "specification"]
---

# SketchUp model (SKP)

The model files of SketchUp, a program for 3D models, first released in August 2000 by @Last Software and now owned by Trimble. A model holds a small preview picture, which is what picture viewers show. This page describes only the preview so far.

## How to recognise it

TrID: a SketchUp model starts with `FF FE FF 0E` and the words "SketchUp Model" with two bytes for each letter. The preview inside starts with the PNG signature.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| small scripts (Go gist by Deleplace, Ruby gist by jimfoltz) | unpacks the pictures inside: scan a .skp for the PNG signature and save the preview; the 3D model is not read |
| XnView | named in its format list, depth unknown |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found for the preview.

## Samples

None recorded yet.

## Original software

- [SketchUp](https://www.sketchup.com/): writes the files; still sold

## Related formats

- [PNG](../p/png.md): the format of the preview

## Technical specification

The preview is a whole PNG file inside the model. The script listed above searches for the PNG signature and copies from there. Where the header says it is was not found.

## Open questions and notes

- XnView's entry covers the preview picture in a .skp model, not the model.

## Sources

- Date: <https://en.wikipedia.org/wiki/SketchUp>
- <https://gist.github.com/Deleplace/50387a5d1c22acb2647d16fa74dcac29>
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 59
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
