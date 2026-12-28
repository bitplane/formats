---
id: flir-fpf
name: "FLIR FPF"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["fpf"]
mime_types: []
platforms: []
developers: ["FLIR Systems"]
first_released: "~1998"
date_basis: "unsourced estimate"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["flirFPF"]
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# FLIR FPF

FPF (FLIR Public Format) is a format for pictures from heat cameras by FLIR Systems. Each pixel is a temperature or another measured value.

## How to recognise it

Extension `.fpf`. Files begin with the text `FPF Public Image Format`, padded with zeros to 32 bytes.

Names other tools give it: `FLIR Public Format bitmap`.

## Versions and variants

None were found.

## What opens it

| Program | What it does |
|---|---|
| [ExifTool](https://exiftool.org/TagNames/FLIR.html) | reads the values of the header; does not decode the picture |
| tkimg `img::flir` | reads whole and floating-point values and turns them into shades of grey; does not write |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [tkimg: img-flir](https://tkimg.sourceforge.net/RefMan/files/img-flir.html)
- [tkimg: `flir.c`](https://github.com/Starlink/tkimg/blob/8962052e0550882122eddd6c4a51534d279eb28a/flir/flir.c): the whole header and the pixels, in a copy of tkimg's source
- [ExifTool: `FLIR.pm`](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/FLIR.pm): the places of the header values, with notes on version 1

## Samples

- [dexvert samples: flirFPF](https://sembiance.com/fileFormatSamples/image/flirFPF/)

## Original software

- [ThermaCAM Explorer 99](https://archive.org/details/Thermacam): a viewer for Windows 98, `TCEXPSETUP.EXE` (4,856,663 bytes); the item also has picture files of an Agema Thermovision 470, with names such as `I0000100.002`

It is a program of the maker for pictures of its cameras. Whether it reads or writes FPF is not proven.

## Related formats

- [FLIR FFF](../f/flir-fff.md): the format with the raw values of the sensor

## Technical specification

From the source of tkimg and ExifTool. All numbers have the low byte first. A temperature is a 4-byte floating-point number in kelvin.

The header has 892 bytes:

| Byte (hex) | Size | Meaning |
|---|---|---|
| 000 | 32 | `FPF Public Image Format` |
| 020 | 4 | version, usually 2 |
| 024 | 4 | where the pixels start |
| 028 | 2 | what the values are: 0 temperature; see the notes for others |
| 02A | 2 | kind of number: 0 = 16-bit whole number, 1 = 32-bit whole number, 2 = 32-bit floating point, 3 = 64-bit floating point |
| 02C, 02E | 2, 2 | width, height |
| 030 | 4 | counter of the outside trigger |
| 034 | 4 | number of the frame in a series |
| 078 | 3 × 32 | camera: model, part number, serial number |
| 0D8, 0DC | 4, 4 | lowest and highest temperature the camera can measure |
| 0E0 | 3 × 32 | lens: model, part number, serial number |
| 140 | 3 × 32 | filter: model, part number, serial number |
| 1E0 | 4 | emissivity, 0 to 1 |
| 1E4 | 4 | distance in metres |
| 1E8, 1EC | 4, 4 | reflected temperature, temperature of the air |
| 1F0 | 4 | humidity, 0 to 1 |
| 1F4, 1F8 | 4, 4 | how much the air lets through: calculated, estimated |
| 1FC | 4 | reference temperature |
| 200, 204 | 4, 4 | window in front of the camera: temperature, how much it lets through |
| 248 | 7 × 4 | year, month, day, hour, minute, second, thousandth of a second |
| 2A4 | 6 × 4 | lowest and highest value of the scale: of the camera, calculated, real |

All other bytes are spare. The pixels follow, one number for each, row after row from the top, without packing.

## Open questions and notes

- The programs disagree about the number at byte 028. ExifTool: 1 difference of temperatures, 2 object signal, 3 difference of object signals. tkimg: 2, 4 and 5 for the same three.
- ExifTool looks for the part number of the filter at 150 (hex). By the order of the fields in tkimg it is at 160.
- FLIR's own description gives the date of version 1 a length of 32 bytes, ExifTool notes. The author had no file of version 1 to check this.
- tkimg does not use the number at byte 024. It reads the pixels straight after the header.

## Sources

- Date: no source
- <https://tkimg.sourceforge.net/RefMan/files/img-flir.html>
- [tkimg: `flir.c`](https://github.com/Starlink/tkimg/blob/8962052e0550882122eddd6c4a51534d279eb28a/flir/flir.c)
- [ExifTool: `FLIR.pm`](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/FLIR.pm)
- [TrID's definition list](https://mark0.net/soft-trid-deflist.html) (FLIR Public Format bitmap)
