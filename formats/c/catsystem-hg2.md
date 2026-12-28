---
id: catsystem-hg2
name: "CatSystem2 HG-2"
also_known_as: ["HG2"]
kinds: ["raster"]
extensions: ["hg2"]
mime_types: []
platforms: ["Windows"]
developers: []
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
needs: ["date", "samples", "documentation", "original software"]
---

# CatSystem2 HG-2

Pictures of the visual novel engine CatSystem2, in the form that came before [HG-3](../c/catsystem-hg3.md). A file can hold several pictures, each a part of a larger canvas. The pixels are packed with zlib after a step that joins bits of the same weight.

## How to recognise it

Starts with `HG-2`.

## Versions and variants

The number at offset 8 is the version.

| Version (hex) | Data starts at | Rows |
|---|---|---|
| 10 | 48 | top row first |
| 20 | 80 | bottom row first |
| 25 | 88 | bottom row first |

## What opens it

| Program | What it does |
|---|---|
| [GARbro](https://github.com/crskycode/GARbro) | shows the first picture |
| [Crass](https://github.com/shangjiaxuan/Crass-source) | unpacks archives and turns the picture into a BMP |
| [TriggersTools.CatSystem2](https://github.com/trigger-segfault/TriggersTools.CatSystem2) | turns the pictures of a file into PNG |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [GARbro, `ImageHG2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CatSystem/ImageHG2.cs): header, versions and unpacking
- [TriggersTools, `Hg2Image.Structs.cs`](https://github.com/trigger-segfault/TriggersTools.CatSystem2/blob/47fdcb605c16a5d93a97cb2894684326f21885c8/src/TriggersTools.CatSystem2.Shared/Extract/Structs/Hg2Image.Structs.cs): the header with names for nearly all fields
- [Crass, `CatSystem2.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/CatSystem2/CatSystem2.cpp): a further reader

## Samples

None recorded yet.

## Original software

The version of the engine that wrote HG-2 was not found. The Internet Archive has the later [CatSystem2 3.01 and 4.01](https://archive.org/details/catsystem2) (Windows, 2016), whose lists name `.hg3` pictures but no `.hg2`. It was not opened for this page. The maker's site refuses automated readers.

## Related formats

- [CatSystem2 HG-3](../c/catsystem-hg3.md): the later form, with the same packing

## Technical specification

Numbers are little-endian, 4 bytes each, if nothing else is said.

| Offset | Meaning |
|---|---|
| 0 | `HG-2` |
| 4 | size of the header |
| 8 | version |
| 12 | width |
| 16 | height |
| 20 | bits a pixel, 2 bytes |
| 22 | bits used in a channel, 2 bytes |
| 24 | not known, 8 bytes |
| 32 | packed size of the data |
| 36 | its unpacked size |
| 40 | packed size of the control bits |
| 44 | their unpacked size |

Versions 20 and 25 (hex) go on:

| Offset | Meaning |
|---|---|
| 48 | length of this further part |
| 52 | number of the picture |
| 56 | width of the canvas |
| 60 | height of the canvas |
| 64 | place from the left |
| 68 | place from the top |
| 72 | whether it is transparent |
| 76 | distance to the next picture, or 0 for the last |
| 80 | version 25: middle of the figure, across |
| 84 | version 25: base line, down |

The data and the control bits are two zlib streams, one after the other. How they are joined to pixels is described at [CatSystem2 HG-3](../c/catsystem-hg3.md). Pixels are blue, green, red and, with 32 bits, alpha.

In version 10 (hex) a channel may use only 1 to 7 bits. The three colours are then stretched to 0 to 255. Alpha isn't stretched, but it is turned round there: 0 is solid.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [GARbro, `ImageHG2.cs`](https://github.com/crskycode/GARbro/blob/e5de6d7ce057dae3ad81eacb11824d8df3144656/ArcFormats/CatSystem/ImageHG2.cs)
- [TriggersTools, `Hg2Image.Structs.cs`](https://github.com/trigger-segfault/TriggersTools.CatSystem2/blob/47fdcb605c16a5d93a97cb2894684326f21885c8/src/TriggersTools.CatSystem2.Shared/Extract/Structs/Hg2Image.Structs.cs)
- [Crass, `CatSystem2.cpp`](https://github.com/shangjiaxuan/Crass-source/blob/4aff113b98fc39fb85f64501ab47c580df779a3d/cui/CatSystem2/CatSystem2.cpp)
