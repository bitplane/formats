---
id: voxelab-fdg
name: "Voxelab FDG sliced model"
also_known_as: [".fdg"]
kinds: ["raster"]
extensions: ["fdg"]
mime_types: []
platforms: []
developers: []
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "library"
status: researched
needs: ["date", "developer", "samples", "original software"]
---

# Voxelab FDG sliced model

A file of layer pictures for the resin 3D printers of the maker Voxelab. It is a sibling of the [PHZ file](../c/chitubox-phz.md): the same previews, layer table and picture coding, but the fields of the header are in another order and the scrambling uses other numbers.

## How to recognise it

The first four bytes are C8 7A 3C BD (the 32-bit number 0xBD3C7AC8, low byte first), then the version number 2.

## Versions and variants

Only version 2 is known from the sources.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |
| [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md) (Go) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [FDGFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/FDGFile.cs) in UVtools
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/fdg/format.go) and [rle.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/fdg/rle.go) in uv3dp

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Voxelab" and "VoxelMaker". The maker's site voxelab3dp.com answered with an error, and so did the web archive's index of it.

## Related formats

- [Chitubox PHZ sliced model](../c/chitubox-phz.md): the sibling with the full description of the pictures
- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md): a wider relative

## Technical specification

Numbers are stored low byte first; "float" is a 32-bit float.

| Offset | Field |
|---|---|
| 0x00, 0x04 | mark, version 2 |
| 0x08 | number of layers |
| 0x0C | number of bottom layers; again at 0x14 |
| 0x10 | projection: 0 normal, 1 mirrored |
| 0x18, 0x1C | width and height in pixels |
| 0x20 | layer height in mm, float |
| 0x24, 0x28 | exposure and bottom exposure in seconds, floats |
| 0x2C, 0x30 | positions of the large and the small preview |
| 0x34 | position of the layer table |
| 0x38 | print time in seconds |
| 0x3C | level of smoothing |
| 0x40, 0x42 | light power and bottom light power, 16 bits each |
| 0x4C | height of the model, float |
| 0x50 | size of the print space: x, y, z, floats |
| 0x5C | key of the scrambling, 0 for none |
| 0x60 | information on smoothing |
| 0x64 | a number that is 0x4C in known files |
| 0x68, 0x6C, 0x70 | volume, weight, cost, floats |
| 0x74, 0x78 | position and length of the printer's name |
| 0x7C, 0x80 | bottom light-off and light-off time, floats |
| 0x88 to 0x98 | bottom lift height and speed, lift height and speed, retract speed, floats |
| 0xB8 | time of writing in minutes since 1970 |
| 0xBC | version of the program |

**Layer table.** 36 bytes for each layer. The first six numbers are those of the PHZ file (height, exposure, light-off time, position, size, page number). The other three are not understood; UVtools writes 84 in the first of them.

**Pictures and previews** are coded as in the PHZ file. The key makes another row of numbers than there; both readers show the calculation.

## Open questions and notes

UVtools and uv3dp agree on the order of the header.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) and [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md)
- [FDGFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/FDGFile.cs)
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/fdg/format.go)
- [rle.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/fdg/rle.go)
