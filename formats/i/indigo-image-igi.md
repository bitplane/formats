---
id: indigo-image-igi
name: "Indigo Image (IGI)"
also_known_as: ["Violet IGI"]
kinds: ["raster"]
extensions: ["igi"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Glare Technologies"]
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
needs: ["date", "samples", "documentation"]
---

# Indigo Image (IGI)

A picture that the 3D renderer Indigo has saved, with full precision and without any correction for the screen. Indigo can go on with a render from such a file.

## How to recognise it

The first four bytes are the number 66613373 with the low byte first: `7D 70 F8 03`.

## Versions and variants

Version 1 is the one described here.

## What opens it

| Program | What it does |
|---|---|
| Indigo Renderer | reads and writes |
| LuxRender (C++) | writes only; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LuxRender: `igiio.h`](https://github.com/LuxRender/Lux/blob/3550ad33f0d5a3f2a6c5fe435e4a853088db82a5/core/igiio.h) and [`igiio.cpp`](https://github.com/LuxRender/Lux/blob/3550ad33f0d5a3f2a6c5fe435e4a853088db82a5/core/igiio.cpp): the header and the writing of the pixels.
- [Indigo manual: file types](https://www.indigorenderer.com/documentation/manual/indigo-interface/indigo-file-types): what the file is for.

## Samples

None recorded yet.

## Original software

- [Indigo Renderer 4.4.18 for Windows](https://downloads.indigorenderer.com/dist/beta/IndigoRenderer_4.4.18_Setup.exe)
- [the same for macOS](https://downloads.indigorenderer.com/dist/beta/IndigoRenderer4.4.18.dmg)
- [the same for Linux](https://downloads.indigorenderer.com/dist/beta/IndigoRenderer_v4.4.18.tar.gz)
- the maker's [page of downloads](https://www.indigorenderer.com/download-indigo-renderer)

None of them was opened for this page.

## Related formats

- [Indigo Renderer mesh](../i/indigo-mesh.md), the renderer's format for 3D shapes

## Technical specification

Low byte first.

| Offset | Size | Meaning |
| --- | --- | --- |
| 0 | 4 | 66613373 |
| 4 | 4 | version, 1 |
| 8 | 8 | number of samples, 64-bit float |
| 16 | 4 | width |
| 20 | 4 | height |
| 24 | 4 | supersampling factor, at least 1 |
| 28 | 4 | 1 if the pixels are packed with zip |
| 32 | 4 | size of the pixel data in bytes |
| 36 | 4 | colour space; 0 is XYZ |
| 40 | 5000 | unused |
| 5040 | | pixels |

Width and height are those of the stored picture, with the supersampling already in them. A pixel has three 32-bit floats: X, Y and Z. The top row comes first. LuxRender writes the pixels without packing.

## Open questions and notes

- LuxRender's source says that its description of the header comes from Violet, a program under the GPL licence that prepares such pictures for the screen.

## Sources

- Date: no source
- [LuxRender: `igiio.h`](https://github.com/LuxRender/Lux/blob/3550ad33f0d5a3f2a6c5fe435e4a853088db82a5/core/igiio.h)
- [`igiio.cpp`](https://github.com/LuxRender/Lux/blob/3550ad33f0d5a3f2a6c5fe435e4a853088db82a5/core/igiio.cpp)
- [Indigo manual: file types](https://www.indigorenderer.com/documentation/manual/indigo-interface/indigo-file-types)
