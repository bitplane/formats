---
id: substance-painter-spp
name: "Substance Painter project (SPP)"
also_known_as: ["Substance 3D Painter project"]
kinds: ["texture"]
extensions: ["spp"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["Allegorithmic", "Adobe"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: "Substance"
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Substance Painter project (SPP)

The project file of Substance Painter, a program that paints textures directly on a 3D model. It holds the model, the layers with every brush stroke, imported pictures, and the finished textures. The container is an [HDF5](../h/hdf5.md) file. The maker was Allegorithmic, now Adobe.

## How to recognise it

- The file is an HDF5 file: `89 48 44 46 0D 0A 1A 0A` at 0. Many scientific programs use the same container.
- Inside it an entry `paint/document.bin`, whose first four bytes are the number 0x1B7C2FDD, little-endian.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| Substance Painter | Adobe (closed program) |
| [spp-to-pawpaint](https://github.com/zayphir/spp-to-pawpaint/blob/c1a403a18d77206cf6a7e54c766a90d01079af63/README.md) | converter in Python; reads the layers, masks and finished textures for another painting program |
| Programs for HDF5 | list the entries and copy them out |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Notes on the format](https://github.com/zayphir/spp-to-pawpaint/blob/c1a403a18d77206cf6a7e54c766a90d01079af63/README.md) and [docbin.py](https://github.com/zayphir/spp-to-pawpaint/blob/c1a403a18d77206cf6a7e54c766a90d01079af63/converter/spp2pawpaint/docbin.py) of spp-to-pawpaint: worked out from files.
- [Substance](http://fileformats.archiveteam.org/wiki/Substance) at Just Solve: names the container.
- No description by the maker was found; Adobe's site doesn't let us in.

## Samples

None recorded yet.

## Original software

The program is sold by Adobe.

## Related formats

- [Substance material (SBSAR, SBS)](../s/substance-archive-sbsar.md): the materials that Painter uses.
- [HDF5](../h/hdf5.md): the container.

## Technical specification

Every entry is a list of bytes with one dimension and has an attribute `m3_x64_128`, a checksum of the MurmurHash3 kind.

| Entry | Contents |
|---|---|
| `paint/document.bin` | materials, layers, masks and strokes |
| `paint/scene.assbin` | the model: 512 bytes of header, then chunks, each starting with a 64-bit size that includes itself |
| `texture-cache/…` | finished textures, by material, stack and channel |

### `document.bin`

Little-endian. After the first number 0x1B7C2FDD comes a 32-bit number that tells two layouts apart.

- **1:** a tree of objects. Each object starts with the offset of its end and a class number (32 bits each). The class number -1 means that the class is described here: its name and a list of field names and types. Later objects name it by its number.
- **0:** used by version 9.1. The names of classes and fields are repeated in every object, and every value has its type before it.

| Type | Value |
|---|---|
| 0x01 to 0x04 | one to four 32-bit floating-point numbers |
| 0x05, 0x06 | one or two 32-bit whole numbers |
| 0x09 | whole number or choice, 32 bits (64 bits in the layout of version 9.1) |
| 0x0A | yes or no, one byte |
| 0x0B, 0x0C, 0x0F | 32-bit and 64-bit numbers without sign |
| 0x0D, 0x0E | matrix of 3 by 3 or 4 by 4 floating-point numbers |
| 0x10 | 32-bit length and UTF-8 text |
| 0x11 | list of structures |
| 0x12, 0x14 | object |
| 0x13 | list of objects |
| 0x15, 0x16 | flags for channels, 64 or 128 bits |

The root object is a `DataDocument`. Its `materials` hold stacks of layers; the lowest layer comes first.

### Texture cache

An entry starts with width, height, pixel format (as an OpenGL number) and size in the notation of the Qt library. Then come blocks: a 32-bit size, big-endian, and data packed with LZ4. The bottom row of the picture is first. The channels are numbered 1 base colour, 2 height, 4 specular, 8 opacity, 16 emission, 128 roughness, 8192 metal, 4194304 normal.

## Open questions and notes

- One open reader was found, from 2026, and no second one to compare it with. A program named SPPextract also exists, but its repository has no readable source.
- The numbers of the blending modes are positions in the program's own list: 2 normal, 4 multiply, 8 screen, 11 overlay, 25 pass through.

## Sources

- [Notes on the format](https://github.com/zayphir/spp-to-pawpaint/blob/c1a403a18d77206cf6a7e54c766a90d01079af63/README.md)
- [docbin.py](https://github.com/zayphir/spp-to-pawpaint/blob/c1a403a18d77206cf6a7e54c766a90d01079af63/converter/spp2pawpaint/docbin.py)
- [Substance](http://fileformats.archiveteam.org/wiki/Substance)
