---
id: chitubox-phz
name: "Chitubox PHZ sliced model"
also_known_as: [".phz", "Phrozen PHZ"]
kinds: ["raster"]
extensions: ["phz"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["CBD Technology"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool; library"
status: researched
needs: ["date", "samples", "original software"]
---

# Chitubox PHZ sliced model

A file of layer pictures for resin 3D printers, written by the slicing program Chitubox. It is a relative of the [CTB file](../c/chitubox-ctb-cbddlp.md) with the same blocks in another order and a different coding of the grey pixels. The printer Phrozen Sonic Mini uses it.

## How to recognise it

The first four bytes are AE 83 DA 9F (the 32-bit number 0x9FDA83AE, low byte first), followed by the version number 2.

## Versions and variants

Only version 2 is described in the sources. The [Voxelab FDG sliced model](../v/voxelab-fdg.md) file has the same pictures under another header.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes it |
| [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md) (Go) | reads and writes it |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [phz.adoc](https://github.com/cbiffle/catibo/blob/b573b189255960b0954f2d0f4bda284bda7fed79/doc/phz.adoc): a description worked out from files by Cliff L. Biffle for the project catibo
- [PHZFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/PHZFile.cs) in UVtools and [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/phz/format.go) in uv3dp: two readers

## Samples

None recorded yet.

## Original software

Chitubox

## Related formats

- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md): the relative with the same preview pictures
- [Voxelab FDG sliced model](../v/voxelab-fdg.md): the same pictures and blocks, other header

## Technical specification

Numbers are stored low byte first; "float" is a 32-bit float.

| Offset | Field |
|---|---|
| 0x00 | mark 0x9FDA83AE |
| 0x04 | version, 2 |
| 0x08 | layer height in mm, float |
| 0x0C, 0x10 | exposure and bottom exposure in seconds, floats |
| 0x14 | number of bottom layers |
| 0x18, 0x1C | width and height of the pictures in pixels |
| 0x20 | position of the large preview |
| 0x24 | position of the layer table |
| 0x28 | number of layers |
| 0x2C | position of the small preview |
| 0x30 | print time in seconds |
| 0x34 | projection: 0 normal, 1 mirrored |
| 0x38 | level of smoothing |
| 0x3C, 0x3E | light power and bottom light power, 16 bits each |
| 0x48 | height of the model, float |
| 0x4C | size of the print space: x, y, z, floats |
| 0x58 | key of the scrambling; 0 means that the pictures are plain |
| 0x5C, 0x60 | light-off time for bottom layers and other layers, floats |
| 0x64 | number of bottom layers again |
| 0x6C to 0x7C | bottom lift height and speed, lift height and speed, retract speed, floats |
| 0x80, 0x84, 0x88 | volume in ml, weight in g, cost, floats |
| 0x90, 0x94 | position and length of the printer's name |
| 0xB0 | a number that is 0x1C in known files |
| 0xB4 | time of writing, in minutes since 1970 |
| 0xB8 | information on smoothing |
| 0xBC | version of the program |

The header is 216 bytes long. Bytes that are left out in the table are zero or unknown.

**Previews.** Each has a head of 32 bytes (width, height, position of the data, length, 16 more bytes) and the same coding of 15-bit colours as in the CTB file.

**Layer table.** 36 bytes for each layer: height, exposure and light-off time as floats; position and size of the data; page number (the position counts in pages of 4 GB); three unknown numbers.

**Layer pictures.** Row by row from the top left. One byte is one step:

- highest bit set: one pixel. The other 7 bits are its grey. UVtools makes 8 bits of it by adding the lowest bit once more, and takes all results from 0xFC on as full white.
- highest bit clear: the last pixel is repeated that many times more.

Unlike in the CTB file there are no longer counts. Written files keep each count to 0x7D or less and start a new pixel in the middle of every row, says the description of catibo.

When the key is not 0, the data of each layer is mixed (XOR) with a row of numbers made from the key and the layer's number. The three sources above agree on how, and each shows the calculation.

## Open questions and notes

The meaning of several bytes is unknown to all three sources.

## Sources

- Date: no source
- [phz.adoc](https://github.com/cbiffle/catibo/blob/b573b189255960b0954f2d0f4bda284bda7fed79/doc/phz.adoc)
- [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md): the readers in the folder `phz`
- [PHZFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/PHZFile.cs)
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/phz/format.go)
