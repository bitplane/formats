---
id: garmin-quickdraw-contours
name: "Garmin Quickdraw Contours"
also_known_as: []
kinds: ["scientific or geospatial"]
extensions: ["qdc"]
mime_types: []
platforms: []
developers: ["Garmin"]
first_released: "<=2022"
date_basis: "the converter that reads it is from 2022"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "second reader", "platform"]
---

# Garmin Quickdraw Contours

Map of water depths, recorded by a Garmin fish finder with the function Quickdraw Contours. Each file is one square of the map. It holds the depths in several sizes, from fine to coarse, as grids and not as drawn lines.

## How to recognise it

The eight bytes `GARMNQDC` at the start. The size is one of the four given below.

## Versions and variants

The files differ in which of the six layers they hold. The size tells which:

| Size in bytes | Layers |
|---|---|
| 372736 | 0 to 5 |
| 352256 | 0 to 3 |
| 110592 | 1 to 5 |
| 90112 | 1 to 3 |

Files with the ending `.qcc` hold the same maps in another form. Garmin's app ActiveCaptain turns them into `.qdc` files. Their layout is not known.

## What opens it

| Program | What it does |
|---|---|
| [QDC Converter](https://github.com/interlark/qdc-converter) | converts a folder of files to a CSV table or an ESRI ASCII grid |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [cli.py](https://github.com/interlark/qdc-converter/blob/97c31d8528fa354714dfaf5da8046b2007b0ab0d/qdc_converter/cli.py), QDC Converter's reader, in Python.
- [README](https://github.com/interlark/qdc-converter/blob/97c31d8528fa354714dfaf5da8046b2007b0ab0d/README.en.md) of the converter, with the meaning of the layers.

## Samples

- [Test files](https://github.com/interlark/qdc-converter/tree/97c31d8528fa354714dfaf5da8046b2007b0ab0d/tests/data/main/qdc_contours) of QDC Converter.

## Original software

Garmin fish finders with Quickdraw Contours.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

| Offset | Size | |
|---|---|---|
| 0 | 8 | `GARMNQDC` |
| 160 | 2 | number of the tile from south to north, signed |
| 164 | 2 | number of the tile from west to east, signed |
| 4096 | | the layers, one after the other |

The rest of the first 4096 bytes is not explained.

A tile is 90 / 2^14 degrees wide and high, in WGS 84. The number times this width gives the latitude of the south edge or the longitude of the west edge.

### Layers

| Layer | Cells | Cell in degrees | Offset if layer 0 is there |
|---|---|---|---|
| 0 | 256 x 256 | 90 / 2^22 | 4096 |
| 1 | 128 x 128 | 90 / 2^21 | 266240 |
| 2 | 64 x 64 | 90 / 2^20 | 331776 |
| 3 | 32 x 32 | 90 / 2^19 | 348160 |
| 4 | 64 x 64 | 90 / 2^18 | 352256 |
| 5 | 32 x 32 | 90 / 2^17 | 368640 |

Without layer 0 every offset is smaller by 262144, so layer 1 stands at 4096.

The converter calls layer 0 the raw data of the user and recommends layer 1.

Layers 0 to 3 cover the tile. Layers 4 and 5 are four tiles wide and high; the converter puts their south-west corner on that of the tile.

### Cells

A cell has four bytes: the depth in centimetres, signed, 2 bytes; then a code for how good the value is, 2 bytes. A code of 0 means no depth.

The cells lie in blocks of 32 x 32. The blocks go from west to east and then from south to north. In a block the cells go the same way, so the first cell is the south-west corner.

The converter can show the code as a number: its highest four bits times 10, plus the rest divided by 256. What it stands for is not explained.

## Open questions and notes

- The layout rests on this one converter. No description by Garmin was found
- The signature comes from the program TrID. The converter does not check it, it goes by the size

## Sources

- [cli.py](https://github.com/interlark/qdc-converter/blob/97c31d8528fa354714dfaf5da8046b2007b0ab0d/qdc_converter/cli.py)
- [README](https://github.com/interlark/qdc-converter/blob/97c31d8528fa354714dfaf5da8046b2007b0ab0d/README.en.md)
