---
id: pist-image
name: "PiST image"
also_known_as: ["PiST sprite"]
kinds: ["raster", "animation", "game graphics, sprite or bitmap font"]
extensions: ["pim"]
mime_types: []
platforms: ["Linux", "macOS", "Windows"]
developers: ["PiST project"]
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
needs: ["date"]
---

# PiST image

Pictures and sprites from the editor in PiST, a free program for writing Atari ST games and programs in assembly language. One file can have several groups of frames, and each frame can have layers.

## How to recognise it

The file is JSON text. It has `"format"` with the value `pist.image`. A TrID definition made from six files gives `{"active":[` as the start.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [PiST](https://github.com/idontwantyourspamthanks/PiST) | the program itself, free with source |

## Documentation

- [PiST, `ImageDocument.cpp`](https://github.com/idontwantyourspamthanks/PiST/blob/fa2ac1e66db16050f6cd1ed3d29b4199822d7403/src/image/ImageDocument.cpp): reader and writer
- [PiST, `ImageDocument.h`](https://github.com/idontwantyourspamthanks/PiST/blob/fa2ac1e66db16050f6cd1ed3d29b4199822d7403/src/image/ImageDocument.h): the parts of a picture and the limits
- [TrID: PiST image/sprite](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pim-pp.trid.xml): the first bytes

## Samples

- [`demo.pim`](https://github.com/idontwantyourspamthanks/PiST/blob/fa2ac1e66db16050f6cd1ed3d29b4199822d7403/demo/demo.pim) in the source of PiST

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

The version in the source opened here is 2. The main names:

| Name | Meaning |
|---|---|
| `palette` | the colours |
| `active` | the colours in use, at most 16 |
| `background` | the background colour |
| `sheets` | pictures from other files: path, width and height |
| `phases` | groups of frames: name, size, place on a sheet, and `frames` |

A frame has pixels, or layers with a name, a mark for visible, and pixels. A picture is at most 320 by 200 pixels. There can be 1024 sheets, 1024 phases, 4096 frames and 256 layers.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [PiST, `ImageDocument.cpp`](https://github.com/idontwantyourspamthanks/PiST/blob/fa2ac1e66db16050f6cd1ed3d29b4199822d7403/src/image/ImageDocument.cpp)
- [PiST, `ImageDocument.h`](https://github.com/idontwantyourspamthanks/PiST/blob/fa2ac1e66db16050f6cd1ed3d29b4199822d7403/src/image/ImageDocument.h)
- [TrID: PiST image/sprite](https://github.com/digipres/digipres.github.io/blob/a94ad492780f717ae2b3157b6e61f6ac5bd7b86f/_sources/registries/trid/triddefs_xml/defs/p/pim-pp.trid.xml)
