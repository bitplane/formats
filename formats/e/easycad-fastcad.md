---
id: easycad-fastcad
name: "EasyCAD / FastCAD"
also_known_as: []
kinds: ["vector"]
extensions: ["fcd", "fcw", "fct", "ecw", "fc7"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Mike Riddle"]
first_released: "~1986"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["fastCAD"]
opened_by: "closed program only"
status: researched
needs: ["date", "specification", "reverse engineering"]
---

# EasyCAD / FastCAD

The drawing files of EasyCAD and FastCAD, two CAD programs by Mike Riddle, who also wrote the program that AutoCAD came from. EasyCAD is the smaller, 2D-only one.

## How to recognise it

All of these start with readable text (TrID):

| Extension | Text at the start | Program |
|---|---|---|
| `.fcd` | `ECAD v` and a version number | EasyCAD |
| `.fcd` | `FCAD v` and a version number | FastCAD |
| `.ecw` | `ECWin ` and a version number | EasyCAD for Windows |
| `.fcw`, `.fc7` | `FCW (FastCAD for Windows)` | FastCAD for Windows |

Names other tools give it: `FastCAD drawing`.

## Versions and variants

TrID knows versions 1.x and 2.x of both DOS programs, 4.x of EasyCAD for Windows and 7.0 of FastCAD for Windows.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| fastCAD (run by dexvert, win7) | original program |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Wikipedia: FastCAD](https://en.wikipedia.org/wiki/FastCAD)

## Samples

- [dexvert samples: fastCAD](https://sembiance.com/fileFormatSamples/image/fastCAD/)

## Original software

- FastCAD 32, Windows, from [fastcad2.com](https://fastcad2.com/), the site dexvert names. The site's security certificate could not be checked, so the page was not opened

## Related formats

- [DWG (AutoCAD Drawing)](../d/dwg-autocad-drawing.md): also goes back to a program by Mike Riddle

## Technical specification

Not written yet.

## Open questions and notes

- Campaign Cartographer, a map drawing program, is based on FastCAD and uses `.fcw` files
- An archive.org search for either name found nothing

## Sources

- Date: no source
- [dexvert: `src/format/image/fastCAD.js`](https://github.com/Sembiance/dexvert/blob/a9fe8564c2e0b1aae1631529debc871bd0f6c6e9/src/format/image/fastCAD.js)
- <https://fastcad2.com/>
- [Wikipedia: FastCAD](https://en.wikipedia.org/wiki/FastCAD)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FastCAD drawing (generic))
