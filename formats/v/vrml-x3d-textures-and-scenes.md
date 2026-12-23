---
id: vrml-x3d-textures-and-scenes
name: "VRML / X3D textures and scenes"
also_known_as: ["VRML", "X3D"]
kinds: ["vector"]
extensions: ["wrl", "x3d"]
mime_types: []
platforms: []
developers: ["Web3D Consortium"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# VRML / X3D textures and scenes

Scenes in three dimensions, made for the web. VRML is plain text; X3D, which followed it, is usually XML. Pictures on the surfaces are mostly separate files, but small ones can be written into the scene itself.

## How to recognise it

VRML97 files start with the text `#VRML V2.0 utf8`. X3D files in the VRML-like form start with `#X3D V`.

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| VRML 1.0 | November 1994 | The first version; close to SGI's Open Inventor | [Wikipedia: VRML](https://en.wikipedia.org/wiki/VRML) |
| VRML97 (2.0) | 1997 | ISO/IEC 14772-1; first published as a draft in August 1996 | as above |
| X3D | 2001 | Follows VRML; ISO/IEC 19775 to 19777; XML, VRML-like text or binary | [Wikipedia: X3D](https://en.wikipedia.org/wiki/X3D) |

## What opens it

| Program | What it does |
|---|---|
| Castle Model Viewer (open source) | shows VRML 1.0, VRML 2.0 and X3D; a sister program converts them to X3D |
| PNGCrushCS | reads only pictures written inside a `PixelTexture` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/VRML>
- [Web3D: VRML97, the nodes](https://www.web3d.org/documents/specifications/14772/V2.0/part1/nodesRef.html)
- [Web3D: X3D 3.3, textures](https://www.web3d.org/documents/specifications/19775-1/V3.3/Part01/components/texturing.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

Pictures get into a scene in three ways:

- `ImageTexture` names a picture file. Browsers must read [PNG](../p/png.md) and [JPEG](../j/jpeg.md).
- `MovieTexture` names a film.
- `PixelTexture` has the pixels written out as numbers: width, height, number of channels (1 to 4) and then one number for each pixel.

## Open questions and notes

- XnView can write this format but not read it.

## Sources

- Date: <https://en.wikipedia.org/wiki/VRML>
- <https://github.com/castle-engine/castle-model-viewer>
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Vrml`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Vrml)
- [Web3D: VRML97, the nodes](https://www.web3d.org/documents/specifications/14772/V2.0/part1/nodesRef.html)
- [Web3D: X3D 3.3, textures](https://www.web3d.org/documents/specifications/19775-1/V3.3/Part01/components/texturing.html)
- [Wikipedia: X3D](https://en.wikipedia.org/wiki/X3D)
