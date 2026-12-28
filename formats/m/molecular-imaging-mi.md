---
id: molecular-imaging-mi
name: "Molecular Imaging MI (PicoScan)"
also_known_as: ["PicoScan MI", "Agilent PicoView MI"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["mi"]
mime_types: []
platforms: ["Windows"]
developers: ["Molecular Imaging"]
first_released: "<=2005"
date_basis: "sourced limit: the date of the oldest program that has it"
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

# Molecular Imaging MI (PicoScan)

Pictures and curves from the scanning probe microscopes of Molecular Imaging, a firm that later became a part of Agilent. A file has a header of text lines and then one or more pictures of the same area, for instance the height and the force.

## How to recognise it

The first line is `fileType`, six spaces and `Image`, or `Spectroscopy` for curves.

## Versions and variants

| Kind | Contents |
| --- | --- |
| `Image` | pictures, as 16-bit or 32-bit numbers or as text |
| `Spectroscopy` | curves, as lines of text |

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads both kinds; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Gwyddion: `mifile.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/mifile.c), in a copy of its source on GitHub: header, pictures and curves. The author's line names Chris Anderson of Molecular Imaging, so it comes from the maker.
- One search of public code found only copies of this reader.

## Samples

None recorded yet.

## Original software

Not found. archive.org and the web archive's list of molec.com were searched.

## Related formats

- [Molecular Imaging STP](../m/molecular-imaging-stp.md), the older format of the same maker

## Technical specification

**Header.** Every line has a name padded to 14 characters, and then the value. Lines that begin with a space are passed over.

| Name | Meaning |
| --- | --- |
| `xPixels`, `yPixels` | width and height, the same for all pictures |
| `xLength`, `yLength` | size of the area in metres |
| `bufferLabel` | begins the description of one picture and gives its name |
| `bufferUnit`, `bufferRange` | unit of this picture, and the value that the largest number stands for |
| `trace` | direction of the scan |
| `data` | last line; the value is empty or `BINARY` for 16-bit numbers, `BINARY_32` for 32-bit numbers, or `ASCII` |

Other lines describe the scan and the microscope, such as `mode`, `scanSpeed`, `scanAngle` and `bias`.

**Pictures.** They follow each other in the order of their descriptions. The numbers have a sign and the low byte first, and the bottom row comes first. Real value = number ÷ 32768 × `bufferRange`, or ÷ 2147483648 for 32-bit numbers.

In the text form there is one whole number for each pixel, also to be divided by 32768, and the top row comes first.

**Curves.** The number of points is given by `DataPoints`, and `chunk` lines describe the parts. The data has three columns of text; Gwyddion uses the second and the third.

## Open questions and notes

None recorded yet.

## Sources

- [Gwyddion: `mifile.c`](https://github.com/christian-sahlmann/gwyddion/blob/b0a16600d36fca015c2c3aabda489ea38db0e969/modules/file/mifile.c)
