---
id: chitubox-ctb-cbddlp
name: "Chitubox sliced model (CTB, CBDDLP)"
also_known_as: ["CTB", "CBDDLP", "Chitubox Photon"]
kinds: ["raster"]
extensions: ["ctb", "cbddlp", "photon"]
mime_types: []
platforms: ["Windows", "macOS", "Linux"]
developers: ["CBD Technology"]
first_released: ""
date_basis: ""
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software"]
---

# Chitubox sliced model (CTB, CBDDLP)

The files that the program Chitubox writes for resin 3D printers. Such a printer hardens a whole layer at once by shining light through a screen, so the file is a stack of pictures, one per layer, with exposure times and movements. Printers of several makers read it. CBDDLP is the older form, with pictures in black and white. CTB has 7-bit grey and is usually scrambled with a key that stands in the file. Newer printers use a truly encrypted CTB.

## How to recognise it

The first four bytes, a 32-bit little-endian number:

| Number | File |
|---|---|
| 0x12FD0019 | CBDDLP, also with the ending `.photon` |
| 0x12FD0086 | CTB, versions 2 and 3 |
| 0x12FD0106 | CTB, versions 4 and 5 |
| 0xFF220810 | CTB version 4 for one printer, the UniFormation GKtwo |
| 0x12FD0107 | encrypted CTB |

## Versions and variants

- **CBDDLP / PHOTON:** one bit per pixel. Grey edges are made from several sets of layers, each with another exposure threshold.
- **CTB:** 7-bit grey in one set of layers. Version 3 adds settings for each layer, version 4 more settings and layers beyond 4 GB, version 5 a description of the resin.
- **Encrypted CTB:** another arrangement. The settings, and parts of the pictures, are encrypted with AES, and a signature stands at the end. UVtools reads it; the layout is not described here.
- **[PHZ](../c/chitubox-phz.md):** a relative with another arrangement of fields, described in catibo's [phz.adoc](https://github.com/cbiffle/catibo/blob/b573b189255960b0954f2d0f4bda284bda7fed79/doc/phz.adoc).

## What opens it

