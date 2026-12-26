---
id: fluke-is2
name: "Fluke IS2 thermal image"
also_known_as: []
kinds: ["raster", "scientific or geospatial", "document, catalogue or container"]
extensions: ["is2"]
mime_types: []
platforms: []
developers: ["Fluke"]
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
needs: ["date", "documentation", "specification"]
---

# Fluke IS2 thermal image

A heat picture from a hand-held thermal camera made by Fluke. One file holds the readings of the heat sensor, an ordinary photograph of the same scene and the numbers needed to turn readings into temperatures. Two quite different layouts use the same ending: older cameras write one block of binary data, newer ones a ZIP file.

## How to recognise it

The older form starts with the eight bytes `00 01 00 01 00 00 00 00`. The newer form starts with `PK 03 04`, as any ZIP file does, and holds a file named `CameraInfo.gpbenc`.

## Versions and variants

| Form | Seen from | Heat readings in |
|---|---|---|
| Binary | Ti25, FLXP320, FLXP320F, Ti55FT | A section of the file |
| ZIP | Ti400, Ti401P, Ti300, Ti480P | `Images/Main/IR.data` |
| ZIP | TiS75+, PTi120 | `CalTempDataRex.gpbenc` |

## What opens it

| Program | What it does |
|---|---|
| [serendip](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/README.md) | Reads both forms, as a Rust library. The program Blackbody uses it. The heat data of the FLXP320 and Ti55FT isn't fully read |
| [Fluke Thermal Reader](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/README.md) | Reads the ZIP form (Python, written with help from an AI tool). Tested by its author on the Ti480P, Ti300, TiS75+ and PTi120 |
| [goconvertis2](https://github.com/weisskopfjens/goconvertis2/blob/fbf3ce5dfcc9ea9b1277fb785dde73af8818955d/README.md) | Reads both forms, at fixed positions and for one picture size each (Go) |
| [Web-Thermal](https://github.com/paul-rickard/Web-Thermal/blob/baebe61f33f4ec65db4b1bed142ebf79fd7cea4b/view.php) | Cuts out only the JPEG photographs |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

No description from Fluke was found. The layout below comes from the source of the readers.
- [serendip, the binary form](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/src/parsing/blob/decode.rs)
- [serendip, the ZIP form](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/src/parsing/zip/decode.rs)
- [goconvertis2](https://github.com/weisskopfjens/goconvertis2/blob/fbf3ce5dfcc9ea9b1277fb785dde73af8818955d/convertis2/convertis2.go), a second reader of both forms
- [Fluke Thermal Reader](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/fluke_thermal_reader/parsers.py), a third reader of the ZIP form

## Samples

The folder `thermograms` of the serendip repository has files of several cameras.

## Original software

Fluke's own programs SmartView and Fluke Connect.

## Related formats

- [Fluke IS3 thermal video](../f/fluke-is3.md): video from the same cameras.
- [FLIR FFF](../f/flir-fff.md): the heat pictures of another camera maker.

## Technical specification

**Binary form**

Numbers are stored high byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 8 | `00 01 00 01 00 00 00 00` |
| 8 | 2 | Number of sections |
| 10 | 6 each | List of sections: 16-bit kind, 32-bit length in bytes |

The sections follow the list directly, in the same order.

| Kind | Content |
|---|---|
| `0x01` | Maker, model, lens and serial number, for the FlexCam cameras (Ti55FT, FLXP320); the text starts at byte 18 |
| `0x03` | The same for other cameras; the text starts at byte 23 |
| `0x16` | Photograph |
| `0x17` | Heat readings |
| `0x40` | Background temperature in °C, then emissivity, both 32-bit floating-point |
| `0x44` | Table to turn readings into temperatures |

The four texts are UTF-16 with the low byte first, and each ends with a zero character.

Both picture sections start with a head of 12 bytes:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | Way of storing: 0 plain in the photograph, 1 plain in the heat readings. 2 is a packed form found in another section (`0x10`) |
| 2 | 2 | Height |
| 4 | 2 | Width |
| 6 | 2 | Bits per pixel: 16 |
| 8 | 4 | Number of further bytes before the pixels |

The rows run from top to bottom, two bytes per pixel. A pixel of the photograph has 5 bits of red, 6 of green and 5 of blue, red in the highest bits. A pixel of the heat picture is a plain reading of the sensor.

The table in section `0x44` starts at byte 32 with the lowest and highest temperature as 32-bit floating-point numbers and a 16-bit count. Then come bands of 16 bytes: the lower and upper limit in tenths of a degree (16-bit, signed) and three floating-point numbers a, b, c. Within the band, reading = a·t² + b·t + c, where t is a temperature in °C.

**From reading to temperature**

Solving that formula for t gives the temperature of a perfectly black object. The true one follows from the emissivity ε, the background temperature B and the transmission τ of the air or window. With all temperatures in kelvin, T = ((t⁴ − (1 − ε)·B⁴) / (τ·ε))^¼. In the binary form τ is taken as 1.

**ZIP form**

The files ending in `.gpbenc` are Protocol Buffers messages. The field names aren't in the file, only numbers.

| File | Content |
|---|---|
| `Images/Main/IR.data` | Heat readings, 16 bits each, low byte first |
| `Images/Main/IRImageInfo.gpbenc` | Fields 4 and 5: width and height, twice those of the readings. 10: emissivity. 11: background in °C. 12: transmission. 14: a message with the lowest (6) and highest (7) temperature shown |
| `CalibrationData.gpbenc` | Field 1: date. Field 3, repeated: a curve with its range (3, 4), a wider range (5, 6) and bands (9). A band has its limits (1, 2) and c, b, a (3, 4, 5) |
| `CameraInfo.gpbenc` | Fields 12 and 13: size of the photograph. 22: maker. 23: serial number of the sensor part. 24: serial number of the camera. 26: model |
| `CalTempDataRex.gpbenc` | Heat picture of some cameras, in place of `IR.data` |
| `Images/Main/VLImageInfo.gpbenc` | Where the heat picture lies within the photograph |
| `Images/Main/050003C0.jpg` | Photograph. The name is the width and height in hexadecimal, here 1280×960 |
| `Markers/Standard/…` | Centre box, centre point, hottest and coldest point |

`IR.data` starts with as many 16-bit numbers as the picture is wide. The readings follow, row by row, from the top. So a camera with 320×240 readings has 241 rows in this file, and field 5 is twice 241.

In `CalTempDataRex.gpbenc`, field 4 is a message. Its field 11 holds one signed number of variable length for each pixel, row by row. serendip takes these as finished temperatures in tenths of a degree Celsius. Field 12 has 256 colours for display, with alpha in the highest byte, then red, green and blue. Field 4 has 16384 entries, thought to be the table from readings to temperatures. Files with this member have no extra row, so field 5 of `IRImageInfo.gpbenc` is exactly twice the height.

## Open questions and notes

- The readers disagree about the byte order of the binary form. serendip reads the pixels with the high byte first and has a test for it. goconvertis2 reads both pictures with the low byte first, at fixed distances after a run of twenty `FF` bytes.
- goconvertis2 also takes what follows the pictures of the binary form as sound, 16 bits, 8000 samples a second. serendip doesn't mention sound.
- The size in the head of `IR.data` is found in two places: serendip takes 32-bit numbers at bytes 182 and 186, each one less than the size, and Fluke Thermal Reader takes 16-bit numbers at bytes 384 and 386.
- For the TiS75+ and PTi120, Fluke Thermal Reader finds the same numbers in `CalTempDataRex.gpbenc` as serendip, but takes them as readings. It turns them into temperatures with a scale worked out from exported examples, and its author calls the result for the TiS75+ close but not exact. It also takes −1 as a pixel without a reading, where serendip sees −0.1 °C.
- `CalibrationData.gpbenc` can hold several curves. serendip uses the last one. Fluke Thermal Reader tries each and compares the result with the lowest and highest temperature in the file.
- Section `0x108` of the binary form seems to hold the scale of colours for display. No reader uses it.
- Still to find: thermal sections of the Ti55FT and FLXP320 cameras

## Sources

- Date: no source
- [README of serendip](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/README.md)
- [serendip, main source file](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/src/serendip.rs)
- [serendip, from readings to temperatures](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/src/thermal.rs)
- [serendip, fields of IRImageInfo](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/src/parsing/zip/format/ir_image_info.rs)
- [serendip, fields of CalibrationData](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/src/parsing/zip/format/calibration_data.rs)
- [serendip, fields of CalTempDataRex](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/src/parsing/zip/format/cal_temp_data_rex.rs)
- [README of goconvertis2](https://github.com/weisskopfjens/goconvertis2/blob/fbf3ce5dfcc9ea9b1277fb785dde73af8818955d/README.md)
- [README of Fluke Thermal Reader](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/README.md)
- [Fluke Thermal Reader, table of cameras](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/fluke_thermal_reader/camera_profiles.py)
- [view.php of Web-Thermal](https://github.com/paul-rickard/Web-Thermal/blob/baebe61f33f4ec65db4b1bed142ebf79fd7cea4b/view.php)
- [serendip, the binary form](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/src/parsing/blob/decode.rs)
- [serendip, the ZIP form](https://github.com/anieuwland/serendip/blob/3faef79274c0c4001ec87850d618843baf2e3f01/src/parsing/zip/decode.rs)
- [goconvertis2](https://github.com/weisskopfjens/goconvertis2/blob/fbf3ce5dfcc9ea9b1277fb785dde73af8818955d/convertis2/convertis2.go)
- [Fluke Thermal Reader](https://github.com/LoriGH25/Fluke-Thermal-Reader_Python/blob/721522ccfa0b369532ef69d4a822a6a9adcab72e/fluke_thermal_reader/parsers.py)
