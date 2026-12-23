---
id: autodesk-quickcad-sketch-thumbnail
name: "Autodesk QuickCAD / SKETCH thumbnail"
also_known_as: ["QCAD thumbnail"]
kinds: ["raster"]
extensions: ["cad", "skf"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
first_released: "~1999"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["autoDeskSketchThumbnail"]
opened_by: "nothing found"
status: researched
needs: ["date", "versions", "specification", "samples", "reverse engineering"]
---

# Autodesk QuickCAD / SKETCH thumbnail

The small preview picture inside drawings of QuickCAD and AutoSketch, two simple drawing programs by Autodesk for Windows.

## How to recognise it

QuickCAD drawings start `0A 00 00 00 00 0B 03` and have the text `Build` at offset 15. AutoSketch's `.skf` files start with the same seven bytes. How to find the preview inside was not found.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| XnView (closed) | reads the preview only, by the name in its format list |

## Documentation

None found yet.

## Samples

- [dexvert samples: autoDeskSketchThumbnail](https://sembiance.com/fileFormatSamples/image/autoDeskSketchThumbnail/)

## Original software

- QuickCAD 8 (2001); Windows 32-bit; full program
- Where: QuickCAD 8 (2001) on archive.org

## Related formats

- [AutoSketch](../a/autosketch.md): the drawings in `.skf` files

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- `Formats.txt` from [NConvert](https://www.xnview.com/en/nconvert/), line 57
- <https://archive.org/details/quickcad>
- [TrID definitions](https://mark0.net/soft-trid-e.html): `QuickCAD Drawing`, `AutoSketch for Windows drawing`
