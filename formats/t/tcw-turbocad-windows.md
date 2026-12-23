---
id: tcw-turbocad-windows
name: "TCW (TurboCAD Windows)"
also_known_as: []
kinds: ["vector"]
extensions: ["tcw"]
mime_types: []
platforms: ["Windows"]
developers: []
first_released: "~1994"
date_basis: "estimate, with a sourced limit of >=1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["turboCADDrawing"]
opened_by: "AI-written decoder only"
status: draft
needs: ["date", "versions", "specification", "reverse engineering"]
---

# TCW (TurboCAD Windows)

No description yet.

## How to recognise it

Names other tools give it: `TurboCAD drawing`, `KeyCAD Deluxe for Windows drawing`, `KeyCAD Deluxe for Windows symbol`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: files in an OLE2 container only: lines, filled shapes, circles, arcs and text; older files that begin "TurboCAD" come out empty; no notes file and no accuracy figure |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: turboCADDrawing](https://sembiance.com/fileFormatSamples/image/turboCADDrawing/)

## Original software

- TurboCAD Designer 1.0 (1994); Windows 16-bit; full program
- Where: TurboCAD Designer 1.0 is on archive.org; the program is still sold
- Exports: DXF and DWG, also in batches
- Best starting point available: a program that writes it

## Related formats

None recorded yet.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/TurboCAD>
- [dexvert: `bin/vibe2svg/turboCADDrawing/turboCADDrawing.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/turboCADDrawing/turboCADDrawing.py)
- <https://archive.org/details/tcw-1-designr>
- <https://help.imsidesign.com/?p=63715>
