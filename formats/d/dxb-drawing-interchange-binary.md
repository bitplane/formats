---
id: dxb-drawing-interchange-binary
name: "DXB (Drawing Interchange Binary)"
also_known_as: []
kinds: ["vector"]
extensions: ["dxb"]
mime_types: []
platforms: ["DOS", "Windows"]
developers: ["Autodesk"]
first_released: "<=1988"
date_basis: "sourced limit: a book on AutoCAD explains the DXBIN command"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "nothing found"
status: researched
needs: ["date", "specification", "samples", "reverse engineering"]
---

# DXB (Drawing Interchange Binary)

DXB is a very simple binary drawing format that AutoCAD can load with its DXBIN command. It is a reduced form of [DXF](../d/dxf-drawing-interchange-format.md) with only basic shapes.

## How to recognise it

Files begin with `AutoCAD DXB 1.0`, then `0D 0A 1A 00`. Duxbury Braille files also use the extension `.dxb`.

## Versions and variants

Only version 1.0 is known.

## What opens it

No open reader for the full picture was found. AutoCAD loads it with the [DXBIN command](https://help.autodesk.com/cloudhelp/2016/ENU/AutoCAD-Core/files/GUID-9EB8FC2A-50E9-4555-8ADD-80DB8D4DE8AB.htm).

## Documentation

- [AutoCAD DXF File Format Summary](https://www.fileformat.info/format/dxf/egff.htm), Encyclopedia of Graphics File Formats: has a short part on DXB
- AutoCAD Customization Manual, Release 12 (1992), pages 241 to 281, named by that book for DXF

## Samples

None recorded yet.

## Original software

- AutoCAD, Autodesk, commercial; reads the format. Whether one of its plotter drivers also writes it was not checked

## Related formats

- [DXF (Drawing Interchange Format)](../d/dxf-drawing-interchange-format.md): the full format

## Technical specification

After the 19-byte signature, each object is a one-byte code followed directly by its numbers, as integers or floating-point values. Lines, points, circles, arcs, traces, solids, polylines and 3D faces are supported.

## Open questions and notes

None recorded yet.

## Sources

- Date, as a limit: [Learning CAD with AutoCAD, 1988](https://archive.org/details/learningcadwitha0000dasm). Only a search result of the book was seen
- <https://en.wikipedia.org/wiki/AutoCAD>
- <https://help.autodesk.com/cloudhelp/2016/ENU/AutoCAD-Core/files/GUID-9EB8FC2A-50E9-4555-8ADD-80DB8D4DE8AB.htm>
- <https://www.fileformat.info/format/dxf/egff.htm>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (AutoCAD Drawing Exchange Binary Format (v1.0))
