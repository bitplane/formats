---
id: deskmate-draw
name: "DeskMate Draw"
also_known_as: []
kinds: ["vector"]
extensions: ["fig"]
mime_types: []
platforms: ["DOS"]
developers: ["Tandy"]
first_released: "1987"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["unsupported"]
opened_by: "nothing found"
status: researched
needs: ["versions", "specification", "original software", "reverse engineering"]
---

# DeskMate Draw

The vector drawing file of Draw, the drawing program in later versions of Tandy's DeskMate. Draw took over from [Paint](../d/deskmate-paint.md), which was dropped in DeskMate 3.

## How to recognise it

Extension `.fig`. Files begin with `14 46 49 47` (a control byte and `FIG`), according to TrID, from 26 files.

## Versions and variants

Draw came with Professional DeskMate (late 1987) and DeskMate 3 (1988). Whether the file changed between them was not found.

## What opens it

No open reader for the full picture was found.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>

## Samples

- [dexvert samples: deskMateDrawDrawing](https://sembiance.com/fileFormatSamples/image/deskMateDrawDrawing/)

## Original software

- Draw is in Professional DeskMate (1987) and DeskMate 3 (1988 on), according to the [timeline at toastytech.com](http://toastytech.com/guis/pdm3.html); no download was looked for
- DeskMate 1.01 (1984), which is on archive.org, is a text-mode version from before Draw
- Best starting point available: only sample files

## Related formats

- [DeskMate Paint](../d/deskmate-paint.md): picture format of the program Draw replaced

## Technical specification

Not written yet.

## Open questions and notes

- Other work: PNGCrushCS open issue #933 (Legacy DOS/Windows/Amiga vector editors (KwikDraw, WinDraw, PWDraw, Professional Draw, Pro)

## Sources

- Date: Professional DeskMate, late 1987, [DeskMate timeline](http://toastytech.com/guis/pdm3.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DeskMate Draw drawing)
