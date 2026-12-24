---
id: rascan-digitised-picture
name: "Rascan digitised picture"
also_known_as: ["Digiscan IMG", "Rascan HR"]
kinds: []
extensions: [".img", ".hr0", ".hr1", ".hr2", ".hr3"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: []
first_released: "<=1990"
date_basis: "sourced limit: the Rascan digitizer is reviewed in The Rainbow, December 1990"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["samples", "developer"]
---

# Rascan digitised picture

Pictures from the Rascan video digitizer for the Color Computer 3. The digitizer plugs into the joystick ports. There are packed `.img` files with up to 4096 colours, and plain screen pictures split into four files.

## How to recognise it

- `.img`: no signature. The second byte is a number from 0 to 4, the 16 bytes after it are colours, and the file ends with two zero bytes.
- `.hr0`, `.hr1`, `.hr2`, `.hr3`: four machine language files of Disk Basic with the same name, each with about 8,000 bytes of data. Each starts with a zero byte.

## Versions and variants

| Mode of an `.img` file | Picture | Packed parts |
|---|---|---|
| 0 | 640x200, 4 greys | 1 |
| 1 | 320x200, 16 colours | 1 |
| 2 | 640x200, 16 greys, meant for mixing by dither | 1 |
| 3 | 320x200, 4096 colours ("FlikPic") | 3: red, green, blue |
| 4 | 320x200, for red and cyan glasses | 2: red, cyan |

## What opens it

| Program | What it does |
|---|---|
| [CoCo Image Viewer](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/img_format.py) | shows and converts both kinds to PNG; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [RASCAN / Digiscan](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/RASCAN-IMG.md), notes of the CoCo Image Viewer
- [img_format.py](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/img_format.py) and [hr_format.py](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/hr_format.py), the converters
- [Review of Rascan 2.4](https://archive.org/stream/rainbowmagazine-1990-12/The_Rainbow_Magazine_12_1990_djvu.txt) in The Rainbow, December 1990

## Samples

None recorded yet.

## Original software

Rascan was developed in Australia and sold by Supersoft, says the review. The black-and-white files could be loaded into Max-10, CoCo Max III and Color Max 3.

## Related formats

- [CoCo Max III picture](../c/cocomax-3-picture.md) and [Color Max 3 picture (MGE)](../c/color-max-3-mge.md)

## Technical specification

From the notes and the source of the CoCo Image Viewer, which are by the same author. No independent reader was found.

**IMG.** One byte without a known meaning, the mode, 16 bytes of palette, then the packed parts.

A part is a row of blocks that take turns: plain, repeated, plain and so on. A plain block is a count and that many bytes. A repeated block is a count and one byte to repeat. A count of 0 is an empty block and only changes the turn. Two zero counts one after the other end the part.

Lines run from top to bottom. In mode 0 a byte holds four pixels, the leftmost in the highest bits. In all other modes it holds two, the left one in the high half. In mode 0 the value 0 is white and 3 is black, and the palette in the file is to be ignored. Modes 1 and 2 use the palette. It has two bits for each colour in a byte: bits 5, 4 and 3 are the high bits of red, green and blue, bits 2, 1 and 0 the low bits. In modes 3 and 4 the values are intensities from 0, the brightest, to 15, the darkest.

**HR.** Each file is a row of records. A record that begins with 0 has a length (2 bytes, high byte first), a load address (2) and data. A record of five bytes that begins with 255 ends the file. The data of the four files together are 32,000 bytes: a picture like mode 0, without packing.

## Open questions and notes

None recorded yet.

## Sources

- [RASCAN / Digiscan](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/RASCAN-IMG.md)
- [img_format.py](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/img_format.py)
- [hr_format.py](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/hr_format.py)
- [Review of Rascan 2.4](https://archive.org/stream/rainbowmagazine-1990-12/The_Rainbow_Magazine_12_1990_djvu.txt)
