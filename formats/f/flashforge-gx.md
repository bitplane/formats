---
id: flashforge-gx
name: "FlashForge print file (GX)"
also_known_as: ["xgcode"]
kinds: ["document, catalogue or container", "raster"]
extensions: ["gx"]
mime_types: []
platforms: []
developers: ["FlashForge"]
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
needs: ["samples", "original software"]
---

# FlashForge print file (GX)

A print job for 3D printers by FlashForge: ordinary G-code with a small header and a picture for the screen of the printer.

## How to recognise it

The file begins with `xgcode 1.0`, a line feed and five zero bytes.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| rust-xgcode | library that reads and writes the files |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Brian Kienzle: Converting G-code to the FlashForge .gx format](https://bkienzle.com/posts/converting-flashforge-file-format/)
- [rust-xgcode: the source](https://github.com/maugier/rust-xgcode/blob/210a8d02ddd6828aed8d9eaa5bfafd05a89500ff/src/lib.rs)

## Samples

None recorded yet.

## Original software

The files come from FlashPrint, the program of the maker of the printers.

## Related formats

None known.

## Technical specification

Numbers are little-endian.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 16 | `xgcode 1.0`, a line feed, five zero bytes |
| 16 | 4 | where the picture begins, 58 |
| 20 | 4 | where the G-code begins |
| 24 | 4 | the same number again |
| 28 | 4 | time for the print in seconds |
| 32 | 4 | plastic used by the right nozzle, in millimetres |
| 36 | 4 | plastic used by the left nozzle, in millimetres |
| 40 | 2 | kind of use of the two nozzles |
| 42 | 2 | height of a layer in thousandths of a millimetre |
| 44 | 2 | not known; 100 in one sample |
| 46 | 2 | number of outer walls |
| 48 | 2 | speed in millimetres per second |
| 50 | 2 | temperature of the bed in °C |
| 52 | 2 | temperature of the right nozzle in °C |
| 54 | 2 | temperature of the left nozzle in °C |
| 56 | 2 | not known; the bytes 01 FF in one sample |

The picture is a [BMP](../b/bmp.md) file of 80 × 60 pixels with 24 bits each, 14,454 bytes long. The G-code follows as text and runs to the end of the file.

## Open questions and notes

None recorded yet.

## Sources

- [Brian Kienzle: Converting G-code to the FlashForge .gx format](https://bkienzle.com/posts/converting-flashforge-file-format/)
- [rust-xgcode: the source](https://github.com/maugier/rust-xgcode/blob/210a8d02ddd6828aed8d9eaa5bfafd05a89500ff/src/lib.rs)
