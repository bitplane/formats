---
id: x3d
name: "X3D"
also_known_as: ["Extensible 3D"]
kinds: ["3D model or scene"]
extensions: ["x3d", "x3dv", "x3db", "x3dz", "x3dvz", "x3dbz"]
mime_types: ["model/x3d+xml", "model/x3d+vrml", "model/x3d+binary"]
platforms: []
developers: ["Web3D Consortium"]
first_released: "2001"
date_basis: "sourced"
registry_ids:
  just_solve: "X3D"
  pronom: ["fmt/579", "fmt/580", "fmt/581", "fmt/582"]
  wikidata: ["Q930428"]
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# X3D

Scenes in three dimensions, made for the web. X3D followed [VRML](../v/vrml.md) and is an ISO standard. A scene can be stored as XML, as text like VRML or in a binary form, and can also be packed with gzip.

## How to recognise it

Files in the VRML-like form start with `#X3D V`. The XML form is an XML file; its signature was not looked up.

## Versions and variants

| Kind | Extension | MIME type |
|---|---|---|
| XML | `.x3d`, packed `.x3dz` | `model/x3d+xml` |
| text like VRML | `.x3dv`, packed `.x3dvz` | `model/x3d+vrml` |
| binary | `.x3db`, packed `.x3dbz` | `model/x3d+binary` |

X3D followed VRML in 2001. Version 4.0 is from 2023. From [Wikipedia](https://en.wikipedia.org/wiki/X3D).

PRONOM has a number for each version: fmt/579 (3.0), fmt/580 (3.1), fmt/581 (3.2) and fmt/582 (3.3).

## What opens it

| Program | What it does |
|---|---|
| Castle Model Viewer (open source) | shows X3D; a sister program converts older files to it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Web3D: X3D 3.3, textures](https://www.web3d.org/documents/specifications/19775-1/V3.3/Part01/components/texturing.html)

## Samples

None found yet.

## Original software

None found yet.

## Related formats

- [VRML](../v/vrml.md): the format before it

## Technical specification

The standard is ISO/IEC 19775 to 19777. Pictures get into a scene in three ways ([Web3D](https://www.web3d.org/documents/specifications/19775-1/V3.3/Part01/components/texturing.html)):

- `ImageTexture` names a picture file. Browsers must read [PNG](../p/png.md) and [JPEG](../j/jpeg.md).
- `MovieTexture` names a film.
- `PixelTexture` has the pixels written out as numbers: width, height, number of channels (1 to 4) and then one number for each pixel.

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/X3D> (its fact box says 1997, its text 2001)
- <https://github.com/castle-engine/castle-model-viewer>
- [Web3D: X3D 3.3, textures](https://www.web3d.org/documents/specifications/19775-1/V3.3/Part01/components/texturing.html)
- [TrID definitions](https://mark0.net/soft-trid-e.html): `Extensible 3D vector graphics (VRML)`
