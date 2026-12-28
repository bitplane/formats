---
id: standard-archive-format-saf
name: "Standard Archive Format (SAF)"
also_known_as: ["SAF", "AMSC Archive Format", "POD"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["saf", "pod"]
mime_types: []
platforms: []
developers: ["Advanced Missile Signature Center"]
first_released: "<=1995"
date_basis: "sourced limit: date in the specification of version 2.0"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["platform", "samples"]
---

# Standard Archive Format (SAF)

A format of an American missile test centre for pictures and measured series, mostly from infrared cameras. The head is plain text with a long list of possible fields on camera, target and flight.

## How to recognise it

`HdSize` and a space at the start, in big or small letters.

## Versions and variants

Version 2.0 of the specification is from 3 November 1995.

| Value of `KeyWrd` | Content |
| --- | --- |
| `IMG` | values, the usual kind |
| `CMAP` | palette and colour numbers |
| `PAV` | single points with place and value |
| `POD` | several measured values for the same steps, extension `.pod` |
| `XYPT`, `XYFN`, `XYTM`, `XYDI` | pairs of values |
| `YPT`, `YFN`, `YTM`, `YDI`, `YWL`, `YWN` | single values against point, file, time, distance, wavelength, wave number |

## What opens it

| Program | What it does |
|---|---|
| [OEDGE](https://github.com/ORNL-Fusion/OEDGE) | Fortran code for research on fusion. Its part for films of a heat camera reads whole numbers and floats, but no `RGB24` |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- Encyclopedia of Graphics File Formats, [SAF](https://www.fileformat.info/format/saf/egff.htm), with the list of all fields
- Advanced Missile Signature Center, [Standard File Format, version 2.0](https://web.archive.org/web/2020/https://www.fileformat.info/format/saf/spec/584cd4cf7f13463f9fe2ebf40e8ee10d/text.txt) (1995), the full specification, as archived
- OEDGE, [`saf_files.f90`](https://github.com/ORNL-Fusion/OEDGE/blob/e9259a2c57595fa4fbb8e50f9e0f8c451c715900/support/code/irtv/saf_files.f90): reader
- [SAF.HTM](https://archive.org/download/egff2/EGFF2.iso/GFF%2FVENDSPEC%2FSAF%2FSAF.HTM): the specification of version 2.0, amended in November 1995, on the companion CD of the Encyclopedia of Graphics File Formats, 1996

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

None recorded yet.

## Technical specification

**Head.** Text, lines end with LF or CR LF. Each field has a name, a space and a value. The order is free, big and small letters don't matter. Fields that aren't needed are left out. The first field is `HdSize`: the size of the head in bytes with all line ends, or `auto`. With `auto` the head ends with the word `data`.

The fields that a picture needs:

| Field | Meaning |
| --- | --- |
| `KeyWrd` | kind of data, see above |
| `XPixls`, `YPixls` | width and height |
| `DaType` | type of a value, see below |
| `BytOrd` | `LH` low byte first, `HL` high byte first, `VX` the order of the VAX |
| `NClrs`, `FrstCl` | number of colours and the first one |
| `ComPrs` | packing: `None` or `GZIP` |
| `ImSize` | size of the picture in bytes, after packing |
| `FldFrm`, `Intrlc` | half pictures in a picture, usually 2, and whether they are interlaced in the file, usually no |
| `StdUnt`, `DaUnit`, `SclFac` | unit and scale of the values |
| `BgType` | background to subtract: `Col` one value for each column, `Row` one for each row, `Avg`, `File`, `Fix`, `None` |

If `KeyWrd` is missing, it is `IMG`.

| `DaType` | Value |
| --- | --- |
| `ASCII` | text |
| `Int8` | 1 byte, 0 to 255 |
| `Int16`, `Int32`, `Int64` | whole numbers of 2, 4 and 8 bytes |
| `Flt32`, `Flt64` | floats of 4 and 8 bytes |
| `RGB24` | red, green, blue, a byte each |

**Data**, straight after the head:

- `IMG`: `XPixls` × `YPixls` values, row by row from the top. A tail can follow with values of the background as 4-byte floats, to be subtracted: `XPixls` values with `BgType Col`, `YPixls` values with `Row`.
- `CMAP`: 768 bytes with 256 colours, first all red values, then all green, then all blue ones. Then a colour number for each pixel, counted from 0.
- `PAV`: groups of x, y and value. The program sets them into a picture of `XPixls` × `YPixls`. The point 0, 0 is at the top left.
- `POD`: up to three lines of text with the names, the units and the secrecy of the series, if `PnSize`, `PuSize` and `PcSize` aren't 0. Then the values: `NParam` series of `NumDPs` values each. `PodOrd` tells whether a line has one value of each series (`COL`, usual) or one whole series (`Row`).

## Open questions and notes

- OEDGE takes `NumDPs` as the number of pictures in a file of a camera. They stand one after the other, each row by row. The specification uses `NumDPs` for the `POD` series.
- OEDGE also knows types with a `U` in front for whole numbers without a sign, such as `UInt16`. The specification has no such names.
- OEDGE wants a line `DATA` at the end of the head in every file, not only with `auto`.
- The sources don't tell which part is packed with gzip. The name `ImSize`, the size of the picture after packing, suggests only the picture.
- For files with several half pictures the specification says that the picture is taken as interlaced, but gives `NO` as the usual value of `Intrlc`.

## Sources

- Date: the specification is marked 1995
- [Standard File Format, version 2.0](https://web.archive.org/web/2020/https://www.fileformat.info/format/saf/spec/584cd4cf7f13463f9fe2ebf40e8ee10d/text.txt)
- [`saf_files.f90`](https://github.com/ORNL-Fusion/OEDGE/blob/e9259a2c57595fa4fbb8e50f9e0f8c451c715900/support/code/irtv/saf_files.f90)
- [SAF](https://www.fileformat.info/format/saf/egff.htm)
- [Companion CD of the Encyclopedia of Graphics File Formats](https://archive.org/details/egff2), 1996
