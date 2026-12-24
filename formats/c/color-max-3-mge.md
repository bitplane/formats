---
id: color-max-3-mge
name: "Color Max 3 picture (MGE)"
also_known_as: ["MGE", "ColorMax 3"]
kinds: []
extensions: [".mge"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: ["Greg Miller", "Erik Gavriluk"]
first_released: "<=1987"
date_basis: "sourced limit: Color Max 3 is advertised with the MGE format in The Rainbow, August 1987"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples"]
---

# Color Max 3 picture (MGE)

Pictures of 320x200 pixels in 16 colours for the Color Computer 3, from the paint program Color Max 3. Other programs used the format to exchange pictures.

## How to recognise it

Extension `.mge`. There is no signature. The first byte is 0, the next 16 are colours from 0 to 63.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/mgetoppm.py) | converts to PPM, and has a second program that shows the picture, with source |
| [CoCo Image Viewer](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/mge_format.py) | shows and converts to PNG; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Displaying Picture Files, part 1](https://archive.org/stream/rainbowmagazine-1990-10/The_Rainbow_Magazine_10_1990_djvu.txt) by Tim Kientzle in The Rainbow, October 1990: the header; [part 2](https://archive.org/stream/rainbowmagazine-1990-11/The_Rainbow_Magazine_11_1990_djvu.txt), November 1990, the packing
- [mgetoppm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/mgetoppm.py) by Mathieu Bouchard and Jamie Cho, a converter
- [mge_viewer2.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/mge_viewer2.py) by R. Allen Murphey, a separate viewer in the same package
- [CoCo picture formats](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/COCO-PICS-FORMATS.md), notes of the CoCo Image Viewer, partly written with an AI assistant

## Samples

None recorded yet.

## Original software

Color Max 3 by Greg Miller and Erik Gavriluk, sold by Computize in [an advertisement of August 1987](https://archive.org/stream/rainbowmagazine-1987-08/The_Rainbow_Magazine_08_1987_djvu.txt). A second package held converters to MGE from CoCo Max, Graphicom and plain 6K pictures. The word processor [Max-10](https://archive.org/stream/rainbowmagazine-1988-08/The_Rainbow_Magazine_08_1988_djvu.txt) could import MGE.

## Related formats

- [CoCo Max III picture](../c/cocomax-3-picture.md), the format of the rival program CoCo Max III

## Technical specification

From the two programs in coco-tools and the articles in The Rainbow, which agree. All numbers are single bytes.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | resolution, 0 for 320x200 in 16 colours; no other value is known |
| 1 | 16 | palette |
| 17 | 1 | 0: the palette is for an RGB monitor; else for a composite monitor |
| 18 | 1 | 0: packed; else plain. The Rainbow gives 255 for plain |
| 19 | 30 | title, ends with a zero byte |
| 49 | 1 | delay of the colour cycle, 0 is fastest |
| 50 | 1 | first colour of the cycle in the high half, last colour in the low half |
| 51 | | pixels |

The CoCo Image Viewer counts the two cycle bytes as part of a title of 32 bytes. The pixels start at the same place.

A palette byte for an RGB monitor has two bits for each colour. Bits 5, 4 and 3 are the high bits of red, green and blue, and bits 2, 1 and 0 the low bits. The colour numbers of a composite monitor mean other colours. Each of the three programs has its own table for them, and the tables differ.

A line has 160 bytes with two pixels each, the left one in the high half. Lines run from top to bottom. A plain picture has 32,000 bytes. A packed picture is a row of pairs: a count, then the byte to repeat. A count of 0 ends the picture. Runs may go on over the end of a line.

## Open questions and notes

Bouchard's converter calls the flag at offset 18 "packed", but reads plain bytes when it is set. The other two programs name it the other way round, and all three do the same.

## Sources

- [Displaying Picture Files, part 1](https://archive.org/stream/rainbowmagazine-1990-10/The_Rainbow_Magazine_10_1990_djvu.txt)
- [part 2](https://archive.org/stream/rainbowmagazine-1990-11/The_Rainbow_Magazine_11_1990_djvu.txt)
- [mgetoppm.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/mgetoppm.py)
- [mge_viewer2.py](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/mge_viewer2.py)
- [CoCo picture formats](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/COCO-PICS-FORMATS.md)
