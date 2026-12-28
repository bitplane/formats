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
  dexvert: []
opened_by: "original software"
status: researched
needs: ["versions", "specification", "reverse engineering"]
---

# DeskMate Draw

The vector drawing file of Draw, the drawing program in later versions of Tandy's DeskMate. Draw took over from [Paint](../d/deskmate-paint.md), which was dropped in DeskMate 3.

## How to recognise it

Extension `.fig`. Files begin with `14 46 49 47` (a control byte and `FIG`), according to TrID, from 26 files.

## Versions and variants

Draw came with Professional DeskMate (late 1987) and DeskMate 3 (1988). Whether the file changed between them was not found.

## What opens it

Draw itself, in DeskMate for DOS. No other reader for the full picture was found.

## Documentation

- Description: <https://github.com/Sembiance/dexvert/blob/master/SUPPORTED.md>
- [DeskMate, Getting Started](https://archive.org/details/DeskmateGettingStarted) (Tandy, 1989), a scan
- Michael A. Banks: [Getting the most out of DeskMate 3](https://archive.org/details/gettingmostoutof0000mich) (1989), a book to borrow
- [DeskMate user's reference](https://archive.org/details/deskmateusersref0000unse) (1991), a book to borrow
- DeskMate User's Reference Manual for version 3.02 (PDF), as `dmuser.zip` in the list of [DeskMate Programs and Related Files](http://www.oldskool.org/guides/tvdog/deskmate.html)

## Samples

- [dexvert samples: deskMateDrawDrawing](https://sembiance.com/fileFormatSamples/image/deskMateDrawDrawing/)
- [DeskMate Programs and Related Files](http://www.oldskool.org/guides/tvdog/deskmate.html): drawings such as `castle.zip`, `arazi.zip` and `pipes.zip`, and clip art (`colorclp.zip`)

## Original software

- Draw is in Professional DeskMate (1987) and DeskMate 3 (1988 on), according to the [timeline at toastytech.com](http://toastytech.com/guis/pdm3.html)
- [DeskMate 3.05](https://archive.org/details/DOS-GUI-DOS-Tandy-DeskMate-v3.05-1990) (1990), with Draw
- [DeskMate 3.05.02 for the Tandy 1110HD](https://archive.org/details/tandy_1110hd_deskmate_30502) (1991), the disks
- [A copy named IBM DeskMate](https://archive.org/details/hdemudeskmate); its list of files has `DRAW.PDM`
- [DeskMate Programs and Related Files](http://www.oldskool.org/guides/tvdog/deskmate.html), Tvdog's archive: the disks of 3.00, 3.02, 3.03 and 3.05, and [`dmclip.zip`](http://ftp.oldskool.org/pub/tvdog/tandy1000/deskmate/dmclip.zip), Tandy's program that turns drawings into `.clp` files
- DeskMate 1.01 (1984), which is on archive.org, is a text-mode version from before Draw

None of them was opened for this page.

## Related formats

- [DeskMate clip art](../d/deskmate-clip-art.md): drawings turned into clip art
- [DeskMate Paint](../d/deskmate-paint.md): picture format of the program Draw replaced

## Technical specification

Not written yet.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 933](https://github.com/Hawkynt/PNGCrushCS/issues/933)

## Sources

- Date: Professional DeskMate, late 1987, [DeskMate timeline](http://toastytech.com/guis/pdm3.html)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (DeskMate Draw drawing)
