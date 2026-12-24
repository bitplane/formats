---
id: trs-80-color-computer-clp-max-p11
name: "TRS-80 Color Computer CLP / MAX / P11"
also_known_as: ["Max-10 clipboard"]
kinds: ["raster"]
extensions: ["clp", "max", "p41", "pix", "p11", "grf"]
mime_types: []
platforms: ["TRS-80 Color Computer"]
developers: ["Colorware"]
first_released: "<=1985"
date_basis: "sourced limit: CoCo Max is sold in a magazine of August 1985"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: ["trs80Clp", "trs80P11", "trs80Star"]
opened_by: "open tool"
status: researched
needs: ["original software"]
---

# TRS-80 Color Computer CLP / MAX / P11

Pictures for the TRS-80 Color Computer (CoCo). `.max` belongs to CoCo Max, a paint program by Colorware.

## How to recognise it

| Extension | Size in bytes | Start of the file (hex) |
|---|---|---|
| `.max`, `.pix`, `.p41`, `.grf` | 6154, 6155, 6272 or 7168 | `00 18`, then `0E 00` at 3 |
| `.p11` | 3083 or 3243 | `00 0C`, then `0E 00` at 3 |
| `.clp` | 306 | `00 00 00 03 01 5E` |

From RECOIL.

## Versions and variants

| Extension | Picture |
|---|---|
| `.max`, `.pix`, `.p41`, `.grf` | 256x192 in black and white |
| `.p11` | 128x96 in four colours |
| `.clp` | clip art, 40x56 in black and white |

`.clp` files are the clipboard of Max-10, a word processor by Dave Stampe. The clip art of 40x56 pixels is only one case of them: they can hold text, rulers and pictures of any size.

## What opens it

| Program | What it does |
|---|---|
| RECOIL | reads all of these; no writing |
| wuimg | reads `.clp`, and has an entry for `.max` |
| [coco-tools](https://github.com/jamieleecho/coco-tools/blob/19a7c0c5144fa7abcbad5597e19a7f2ad5572e8b/coco/maxtoppm.py) `maxtoppm` | converts `.max` to PPM, in black and white or with the false colours of a television; some later commits in its repository are marked as written with an AI assistant |
| [CoCo Image Viewer](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/README.md) | shows `.max` and the pictures in `.clp` files; part of its code was written with an AI assistant |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [CoCo Max manual](https://colorcomputerarchive.com/repo/Documents/Manuals/Applications/CoCo%20Max%20%28Colorware%29.pdf), a scan
- [Structure of a CLP file](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/CLP%20File.txt), taken from the Max-10 Technical Reference Guide by Dave Stampe, 1988
- [CoCo picture formats](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/COCO-PICS-FORMATS.md), with a hex dump of a clip art file
- [Color Computer 1/2/3 Hardware Programming](https://www.lomont.org/software/misc/coco/Lomont_CoCoHardware.pdf), Chris Lomont: the screen modes that these files copy, not the files

## Samples

- [dexvert samples: trs80Clp](https://sembiance.com/fileFormatSamples/image/trs80Clp/)
- [dexvert samples: trs80P11](https://sembiance.com/fileFormatSamples/image/trs80P11/)
- [dexvert samples: trs80Star](https://sembiance.com/fileFormatSamples/image/trs80Star/)

## Original software

Max-10 is advertised in [The Rainbow of August 1988](https://archive.org/stream/rainbowmagazine-1988-08/The_Rainbow_Magazine_08_1988_djvu.txt).

## Related formats

None known.

## Technical specification

The first five bytes are a zero, the number of bytes of pixels (high byte first), and `0E 00`. The pixels follow without packing, one bit each, or two bits each in `.p11` files. In `.clp` files the header has 25 bytes and the last byte is `64`. From [RECOIL's `recoil.fu`, line 5410](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5410).

**CLP in full**, from the Max-10 guide and the notes of the CoCo Image Viewer. Numbers have the high byte first. The header has 11 bytes: two flags for word boundaries (1 byte each), the number of paragraphs (2), the memory needed (2), a flag for a single string (1), the size of the first paragraph (2) and of the last string (2). The guide gives the first two flags as 2 bytes each, but the hex dump and the clip art files that RECOIL knows have 1 byte each.

Then come paragraphs, each with a tag byte: 0 text, 1 picture, 2 page break, 32 string, 100 end, 255 ruler. After the tag, a picture has its size (2), left position (2), height and width on the page (2 each), height and width of the bit picture (2 each) and the bytes in a line (1). The bits follow, the leftmost pixel in the highest bit; 0 is white and 1 is black. Each line has at least 8 empty pixels at its end. The largest picture has 7,660 bytes.

## Open questions and notes

- coco-tools works out the number of rows from the length in the header, so it also takes pictures that aren't 192 rows high.

## Sources

- Date: <https://archive.org/stream/rainbowmagazine-1985-08/The_Rainbow_Magazine_08_1985_djvu.txt>
- [recoil: `recoil.fu` line 5410](https://github.com/pfusik/recoil/blob/c2c8f671f227c7798a74bb0052262e66ed903f76/recoil.fu#L5410)
- [wuimg: `src/auto.c` line 719](https://codeberg.org/kaleido/wuimg/src/commit/aec302b3643344f4642f998a530eca14f59bec83/src/auto.c#L719)
- [Structure of a CLP file](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/CLP%20File.txt)
- [CoCo picture formats](https://github.com/jamieleecho/coco-image-viewer/blob/e1e15399921f4b5d4a0f47c288878ecc94c211fe/documentation/COCO-PICS-FORMATS.md)
- [CoCo Max manual](https://colorcomputerarchive.com/repo/Documents/Manuals/Applications/CoCo%20Max%20%28Colorware%29.pdf)
- [Color Computer 1/2/3 Hardware Programming](https://www.lomont.org/software/misc/coco/Lomont_CoCoHardware.pdf)
