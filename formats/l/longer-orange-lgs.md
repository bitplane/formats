---
id: longer-orange-lgs
name: "Longer Orange sliced model (LGS)"
also_known_as: ["LGS30", "LGS120", "LGS4K"]
kinds: ["raster"]
extensions: ["lgs", "lgs30", "lgs120", "lgs4k"]
mime_types: []
platforms: []
developers: ["Longer3D"]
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
needs: ["date", "samples", "original software"]
---

# Longer Orange sliced model (LGS)

The print files of the Longer Orange resin 3D printers. A header with the times and speeds is followed by a small preview and one grey picture per layer with 16 shades.

## How to recognise it

The file begins with the eight letters `Longer3D`. The number at offset 0x10 names the printer.

## Versions and variants

| Ending | Number at 0x10 | Printer |
|---|---|---|
| `lgs` | 10 | Orange 10 |
| `lgs30` | 30 | Orange 30 |
| `lgs120` | 120 | Orange 120; has a second preview |
| `lgs4k` | 4000, 4500 | Orange 4K; pictures lie on their side |

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes all four |
| [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md) (Go) | reads and writes files of the Orange 10 and 30 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [LGSFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/LGSFile.cs) in UVtools
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/lgs/format.go) and [rle.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/lgs/rle.go) in uv3dp

## Samples

None recorded yet.

## Original software

Not found. The titles of archive.org were searched for "Longer3D", "Longer Orange" and "LongerWare". The maker's [page for downloads](https://www.longer.net/pages/download) was opened and has nothing for the Orange printers.

## Related formats

- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md): the same kind of file for other printers
- [Leica project file (LGS, LGSx)](../l/leica-lgs.md): an unrelated file with the same ending

## Technical specification

Numbers are stored low byte first. From 0x1C to 0x94 every field is a 32-bit float, also the sizes in pixels.

| Offset | Field |
|---|---|
| 0x00 | `Longer3D` |
| 0x08 | 0xFF000001 in known files; then 1 |
| 0x10 | printer |
| 0x18 | 34 in known files |
| 0x1C, 0x20 | pixels per millimetre in the two directions |
| 0x24, 0x28 | number of pixels in the two directions |
| 0x2C | layer height in mm |
| 0x30, 0x34 | exposure and bottom exposure in milliseconds |
| 0x3C, 0x40 | wait before exposure, for other and bottom layers, in milliseconds |
| 0x44 | height of all bottom layers together |
| 0x4C, 0x50 | bottom lift height, lift height |
| 0x54, 0x58 | lift speed, twice |
| 0x5C, 0x60 | bottom lift speed, twice |
| 0x94 | height of the print space |
| 0xA4 | number of layers |
| 0xAC, 0xB0 | width and height of the preview, 32-bit whole numbers |

The preview starts at 0xB4. It has 16 bits per pixel, high byte first, with red in the upper 5 bits and blue in the lower 5. In files of the Orange 120 a picture in PNG form comes next.

Then the layers follow, each with a 32-bit size and its data. In a data byte the upper 4 bits are the grey (0 black, 15 white) and the lower 4 bits are a digit of the run length. When the next byte has the same grey, its lower 4 bits are the next digit of the same length, so the length is a number in base 16 with its highest digit first. A byte with another grey starts a new run. Runs go on over the ends of rows, and together they fill the whole picture.

## Open questions and notes

- The two readers name the directions in 0x1C to 0x28 the other way round: UVtools has X first, uv3dp has Y first. UVtools exchanges the two sizes when X is the larger one and speaks of differences between versions of the slicing programs.
- For the two printer types with 4K screens UVtools turns the picture of a layer by 90 degrees against the clock after reading.
- For the preview UVtools takes 6 bits of green, uv3dp only the upper 5 of them.
- About twenty numbers in the header are not understood.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) and [uv3dp](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/README.md)
- [LGSFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/LGSFile.cs)
- [format.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/lgs/format.go)
- [rle.go](https://github.com/ezrec/uv3dp/blob/9a09778f8e18b1bc71929e32fc9c7c023832855b/lgs/rle.go)
