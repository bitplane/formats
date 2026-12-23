---
id: tcw-turbocad-windows
name: "TCW (TurboCAD Windows)"
also_known_as: []
kinds: ["vector"]
extensions: ["tcw"]
mime_types: []
platforms: ["Windows"]
developers: ["IMSI"]
first_released: "~1994"
date_basis: "estimate, with a sourced limit of >=1986"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["turboCADDrawing"]
opened_by: "AI-written decoder only"
status: researched
needs: ["date", "specification", "reverse engineering", "documentation"]
---

# TCW (TurboCAD Windows)

A drawing from TurboCAD for Windows, a program for technical drawings.

## How to recognise it

| Version | Start of the file |
|---|---|
| 1 | `TurboCAD` |
| 3 | `D0 CF 11 E0 A1 B1 1A E1` (an OLE2 file) |

From TrID.

## Versions and variants

The layout changed between versions 1 and 3; see above. KeyCAD Deluxe for Windows uses the same kind of OLE2 file, with the extension `.kcw`.

## What opens it

| Program | What it does |
|---|---|
| vibe2svg (AI-written decoder in dexvert) | decodes the picture: files in an OLE2 container only: lines, filled shapes, circles, arcs and text; older files that begin "TurboCAD" come out empty; no notes file and no accuracy figure |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found.

## Samples

- [dexvert samples: turboCADDrawing](https://sembiance.com/fileFormatSamples/image/turboCADDrawing/)

## Original software

- [TurboCAD Designer 1.0](https://archive.org/details/tcw-1-designr) (1994) for Windows, on archive.org

TurboCAD is still sold. It saves drawings as DXF and DWG, [also many at a time](https://help.imsidesign.com/?p=63715).

## Related formats

None known.

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/TurboCAD>
- [dexvert: `bin/vibe2svg/turboCADDrawing/turboCADDrawing.py`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/bin/vibe2svg/turboCADDrawing/turboCADDrawing.py)
- <https://archive.org/details/tcw-1-designr>
- <https://help.imsidesign.com/?p=63715>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html)
