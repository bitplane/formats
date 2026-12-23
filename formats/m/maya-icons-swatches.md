---
id: maya-icons-swatches
name: "Maya icons / swatches"
also_known_as: []
kinds: ["raster"]
extensions: ["swatches"]
mime_types: []
platforms: []
developers: ["Autodesk"]
first_released: "~1998"
date_basis: "estimate, with a sourced limit of >=1998"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["mayaIconsOrSwatches"]
opened_by: "open tool"
status: researched
needs: ["date", "versions", "samples"]
---

# Maya icons / swatches

A file in which Maya, a 3D program now by Autodesk, keeps small pictures ("swatches") of materials. One file holds many pictures.

## How to recognise it

Begins with `MayaIcons`, `00 00 00 02` and `Swatches`. The extension is `.swatches`.

## Versions and variants

None recorded yet.

## What opens it

| Program | What it does |
|---|---|
| wuimg | decodes every picture in the file |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

None found from Autodesk.

- [Forum post on the layout](https://forum.highend3d.com/t/renderwindoweditor-snm/3411/6), worked out from several files

## Samples

- [dexvert samples: mayaIconsOrSwatches](https://sembiance.com/fileFormatSamples/image/mayaIconsOrSwatches/)

## Original software

None recorded yet.

## Related formats

- [Maya IFF](../m/maya-iff.md): Maya's picture format

## Technical specification

Big-endian. The header is 25 bytes: the text and number above, then the number of pictures in four bytes. For each picture:

| Size | Meaning |
|---|---|
| 2 | length of the name |
| 2 | width |
| 2 | height |
| 2 | not known |
| | name |
| width × height × 4 | pixels, not packed |

## Open questions and notes

None recorded yet.

## Sources

- Date: <https://en.wikipedia.org/wiki/Autodesk_Maya>
- [wuimg: `src/dec/mayaicon.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/dec/mayaicon.c)
- [wuimg: `src/lib/mayaicon.c`](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/lib/mayaicon.c)
- <https://forum.highend3d.com/t/renderwindoweditor-snm/3411/6>
