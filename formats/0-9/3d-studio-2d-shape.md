---
id: 3d-studio-2d-shape
name: "3D Studio 2D shape"
also_known_as: []
kinds: ["vector"]
extensions: ["shp"]
mime_types: []
platforms: ["DOS"]
developers: ["Autodesk", "Yost Group"]
first_released: "~1990"
date_basis: "estimate: the year of the first 3D Studio"
registry_ids:
  just_solve: ""
  pronom: ["x-fmt/102"]
  wikidata: []
  loc: []
  dexvert: ["threeDStudio2DShape"]
opened_by: "original software"
status: researched
needs: ["date", "versions", "specification", "reverse engineering"]
---

# 3D Studio 2D shape

Outlines drawn in the 2D Shaper of the DOS version of Autodesk 3D Studio. The file holds polygons, not a picture with colours.

## How to recognise it

TrID's definition, made from 24 files, looks for `2D 2D` (`--`) at offset 0 and two zero bytes at offset 4. That is short, so check the extension `.shp` too. [Shapefiles](../s/shapefile.md) also use `.shp`.

## Versions and variants

The kit's DOS releases were 1.0 (1990), 2.0 (1992), 3.0 (1993) and 4.0 (1994), by [Wikipedia](https://en.wikipedia.org/wiki/Autodesk_3ds_Max). Whether the shape file changed between them was not found.

## What opens it

No open reader for the full picture was found.

| Program | What it does |
|---|---|
| 3ds Max (closed) | original program: imports the files as shapes, by Autodesk's own help |

## Documentation

- [Inside 3D Studio Release 3](https://archive.org/details/Inside3DStudioR3) (1994), a book: how the 2D Shaper saves and loads the files. The layout isn't described

## Samples

- [El gran libro del 3D Studio 4](https://archive.org/details/el-gran-libro-del-3-d-studio-4), the CD of a Spanish book of 1995: nine files in `3DS4/SHAPES`, such as `ZAHNRAD.SHP`. They were not opened for this page
- [3D Studio Release 4](https://archive.org/details/autodesk-3-d-studio-4.1c-3.5): 23 files in `SHAPES` of `3DSTUDIO.ZIP`, dated October and November 1994, such as `APPLE.SHP` and `USA.SHP`. Known from the list of the archive; they were not opened

## Original software

- 3D Studio Release 3 (1993); DOS; full program
- [3D Studio Release 4](https://archive.org/details/autodesk-3-d-studio-4.1c-3.5) and 4.1c for DOS (1994), on images of ten disks and as an installed copy. It needs the hardware key that came with it. It was not opened for this page

## Related formats

- [3DS Max thumbnail](../0-9/3ds-max-thumbnail.md): from the later Windows program

## Technical specification

Not written yet.

## Open questions and notes

None recorded yet.

## Sources

- Date: [Wikipedia: 3ds Max](https://en.wikipedia.org/wiki/Autodesk_3ds_Max), for the first 3D Studio
- <https://download.autodesk.com/us/3DSmax/2012help/files/GUID-B8F52339-828A-4BE7-BD59-F92B77514FB-2628.htm>
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (3D Studio Shape)
- <https://www.nationalarchives.gov.uk/PRONOM/x-fmt/102>
- <https://archive.org/details/3ds3studio>
- [Wikipedia: Autodesk 3ds Max](https://en.wikipedia.org/wiki/Autodesk_3ds_Max)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `3D Studio Shape`
- [Inside 3D Studio Release 3, 1994](https://archive.org/details/Inside3DStudioR3)
- [El gran libro del 3D Studio 4, CD, 1995](https://archive.org/details/el-gran-libro-del-3-d-studio-4)
- [3D Studio Release 4](https://archive.org/details/autodesk-3-d-studio-4.1c-3.5)
