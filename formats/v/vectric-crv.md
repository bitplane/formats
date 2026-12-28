---
id: vectric-crv
name: "Vectric VCarve and Aspire job (CRV, CRV3D)"
also_known_as: ["VCarve Pro design", "Cut2D job", "Aspire 3D drawing"]
kinds: ["vector", "3D model or scene"]
extensions: ["crv", "crv3d", "3dclip"]
mime_types: []
platforms: ["Windows"]
developers: ["Vectric"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Vectric VCarve and Aspire job (CRV, CRV3D)

Drawings for signs and carvings that a milling machine will cut. A file holds the outlines and lettering, the size of the material and the paths of the cutter. Aspire adds carved shapes in relief.

## How to recognise it

- `.crv` and `.crv3d` are OLE compound files: `D0 CF 11 E0 A1 B1 1A E1`. They hold the streams `VersionData/Version` and `VectorData/2dDataV2`.
- `.3dClip` is another layout and starts with `02 00 01 00 01 00 1A 00 00 00` in files of version 12.

## Versions and variants

| Ending | What it is |
|---|---|
| `.crv` | job of VCarve and Cut2D |
| `.crv3d` | job of Aspire |
| `.3dClip` | a carved shape from a collection |

The layout of the streams changed several times between versions 6.5 and 13.

## What opens it

| Program | What it does |
|---|---|
| PureCutCNC | open source; reads jobs of versions 6.5 to 13 and `.3dClip` |
| VCarve, Cut2D and Aspire (closed) | the original programs |

## Documentation

- [CRV3D and CRV](https://github.com/PureCutCNC/purecutcnc/blob/58ab0fcd6023dc9122a102360777a07ab1202bf9/src/import/vectric/vectric-crv3d-format.md): a free specification, worked out from files that its author made
- [3dClip](https://github.com/PureCutCNC/purecutcnc/blob/58ab0fcd6023dc9122a102360777a07ab1202bf9/src/import/vectric/vectric-3dclip-format.md): the same for `.3dClip`
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-c.html)

## Samples

- PureCutCNC keeps an [example 3dClip](https://github.com/PureCutCNC/purecutcnc/tree/58ab0fcd6023dc9122a102360777a07ab1202bf9/src/import/vectric) in the folder `__fixtures__`

## Original software

- [Free trials](https://www.vectric.com/free-trial), from the maker; they do not save toolpaths

It was not opened for this page.

## Related formats

- [EzCad laser marking job (EZD)](../e/ezcad-ezd.md) is a job for engraving with a laser

## Technical specification

From the free specification, not from the makers:

- `PreviewData/Preview2D_GIF` is a small GIF picture of the job. `PreviewData/Preview3D_PNG` is a PNG picture; it is missing in flat jobs. Both can be used without knowing the rest.
- `VectorData/2dDataV2` holds the layers, outlines and text.
- `VectorData/MaterialSize` holds the size of the material. Its byte 4 tells the unit: 0 for inches, 1 for millimetres.
- `ModelObjects/ObjectData` holds the reliefs, packed with LZMA.
- Numbers are little-endian.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [CRV3D and CRV](https://github.com/PureCutCNC/purecutcnc/blob/58ab0fcd6023dc9122a102360777a07ab1202bf9/src/import/vectric/vectric-crv3d-format.md)
- [3dClip](https://github.com/PureCutCNC/purecutcnc/blob/58ab0fcd6023dc9122a102360777a07ab1202bf9/src/import/vectric/vectric-3dclip-format.md)
- [TrID, list of file types](https://mark0.net/soft-trid-deflist-c.html)
