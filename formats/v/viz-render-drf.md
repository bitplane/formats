---
id: viz-render-drf
name: "VIZ Render drawing"
also_known_as: ["DRF"]
kinds: ["3D model or scene"]
extensions: ["drf"]
mime_types: []
platforms: ["Windows"]
developers: ["Autodesk"]
first_released: "<=2005"
date_basis: "sourced limit: the year of the first book on the program"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["samples", "reverse engineering"]
---

# VIZ Render drawing

Scenes of VIZ Render, the program for making finished pictures that came with AutoCAD Architecture. The file is close to the `.max` files of older versions of Autodesk VIZ.

## How to recognise it

Only the ending is known.

## Versions and variants

None recorded. The scene can hold linked geometry, objects that are kept together with a controller of their own (`LinkTM`). It can also hold objects that stand in for others ("substituted objects"). 3ds Max recognises both.

## What opens it

| Program | What it does |
|---|---|
| VIZ Render (Windows) | the program itself |
| 3ds Max (Windows, closed) | opens the file with Open, not with Import or Merge, and saves it as `.max` |

Once a file has been saved by 3ds Max, VIZ Render can't open it any more. None of the programs was run for this page.

## Documentation

The maker describes the use of the file, not its bytes.

- [VIZ Render files](https://help.autodesk.com/cloudhelp/2015/ENU/3DSMax/files/GUID-D6442E00-DF02-4409-BE5B-5183E3441B90.htm), Autodesk's help for 3ds Max 2015
- [Working with files from VIZ Render](https://help.autodesk.com/cloudhelp/2015/ENU/3DSMax/files/GUID-CAEFA579-8070-4505-A507-536BC3CC957E.htm), the same help: what changes when such a file is opened

## Samples

None recorded yet.

## Original software

- VIZ Render itself was part of a CAD program and was not found on its own
- The book [Mastering Autodesk VIZ Render](https://archive.org/details/masteringautodes0000aubi_p9q8) (2006) by Paul F. Aubin, to borrow at the Internet Archive. The first edition, [Mastering VIZ Render](https://archive.org/details/masteringvizrend0000aubi) (2005), came with a disc and says that the program was new with Architectural Desktop 2005. Neither was opened for this page

## Related formats

- [3DS Max thumbnail](../0-9/3ds-max-thumbnail.md): the small picture in the `.max` files of the related program
- [3D Studio scene (3DS, PRJ, MLI)](../0-9/3d-studio-3ds.md)

## Technical specification

Not described by the maker. The unit of length in VIZ Render is always the metre.

## Open questions and notes

- Find a file. If it is a compound file like `.max`, the parts that are known there can be compared

## Sources

- Date: [Mastering VIZ Render](https://archive.org/details/masteringvizrend0000aubi) (2005), from the entry in the catalogue
- [Mastering Autodesk VIZ Render](https://archive.org/details/masteringautodes0000aubi_p9q8), the same
- [VIZ Render files](https://help.autodesk.com/cloudhelp/2015/ENU/3DSMax/files/GUID-D6442E00-DF02-4409-BE5B-5183E3441B90.htm)
- [Working with files from VIZ Render](https://help.autodesk.com/cloudhelp/2015/ENU/3DSMax/files/GUID-CAEFA579-8070-4505-A507-536BC3CC957E.htm)
