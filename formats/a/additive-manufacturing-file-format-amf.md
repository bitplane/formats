---
id: additive-manufacturing-file-format-amf
name: "Additive Manufacturing File Format (AMF)"
also_known_as: ["AMF", "ISO/ASTM 52915"]
kinds: ["3D model or scene"]
extensions: ["amf"]
mime_types: ["application/x-amf"]
platforms: []
developers: ["ASTM International", "ISO"]
first_released: "2011"
date_basis: "Wikipedia gives 2 May 2011"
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

# Additive Manufacturing File Format (AMF)

AMF was made as the successor of STL for 3D printing. Where STL knows only triangles, an AMF file also has units, colours, several materials in one part, curved triangles and an arrangement of many objects on the printer's plate. It is an XML text, often packed in a ZIP archive that keeps the ending `.amf`. ASTM published it in 2011, later together with ISO.

## How to recognise it

Plain files are XML whose outermost element is `<amf`, usually with a `unit` attribute. Packed files begin like every ZIP archive, `50 4B 03 04`; the archive holds the XML file.

## Versions and variants

PrusaSlicer writes additions of its own: a version number in the metadata `slic3rpe_amf_version`, scale and mirror values in each instance, and its print settings in further `metadata` elements. Other programs skip what they do not know.

## What opens it

| Program | What it does |
|---|---|
| Open Asset Import Library (Assimp) | reads the XML form, without curved triangles |
| PrusaSlicer up to version 2.6 | read both forms and wrote the packed one; the file with the reader is gone from its present source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ISO/ASTM 52915](http://www.astm.org/Standards/ISOASTM52915.htm), the standard, is sold and was not opened for this page
- [Wikipedia, "Additive manufacturing file format"](https://en.wikipedia.org/wiki/Additive_manufacturing_file_format), which describes the elements one by one
- [Assimp's reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/AMF/AMFImporter.cpp), with comments on every element; [its materials and textures](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/AMF/AMFImporter_Material.cpp)
- [PrusaSlicer 2.6's reader and writer](https://github.com/prusa3d/PrusaSlicer/blob/e0f7263a4c8d3574ff9ab09b08363be55ef17da3/src/libslic3r/Format/AMF.cpp), written independently

## Samples

None recorded yet.

## Original software

- AMF is an open format of a standards body, and several programs write it
- [PrusaSlicer 2.6.0](https://github.com/prusa3d/PrusaSlicer/releases/tag/version_2.6.0), 2023, for Windows, macOS and Linux
- [Autodesk Meshmixer 3.5](https://archive.org/details/autodesk-meshmixer-v-3p-5-win-64), for Windows; its description names AMF

None of them was opened for this page.

## Related formats

- [3D Manufacturing Format (3MF)](../0-9/3d-manufacturing-format-3mf.md), another XML and ZIP based format for printing
- [STL (stereolithography)](../s/stl-stereolithography.md), the older format it was meant to replace

## Technical specification

**Elements**

| Element | Inside | Meaning |
|---|---|---|
| `amf` | – | The whole file; `unit` is `millimeter` (the default), `inch`, `feet`, `meter` or `micron` |
| `object` | `amf` | One part, with an `id` |
| `mesh` | `object` | Its geometry |
| `vertices` | `mesh` | One list for all volumes of the object |
| `vertex` | `vertices` | Holds `coordinates` with `x`, `y` and `z`, optionally `normal`, `edge` and `color` |
| `volume` | `mesh` | A closed body with an optional `materialid` |
| `triangle` | `volume` | `v1`, `v2`, `v3`: numbers of the corners, counted from 0 |
| `color` | object, volume, vertex, triangle or material | `r`, `g`, `b` and optionally `a`, from 0 to 1 |
| `material` | `amf` | A material with its `id`; number 0 means empty space |
| `composite` | `material` | A mixture of other materials |
| `texture` | `amf` | One channel of a picture, see below |
| `texmap` (`map` in older files) | `triangle` | Texture numbers for red, green, blue and alpha, and the texture coordinates of the three corners |
| `constellation` | `amf` | An arrangement of objects |
| `instance` | `constellation` | One object in it: `objectid`, a shift `deltax`, `deltay`, `deltaz` and rotations `rx`, `ry`, `rz` |
| `metadata` | nearly all | A text; its `type` says what it is, for example `name`, `author` or `description` |

Seen from outside, the corners of a triangle run counter-clockwise. Volumes of one object may share corner points but must not overlap.

**Colour.** The colour nearest to the triangle wins: triangle, vertex, volume, object, material. A value can be a formula of x, y and z instead of a number, also in mixtures; `tex(…)` in a formula looks up a texture and `rand(…)` gives noise. Assimp reads only numbers.

**Textures.** The attributes `width`, `height` and `depth` give the size, `type` is `grayscale`. The element's text is Base64: one byte for each pixel, from left to right, then from top to bottom, then layer by layer. A coloured picture therefore needs three textures.

**Curved triangles.** A `normal` in a vertex bends all edges that end there; an `edge` element gives the direction of a single edge at both ends. The reader divides such a triangle into four, five times over, so one becomes 1,024 flat ones.

## Open questions and notes

- The two readers do not say in which unit the rotations are; PrusaSlicer writes its own internal angles there.

## Sources

- [Wikipedia, "Additive manufacturing file format"](https://en.wikipedia.org/wiki/Additive_manufacturing_file_format)
- [Assimp's reader](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/AMF/AMFImporter.cpp)
- [its materials and textures](https://github.com/assimp/assimp/blob/b4af70c194cb7a8d35a3f32e8fe464c28e9a6809/code/AssetLib/AMF/AMFImporter_Material.cpp)
- [PrusaSlicer 2.6's reader and writer](https://github.com/prusa3d/PrusaSlicer/blob/e0f7263a4c8d3574ff9ab09b08363be55ef17da3/src/libslic3r/Format/AMF.cpp)
