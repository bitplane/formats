---
id: rli
name: "RLI"
also_known_as: ["RealWorld Layered Image"]
kinds: ["raster"]
extensions: ["rli"]
mime_types: []
platforms: ["Windows"]
developers: ["RealWorld Graphics"]
first_released: "?1990"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: "RLI"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "original software"
status: researched
needs: ["date", "samples"]
---

# RLI

Pictures with layers from RealWorld Paint, a program for Windows to draw pictures and small animations.

## How to recognise it

Files start with ASCII "`RWLayeredImage_1`".

## Versions and variants

| Program version | What changed | Source |
|---|---|---|
| 2011 | Animation | [RealWorld](http://www.rw-designer.com/rli-specification) |
| 2012 | Things outside the visible area; layers with lines and shapes | [RealWorld](http://www.rw-designer.com/rli-specification) |

The maker says that older programs may not open newer files.

## What opens it

| Program | What it does |
|---|---|
| [RealWorld Paint](http://www.rw-designer.com/image-editor) (Windows) | the owner's own; reads and writes. Its page also offers the source code |

No other program was found.

## Documentation

- [Specification of the RLI file format](http://www.rw-designer.com/rli-specification), RealWorld

## Samples

None recorded yet.

## Original software

- [RealWorld Paint 2023.1](http://www.rw-designer.com/image-editor): Windows, the full program; writes this format

## Related formats

- [OpenRaster](../o/openraster.md): an open format with layers

## Technical specification

Numbers are little-endian. After 16 bytes of signature come blocks with four letters, a length and data, filled up to a multiple of 4 bytes:

| Block | What is there |
|---|---|
| `CNVS` | size and resolution. Without it, the picture is 256×256 |
| `FRMI` | how long the next frame is shown |
| `CHDF` | background colour and gamma |
| `LAER` | a layer, with blocks for its name and how it is mixed |

A program should skip blocks that it does not know.

## Open questions and notes

- PNGCrushCS has a request for this format: [issue 1074](https://github.com/Hawkynt/PNGCrushCS/issues/1074)
- The specification also names the endings `.rri` and `.rvi` for files inside a layer, since version 2012.1: RRI when the layer reaches outside the visible area, RVI when it is made of lines and shapes. They are not described

## Sources

- Date: no source
- Description and quoted sections: [ArchiveTeam wiki](https://fileformats.archiveteam.org/wiki/RLI), CC0
- <http://www.rw-designer.com/image-editor>
- <http://www.rw-designer.com/rli-specification>
- <https://www.rw-designer.com/rli-specification>
