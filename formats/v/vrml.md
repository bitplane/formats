---
id: vrml
name: "VRML"
also_known_as: ["Virtual Reality Modeling Language"]
kinds: ["3D model or scene"]
extensions: ["wrl", "wrz"]
mime_types: ["model/vrml"]
platforms: []
developers: ["Web3D Consortium"]
first_released: "1994"
date_basis: "sourced"
registry_ids:
  just_solve: "VRML"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# VRML

Scenes in three dimensions, made for the web, as plain text. [X3D](../x/x3d.md) followed it. Pictures on the surfaces are mostly separate files, but small ones can be written into the scene itself.

## How to recognise it

VRML97 files start with the text `#VRML V2.0 utf8`, files of version 1.0 with `#VRML V1.0 ascii`. A file can be packed with gzip; then these texts only appear after unpacking. Packed files end in wrz, wrl.gz or just wrl ([Just Solve](http://fileformats.archiveteam.org/wiki/VRML)).

## Versions and variants

| Version | Date | What changed | Source |
|---|---|---|---|
| VRML 1.0 | November 1994 | The first version; close to SGI's Open Inventor | [Wikipedia: VRML](https://en.wikipedia.org/wiki/VRML) |
| VRML97 (2.0) | 1997 | ISO/IEC 14772-1; first published as a draft in August 1996 | as above |

## What opens it

| Program | What it does |
|---|---|
| Castle Model Viewer (open source) | shows VRML 1.0 and VRML 2.0; a sister program converts them to X3D |
| PNGCrushCS | reads only pictures written inside a `PixelTexture` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Description: <https://en.wikipedia.org/wiki/VRML>
- [Web3D: VRML97, the nodes](https://www.web3d.org/documents/specifications/14772/V2.0/part1/nodesRef.html)

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [X3D](../x/x3d.md): the format that followed it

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
- [Just Solve: VRML](http://fileformats.archiveteam.org/wiki/VRML)
- [PNGCrushCS: `Hawkynt.FileFormats.Images/Formats/Vrml`](https://github.com/Hawkynt/PNGCrushCS/blob/f4768e0d78626e0ce3efe8e90de5fb01215d336e/Hawkynt.FileFormats.Images/Formats/Vrml)
- [Web3D: VRML97, the nodes](https://www.web3d.org/documents/specifications/14772/V2.0/part1/nodesRef.html)