| Program | What it does |
|---|---|
| Chitubox | CBD Technology (closed program) |
| [UVtools](https://github.com/sn4k3/UVtools) | shows, repairs and converts files of resin printers; C# |
| [catibo](https://github.com/cbiffle/catibo) | tools and a library in Rust for CBDDLP, CTB and PHZ |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CBDDLP and CTB in catibo's documentation](https://github.com/cbiffle/catibo/blob/b573b189255960b0954f2d0f4bda284bda7fed79/doc/cbddlp-ctb.adoc): worked out from files in 2020.
- [ChituboxFile.cs](https://github.com/sn4k3/UVtools/blob/fbeb05e60e48680b9178d4b7be9667b53d3ec1c6/UVtools.Core/FileFormats/ChituboxFile.cs) in UVtools: covers versions 2 to 5.
- [CTBEncryptedFile.cs](https://github.com/sn4k3/UVtools/blob/fbeb05e60e48680b9178d4b7be9667b53d3ec1c6/UVtools.Core/FileFormats/CTBEncryptedFile.cs) in UVtools: the encrypted kind.
- No description by the maker was found.

## Samples

None recorded yet.

## Original software

No free source for old versions was looked for.

## Related formats

- [Anycubic Photon Workshop slice file](../a/anycubic-photon-workshop.md), [Anycubic Photon Workshop archive (PWSZ)](../a/anycubic-pwsz.md), [Elegoo GOO sliced model](../e/elegoo-goo.md): files with the same purpose by other makers.
- [CHITUBOX project](../c/chitubox-project.md): the models before they are cut into layers

## Technical specification

All numbers are little-endian, nothing is aligned, and offsets count from the start of the file. "Float" is a 32-bit floating-point number, other numbers have 32 bits unless noted.

### Header

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | magic number, see above |
| 4 | 4 | version |
| 8 | 12 | bed size x, y, z in mm, floats |
| 20 | 8 | zero |
| 28 | 4 | height of the whole print in mm, float |
| 32 | 4 | layer height in mm, float |
| 36 | 4 | exposure time in seconds, float |
| 40 | 4 | exposure time of the bottom layers, float |
| 44 | 4 | time with the light off, float |
| 48 | 4 | number of bottom layers |
| 52 | 8 | width and height of a layer in pixels |
| 60 | 4 | offset of the large preview |
| 64 | 4 | offset of the layer table |
| 68 | 4 | number of layers |
| 72 | 4 | offset of the small preview |
| 76 | 4 | expected printing time in seconds |
| 80 | 4 | projection: 0 normal, 1 mirrored |
| 84 | 8 | offset and size of the print parameters |
| 92 | 4 | number of layer sets for anti-aliasing (CBDDLP) |
| 96 | 4 | light power, then light power of the bottom layers: 16 bits each, 0 to 255 |
| 100 | 4 | key; 0 means not scrambled |
| 104 | 8 | offset and size of the slicer information |

### Print parameters

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | bottom layers: lift height in mm, lift speed in mm per minute; floats |
| 8 | 12 | other layers: lift height, lift speed, speed back down; floats |
| 20 | 12 | resin: volume in ml, mass in g, price; floats |
| 32 | 8 | time with the light off: bottom layers, other layers; floats |
| 40 | 4 | number of bottom layers |
| 44 | 16 | zero |

### Slicer information

| Offset | Size | Meaning |
|---|---|---|
| 0 | 28 | second stage of the movement and a rest, seven floats |
| 28 | 8 | offset and length of the printer's name |
| 36 | 4 | flags, see below |
| 40 | 4 | time of writing, in minutes since 1970 |
| 44 | 4 | level of anti-aliasing |
| 48 | 4 | version of the slicer, one part per byte: 0x01060300 is 1.6.3 |
| 52 | 8 | rest after the downward move; rest after the second lift; floats |
| 60 | 4 | number of transition layers |
| 64 | 4 | offset of the additional parameters of version 4 |
| 68 | 8 | zero |

The flags, after UVtools, are one byte for anti-aliasing, two bytes of padding, and one byte that says whether layers have settings of their own (0x20 to 0x50 for versions 2 to 5). Catibo reads the same four bytes as one number, 0 in CBDDLP and 15 in CTB. In 2020 it did not know the meaning of the time and of the transition layers either.

### Previews

Two small pictures, usually 400 by 300 and 200 by 125 pixels. Each has a header of 32 bytes: width, height, offset and length of the data, and 16 zero bytes. The data are 16-bit words with 5 bits red (highest), 6 green and 5 blue. The lowest bit of green, bit 5, is a flag: if it is set, another word follows, 0x3000 plus the number of further copies of the pixel. Runs go on across the end of a row.

### Layer table

| Offset | Size | Meaning |
|---|---|---|
| 0 | 4 | height of the layer in mm, float |
| 4 | 4 | exposure time, float |
| 8 | 4 | time with the light off, float |
| 12 | 8 | offset and length of the picture |
| 20 | 4 | page: this many times 4 GB is added to the offset (version 4 and later) |
| 24 | 4 | size of the additional layer settings |
| 28 | 8 | not known |

In CTB version 3 and later, 84 bytes stand directly before each picture: a copy of the entry, the total size, and movements, rests and light power of this layer.

### Pictures

- **CBDDLP:** one byte per run. The top bit is the pixel, the other seven are the length; Chitubox stays at 125 or less. For grey edges the whole table is repeated for each set: layer n of set k is entry n + k × number of layers.
- **CTB:** the lower seven bits of the first byte are the grey value. If its top bit is set, a length follows; otherwise the length is 1. UVtools widens the grey to eight bits by doubling it and setting the lowest bit.

| First byte of the length | Length |
|---|---|
| 0xxxxxxx | 7 bits |
| 10xxxxxx | 14 bits, one further byte |
| 110xxxxx | 21 bits, two further bytes |
| 1110xxxx | 28 bits, three further bytes |

The bytes of a length run from high to low. The rows run from top to bottom without padding.

**Scrambling.** If the key in the header isn't 0, every picture of a CTB is combined with a stream of bytes by exclusive or. The stream comes from a simple random number generator that is started with the key and the number of the layer, counted from 0. [crypto.rs](https://github.com/cbiffle/catibo/blob/b573b189255960b0954f2d0f4bda284bda7fed79/src/crypto.rs) shows it. As the key is in the file, nothing is really secret.

## Open questions and notes

- One constant of the generator differs in the last digit between catibo's text and its program. UVtools has the same value as the program.
- Catibo's authors met only version 2 in the header; UVtools reads versions 2 to 5.

## Sources

- [phz.adoc](https://github.com/cbiffle/catibo/blob/b573b189255960b0954f2d0f4bda284bda7fed79/doc/phz.adoc)
- [crypto.rs](https://github.com/cbiffle/catibo/blob/b573b189255960b0954f2d0f4bda284bda7fed79/src/crypto.rs) and [rle.rs](https://github.com/cbiffle/catibo/blob/b573b189255960b0954f2d0f4bda284bda7fed79/src/rle.rs)
- [CBDDLP and CTB in catibo's documentation](https://github.com/cbiffle/catibo/blob/b573b189255960b0954f2d0f4bda284bda7fed79/doc/cbddlp-ctb.adoc)
- [ChituboxFile.cs](https://github.com/sn4k3/UVtools/blob/fbeb05e60e48680b9178d4b7be9667b53d3ec1c6/UVtools.Core/FileFormats/ChituboxFile.cs)
- [CTBEncryptedFile.cs](https://github.com/sn4k3/UVtools/blob/fbeb05e60e48680b9178d4b7be9667b53d3ec1c6/UVtools.Core/FileFormats/CTBEncryptedFile.cs)
