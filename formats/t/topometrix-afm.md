---
id: topometrix-afm
name: "Topometrix AFM"
also_known_as: ["Thermicroscopes SPMLab"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["tfr", "ffr", "zfr", "zfp", "2fl", "flt"]
mime_types: []
platforms: []
developers: ["TopoMetrix"]
first_released: "~1992"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples"]
---

# Topometrix AFM

A height map from a TopoMetrix scanning probe microscope, saved by its SPMLab program. TopoMetrix later became ThermoMicroscopes and then part of Veeco.

## How to recognise it

The binary files start with `#R`, a digit for the version and a dot, such as `#R5.`. The `.flt` files start with the line `[Data Version]`, and the next line is `Program=SPMLab`.

## Versions and variants

Gwyddion reads SPMLab R4 to R7. Bio-Formats treats version 5 apart from the others. SPMLab also has a separate `.flt` format with floating-point numbers.

## What opens it

| Program | What it does |
|---|---|
| Gwyddion | reads R4 to R7; no writing |
| Bio-Formats | reads; no writing |
| [Gwyddion](https://gwyddion.net/documentation/user-guide-en/file-formats.html) | also reads the `.flt` files |
| FiberApp (MATLAB) | reads `.flt` files that hold heights; public source |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Bio-Formats: Topometrix](https://bio-formats.readthedocs.io/en/stable/formats/topometrix.html)
- [Bio-Formats: `TopometrixReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/TopometrixReader.java)

Bio-Formats says that it has no official description. Its reader follows code from ImageSXM.

- [spmlab.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spmlab.c), Gwyddion's reader for R3 to R7, in a copy of its source on GitHub
- [spmlabf.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spmlabf.c), its reader for `.flt`
- [FiberApp: `readFltImage.m`](https://github.com/ivan-usov/FiberApp/blob/576f0ac7f0ed0a9676cbf0a990f8e1435d0ab0b6/%2Butility/readFltImage.m): a second reader for `.flt`, with the units of the lengths

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None known.

## Technical specification

Low byte first. The start of the file is text: the version, the place where the pixels start, the date and a comment. Then come the width and the height, the real size and the scan settings. Each pixel has 16 bits.

Gwyddion's reader has these places for the main fields. Offsets are hexadecimal. In R5 and later, the text `#R` can occur several times. All offsets count from the last one.

| R3, R4 | R5, R6 | R7 | Contents |
|---|---|---|---|
| 104 | 104 | 104 | where the points start, 4 bytes |
| 196 | 25C | 29C | width and height, 4 bytes each |
| 1A2 | 268 | 2A8 | first and last x, first and last y |
| 1B2 | 288 | 2C8 | factor and offset for the values |
| 1C2 | 2A0 | 2E0 | units of z and of x and y, 10 characters each |
| 1E0 | 2BE | 2FE | number of layers, 2 bytes |

The ranges are 32-bit floats up to R4 and 64-bit floats from R5 on. The points are unsigned 16-bit numbers, one layer after another. Real value = number × factor + offset.

A `.flt` file starts with lines `name=value`: `ResolutionX`, `ResolutionY`, `ScanRangeX`, `ScanRangeY`, `XYUnit`, `ZUnit`, `ZTransferCoefficient` and `DataOffset`, among others. The points are 32-bit floats with the low byte first, bottom row first.

FiberApp takes only files with the line `DataName=Height`. It reads `ScanRangeX` and `ScanRangeY` as micrometres. The height is the number × `ZTransferCoefficient`, also in micrometres.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [Gwyddion: supported file formats](https://gwyddion.net/documentation/user-guide-en/file-formats.html)
- [Bio-Formats: `TopometrixReader.java`](https://github.com/ome/bioformats/blob/develop/components/formats-gpl/src/loci/formats/in/TopometrixReader.java)
- <https://bio-formats.readthedocs.io/en/stable/formats/topometrix.html>
- [FiberApp: `readFltImage.m`](https://github.com/ivan-usov/FiberApp/blob/576f0ac7f0ed0a9676cbf0a990f8e1435d0ab0b6/%2Butility/readFltImage.m)
- [spmlab.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spmlab.c)
- [spmlabf.c](https://github.com/RubelMozumder/gwyddion-fork/blob/d6e8801fcc1e92c5a753f973744cd114dda171d1/gwyddion/modules/file/spmlabf.c)
