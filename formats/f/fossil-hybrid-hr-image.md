---
id: fossil-hybrid-hr-image
name: "Fossil Hybrid HR watch picture"
also_known_as: ["Fossil HR RLE image", "Fossil HR raw background"]
kinds: ["raster image", "icon or cursor"]
extensions: ["rle", "raw"]
mime_types: []
platforms: ["smartwatch"]
developers: ["Fossil"]
first_released: "2019"
date_basis: "sourced: the watch, see Sources"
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

# Fossil Hybrid HR watch picture

Pictures for the Fossil Hybrid HR, a watch with real hands over a round black and white display that keeps its picture without power. Icons and small pictures are packed, and can have see-through parts. Backgrounds are plain and fill the display.

## How to recognise it

There is no signature. A packed picture starts with its width and height, one byte each, and ends with `FF FF`. A background of 240 × 240 pixels has 14,400 bytes.

## Versions and variants

- **Packed (`.rle`)**: icons and other small pictures.
- **Plain (`raw`)**: backgrounds.

## What opens it

| Program | What it does |
|---|---|
| [Fossil-HR-SDK](https://github.com/dakhnod/Fossil-HR-SDK) | `image_uncompress.py` turns both kinds into PNG, `image_compress.py` makes them; free, needs Python |
| [Gadgetbridge](https://github.com/Freeyourgadget/Gadgetbridge) | Android program for the watch; reads and writes both kinds; free |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [image_uncompress.py](https://github.com/dakhnod/Fossil-HR-SDK/blob/21925d962d740b25b76ce85c6fd3caddd4e3dd4c/tools/image_uncompress.py) and [image_compress.py](https://github.com/dakhnod/Fossil-HR-SDK/blob/21925d962d740b25b76ce85c6fd3caddd4e3dd4c/tools/image_compress.py) of the Fossil-HR-SDK
- [pack.py](https://github.com/dakhnod/Fossil-HR-SDK/blob/21925d962d740b25b76ce85c6fd3caddd4e3dd4c/tools/pack.py) of the same project, which builds app files
- [FossilFileReader.java](https://github.com/Freeyourgadget/Gadgetbridge/blob/a0948ee1cbc2a870f91d313f8e37df5f524465f7/app/src/main/java/nodomain/freeyourgadget/gadgetbridge/devices/qhybrid/FossilFileReader.java) of Gadgetbridge, which reads app files
- [ImageConverter.java](https://github.com/Freeyourgadget/Gadgetbridge/blob/a0948ee1cbc2a870f91d313f8e37df5f524465f7/app/src/main/java/nodomain/freeyourgadget/gadgetbridge/service/devices/qhybrid/requests/fossil_hr/image/ImageConverter.java) and [RLEEncoder.java](https://github.com/Freeyourgadget/Gadgetbridge/blob/a0948ee1cbc2a870f91d313f8e37df5f524465f7/app/src/main/java/nodomain/freeyourgadget/gadgetbridge/service/devices/qhybrid/encoder/RLEEncoder.java) of Gadgetbridge

## Samples

None recorded yet.

## Original software

None recorded yet.

## Related formats

- [Pebble Draw Command](../p/pebble-draw-command.md) and [Amazfit Bip resource file](../a/amazfit-bip-resource.md), pictures of other watches

## Technical specification

### Pixels

There are four greys: 0 is black, 1 and 2 are dark and light grey, 3 is white.

### Packed picture

| Offset | Size | Meaning |
|---|---|---|
| 0 | 1 | width |
| 1 | 1 | height |
| 2 | | pairs of a count (1 to 255) and a pixel |
| end | 2 | `FF FF` |

The count says how many times the pixel is repeated. The pixels run from left to right and from the top row down. A run may go on into the next row. In the pixel byte:

| Bits | Meaning |
|---|---|
| 0–1 | grey |
| 2–3 | transparency: 0 is solid, 3 is invisible |

### Plain picture

There is no header, so the size has to be known. Each byte has four pixels, and the first one is in the highest two bits. The picture is stored backwards: the first pixel in the file is the one at the bottom right, and the last one is at the top left. There is no transparency.

### Pictures inside an app file

Programs and faces for the watch come as one file, which Gadgetbridge calls a "wapp file". Backgrounds and previews are in it under names such as `background.raw` and `!preview.rle`. All numbers are low byte first.

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | `FE 15` |
| 2 | 2 | `03 00`, version of the file |
| 4 | 4 | 0 |
| 8 | 4 | size of the contents |
| 12 | | contents |
| end | 4 | check sum of the contents, CRC-32C |

The contents start with a version of four bytes, two 0 numbers and seven positions, 4 bytes each: program code, pictures, layouts, display names, display names again, settings, end. The positions count from the start of the file. After nine more 0 numbers the files follow at position 88. Each has the length of its name (1 byte, counting the 0 after it), the name, a 0, its size (2 bytes) and its data. Layouts, display names and settings are text and end with a 0, which counts in the size.

## Open questions and notes

- Gadgetbridge has one place that writes the height before the width. Its own reader and the SDK take the width first. For square icons it makes no difference.
- In notifications Gadgetbridge sends the pairs of a packed picture without the size in front and the `FF FF` behind.

## Sources

- Date: [Engadget, 6 November 2019](https://www.engadget.com/2019-11-06-fossil-hybrid-hr.html)
- [image_uncompress.py](https://github.com/dakhnod/Fossil-HR-SDK/blob/21925d962d740b25b76ce85c6fd3caddd4e3dd4c/tools/image_uncompress.py)
- [image_compress.py](https://github.com/dakhnod/Fossil-HR-SDK/blob/21925d962d740b25b76ce85c6fd3caddd4e3dd4c/tools/image_compress.py)
- [pack.py](https://github.com/dakhnod/Fossil-HR-SDK/blob/21925d962d740b25b76ce85c6fd3caddd4e3dd4c/tools/pack.py)
- [FossilFileReader.java](https://github.com/Freeyourgadget/Gadgetbridge/blob/a0948ee1cbc2a870f91d313f8e37df5f524465f7/app/src/main/java/nodomain/freeyourgadget/gadgetbridge/devices/qhybrid/FossilFileReader.java)
- [ImageConverter.java](https://github.com/Freeyourgadget/Gadgetbridge/blob/a0948ee1cbc2a870f91d313f8e37df5f524465f7/app/src/main/java/nodomain/freeyourgadget/gadgetbridge/service/devices/qhybrid/requests/fossil_hr/image/ImageConverter.java)
- [RLEEncoder.java](https://github.com/Freeyourgadget/Gadgetbridge/blob/a0948ee1cbc2a870f91d313f8e37df5f524465f7/app/src/main/java/nodomain/freeyourgadget/gadgetbridge/service/devices/qhybrid/encoder/RLEEncoder.java)
