---
id: flir-fff
name: "FLIR FFF"
also_known_as: ["FLIR File Format", "FLIR SEQ"]
kinds: ["raster", "scientific or geospatial"]
extensions: ["fff", "seq", "fcf", "csq"]
mime_types: []
platforms: ["thermal cameras"]
developers: ["FLIR Systems"]
first_released: ""
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "documentation"]
---

# FLIR FFF

Pictures from heat cameras by FLIR. The file is a small container: the raw values of the sensor, the numbers needed to turn them into temperatures, the colour table and other parts. The same data is also hidden inside the JPEG files of FLIR cameras.

## How to recognise it

The first bytes are `46 46 46 00` (`FFF` and a zero). In some `.seq` files they are `41 46 46 00` (`AFF`).

In a JPEG file the data is in APP1 segments that start with `FLIR`.

## Versions and variants

| Kind | What it is | Source |
|---|---|---|
| `.fff` | one picture | [ExifTool](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/FLIR.pm) |
| `.seq` | a film: many complete FFF blocks one after another | same |
| `.fcf` | also a film; Thermimage searches it for frames in the same way | [Thermimage](https://github.com/gtatters/Thermimage/blob/cb244dac8fffaac50b1ba8bbbf58b7d37b5d96e1/R/frameLocates.R) |
| inside JPEG | the same block, cut into APP1 segments; there the numbers have the high byte first | [ExifTool](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/FLIR.pm) |

`.csq` is a further kind of film, which Thermimage calls the compressed video format. Each frame is an FFF block whose raw picture is packed as JPEG-LS.

## What opens it

| Program | What it does |
|---|---|
| [ExifTool](https://exiftool.org/TagNames/FLIR.html) | reads all the values and takes out the raw picture; does not calculate temperatures |
| [Thermimage](https://github.com/gtatters/Thermimage) | package for R; reads the raw picture and calculates temperatures, and splits films into frames |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [ExifTool: FLIR tags](https://exiftool.org/TagNames/FLIR.html): all the records and values that are known
- [ExifTool: `FLIR.pm`](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/FLIR.pm): the same as source, with notes on where the facts come from
- [Thermimage: `frameLocates.R`](https://github.com/gtatters/Thermimage/blob/cb244dac8fffaac50b1ba8bbbf58b7d37b5d96e1/R/frameLocates.R): how to find the frames of a film
- [FLIR i7: some analysis](http://www.nuage.ch/site/flir-i7-some-analysis/): how one owner found the raw picture in the JPEG files of his camera
- [Thermimage: `split.pl`](https://github.com/gtatters/Thermimage/blob/cb244dac8fffaac50b1ba8bbbf58b7d37b5d96e1/inst/perl/split.pl): the byte patterns at which films are cut into frames

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [FLIR FPF](../f/flir-fpf.md): FLIR's simpler format, with a temperature for each pixel

## Technical specification

From ExifTool's source. ExifTool finds the byte order with the version number at byte 20: it must be between 100 and 199. Its author has seen the low byte first in FFF files and the high byte first in JPEG files.

**Start** (64 bytes)

| Byte (hex) | Size | Meaning |
|---|---|---|
| 00 | 4 | `FFF` or `AFF` and a zero |
| 04 | 16 | what made the file, for example `CAMCTRL`; can be empty |
| 14 | 4 | version; 100 and 101 have been seen |
| 18 | 4 | where the list of records starts |
| 1C | 4 | number of entries in the list |
| 20 | 4 | next free number |
| 24 | 2 | "swap pattern"; ExifTool does not use it |
| 3C | 4 | checksum |

**List of records** (32 bytes for each)

| Byte (hex) | Size | Meaning |
|---|---|---|
| 00 | 2 | kind; 0 is an unused entry |
| 02 | 2 | second kind. For raw data: 1 high byte first, 2 low byte first, 3 PNG |
| 04 | 4 | version of the record |
| 08 | 4 | number |
| 0C | 4 | where the record starts, counted from the start of the FFF block |
| 10 | 4 | its length |
| 14, 18 | 4, 4 | number of the parent, number of the object |
| 1C | 4 | checksum |

**Kinds of record** (hex): 01 raw picture, 02 gain, 03 offset, 04 dead pixels, 05 gain and dead pixels, 06 coarse correction, 07 picture map, 0E ordinary picture, 20 camera and calibration, 21 measuring tools, 22 colour table, 23 text, 24 sound, 28 drawings, 2A picture in picture, 2B GPS, 2C MeterLink.

**Raw picture (01).** Each record tells its own byte order: its first two bytes are the number 2. Then come the width at byte 2 and the height at byte 4. The picture starts at byte 32. It is either width × height values of 16 bits, or a complete PNG file with 16 bits per pixel. In these PNG files the two bytes of a value are usually the wrong way round.

**Ordinary picture (0E).** The first two bytes are the number 3, then width and height. From byte 32: a PNG file, whose colours are Y, Cb and Cr and not red, green and blue, or a JPEG file.

**Colour table (22).** Byte 0 is the number of colours. Six single colours follow from byte 6, three bytes each: above the range, below the range, overflow, underflow and two for marked temperatures. The table itself starts at byte 70 (hex), three bytes for a colour in the order Y, Cr, Cb. The names of the table are at 30 and 50 (hex), 32 bytes each.

The camera record (20) has the numbers for the change into temperatures, for example the emissivity, the distance, and the constants that ExifTool calls Planck R1, R2, B, F and O.

**Finding the frames of a film.** Thermimage cuts a film at the start of each FFF block. It looks for `46 46 46 00` and the next letters, which are the start of the text at byte 04: `RTP` in `.csq` files, `CAM` in `.seq` files recorded with a camera at a computer, and `CAP` in the older `.fcf` files. The JPEG-LS pictures in `.csq` files start with `FF D8 FF F7`.

## Open questions and notes

- ExifTool knows two more endings for files with parts of this data: `.gan` (record 05) and `.crs` (record 06).
- Thermimage finds the frames of a film by searching for the start of the raw record: the bytes `02 00`, then the width and the height.
- No description by FLIR was found.

## Sources

- Date: no source
- [ExifTool: FLIR tags](https://exiftool.org/TagNames/FLIR.html)
- [ExifTool: `FLIR.pm`](https://github.com/exiftool/exiftool/blob/e326221318b6a720bc2009e9594a32975968f3da/lib/Image/ExifTool/FLIR.pm)
- [Thermimage: `frameLocates.R`](https://github.com/gtatters/Thermimage/blob/cb244dac8fffaac50b1ba8bbbf58b7d37b5d96e1/R/frameLocates.R)
- [FLIR i7: some analysis](http://www.nuage.ch/site/flir-i7-some-analysis/)
- [Thermimage: `split.pl`](https://github.com/gtatters/Thermimage/blob/cb244dac8fffaac50b1ba8bbbf58b7d37b5d96e1/inst/perl/split.pl)
