---
id: nib-coco-3-picture
name: "NIB picture (Color Computer 3)"
also_known_as: ["Nibble"]
kinds: []
extensions: [".nib"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: []
first_released: "unknown"
date_basis: "no source"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "samples", "original software", "developer"]
---

# NIB picture (Color Computer 3)

Pictures of 640x200 pixels in four colours for the Color Computer 3, packed in two steps and stored as a machine language file that a small loader unpacks.

## How to recognise it

Extension `.nib`. The file starts like any machine language file of Disk Basic: a zero byte, the length and the load address. In the one example described this address is hex 2000. NIB is also the extension of disk images of the Apple II, which are not related.

## Versions and variants

None recorded.

## What opens it

| Program | What it does |
|---|---|
| [CoCo Image Viewer](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/nib_format.py) | shows and converts to PNG; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [NIB format](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/NIB-FORMAT.md), notes of the CoCo Image Viewer, with a hex dump of one file
- [nib_format.py](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/nib_format.py), the converter

## Samples

None recorded yet.

## Original software

A Basic program loads the picture with a machine language program called `NIBLOADR.BIN`. The notes name "Wolf" as the author and the README names "Steve", so the author is not known.

## Related formats

None known.

## Technical specification

From the notes and the source of the CoCo Image Viewer, which are by the same author. No independent reader was found. Numbers of two bytes have the high byte first.

**File.** One block: a zero byte, the length (2), the load address (2) and the data. Five bytes that begin with 255 end the file. The addresses inside the data are for a computer where the data begins at hex 4000. So an address minus hex 4000 plus 5 gives the place in the file.

**Data.** The first two bytes point to a header of 34 bytes at the end of the data. After them come the packed bytes, then the first bit map, then the header:

| Offset | Size | Meaning |
|---|---|---|
| 0 | 2 | the two data bytes that belong at the start of the data, where the pointer is |
| 2 | 16 | palette |
| 18 | 1 | border colour |
| 19 | 1 | not 0: lines are stored as differences |
| 20 | 1 | not used |
| 21 | 2 | address of the second bit map in the result of the first step |
| 23 | 2 | size of the second bit map plus hex 1000 |
| 25 | 2 | end address of the result of the first step |
| 27 | 2 | address of the first bit map |
| 29 | 2 | size of the first bit map plus hex 1000 |
| 31 | 3 | not used |

**First step.** Each bit of the first bit map, high bit first, stands for one byte of the result: 1 takes the next packed byte, 0 repeats the last one.

**Second step.** The result of the first step is a row of half bytes, high half first, followed by the second bit map. Each bit of the second bit map stands for half a byte of the screen, high half first: 1 takes the next half byte, 0 repeats the last one. The result is 32,768 bytes, of which 32,000 are the picture.

**Differences.** If the flag is set, each byte from the second line on is combined by exclusive or with the finished byte 160 places before it.

A line has 160 bytes with four pixels each, the leftmost in the highest bits. The loader replaces the first four colours of the palette: 1, 32, 38, 60 for an RGB monitor and 10, 8, 38, 55 for a composite one.

## Open questions and notes

None recorded yet.

## Sources

- Date: no source
- [NIB format](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/NIB-FORMAT.md)
- [nib_format.py](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/coco_image_formats/nib_format.py)
