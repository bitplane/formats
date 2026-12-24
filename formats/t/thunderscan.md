---
id: thunderscan
name: "ThunderScan"
also_known_as: ["SCAN file"]
kinds: ["raster image", "fax or scanned page"]
extensions: []
mime_types: []
platforms: ["Classic Mac OS"]
developers: ["Thunderware"]
first_released: "1984"
date_basis: "sourced: Andy Hertzfeld's account, folklore.org"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "second reader", "mime type"]
---

# ThunderScan

Scans from ThunderScan, a scanner head that replaced the ribbon of Apple's ImageWriter printer and read the page line by line. The files hold black and white or 32 greys.

## How to recognise it

Mac file type and creator are both `SCAN`. There is no signature in the file. The first two bytes are zero, the word at offset 26 is 50, and a table of greys starts at offset 256 with `00 00 00 03 03 03 06 06 06`.

## Versions and variants

Files have 1 or 5 bits per pixel. Files with 5 bits also hold a black and white copy of the picture.

## What opens it

| Program | What it does |
|---|---|
| [ThunderScanConverter](https://github.com/amyworrall/ThunderScanConverter/blob/dc5a59cfc0dffba2d268ddee7c3084ac40c5caf1/README.md) (Swift, macOS) | writes PNG; made in 2026 |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [SCAN_FORMAT.md](https://github.com/amyworrall/ThunderScanConverter/blob/dc5a59cfc0dffba2d268ddee7c3084ac40c5caf1/SCAN_FORMAT.md): description by Amy Worrall, worked out from files and from the published source of Photoshop 1.0, which could read them
- [main.swift](https://github.com/amyworrall/ThunderScanConverter/blob/dc5a59cfc0dffba2d268ddee7c3084ac40c5caf1/Sources/main.swift): the reader of the same project

## Samples

None recorded yet.

## Original software

ThunderScan for the Macintosh, by Andy Hertzfeld, Tom Petrie and Victor Bull. It was sold with the scanner from December 1984.

## Related formats

- [TIFF](../t/tiff.md) has a packing with the number 32809 that is also called ThunderScan. It is a different thing.

## Technical specification

Numbers are big-endian. The header has 512 bytes:

| Offset | Size | What it is |
|---|---|---|
| 0 | 2 | 0 |
| 2 | 4 | top and left edge, both 0 |
| 6 | 2 | height |
| 8 | 2 | width |
| 10 | 2 | bits per pixel, 1 or 5 |
| 12 | 2 | dots per inch |
| 14 | 2 | 0 |
| 16 | 4 | size of the black and white copy |
| 20 | 4 | where the black and white copy starts |
| 24 | 2 | 0 |
| 26 | 2 | 50, meaning not known |
| 28 | 226 | zeros |
| 254 | 2 | `FF FF` |
| 256 | 256 | 85 greys for the screen as red, green, blue (0, 3, 6 ... 252), then `FF`. Not needed for reading |

The picture starts at offset 512, top row first.

**1 bit.** Rows are filled up to 16 bits. The highest bit is the left pixel, and 1 is black.

**5 bits.** Each row has two parts. First come the upper four bits of all pixels, two pixels per byte with the left one in the high half. Then come the lowest bits of all pixels, eight per byte with the left one in the highest bit. Both parts end on a full byte. The grey is 0 for white and 31 for black.

The black and white copy is stored like a 1-bit picture. Its number of rows is its size divided by the length of a row, and can differ from the height in the header.

In grey pictures of more than 200 dots per inch the pixels are therefore not square: the height to show is (height x 200 + 199) / resolution, without the fraction.

## Open questions and notes

- The layout comes from one project only.

## Sources

- Date: [Thunderscan](https://www.folklore.org/Thunderscan.html), folklore.org
- [SCAN_FORMAT.md](https://github.com/amyworrall/ThunderScanConverter/blob/dc5a59cfc0dffba2d268ddee7c3084ac40c5caf1/SCAN_FORMAT.md)
- [main.swift](https://github.com/amyworrall/ThunderScanConverter/blob/dc5a59cfc0dffba2d268ddee7c3084ac40c5caf1/Sources/main.swift)
