---
id: virtual-ti-skin
name: "Virtual TI skin"
also_known_as: ["VTi skin"]
kinds: ["raster"]
extensions: ["skn"]
mime_types: []
platforms: ["Windows"]
developers: ["Rusty Wagner"]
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
needs: ["date", "samples"]
---

# Virtual TI skin

The look of Virtual TI, a program for Windows that copies the pocket calculators of Texas Instruments. The file holds a JPEG photograph of the calculator and tells where the screen and the 80 keys are.

## How to recognise it

The file starts with the eight characters `VTIv2.1 ` or `VTIv2.5 `, a space at the end.

## Versions and variants

- 2.1 has only a name in front of the calculator number.
- 2.5 also has the name of the author, so everything behind it lies 64 bytes further.
- TiEmu later made its own form with the same extension, see [TiEmu skin](../t/tiemu-skin.md).

## What opens it

| Program | What it does |
|---|---|
| [Virtual TI](https://github.com/kenjinote/Virtual-TI/blob/9d6dcb2a0a38b7d35b6d799614e4c7e45279f87f/rom.cpp) | shows its skins; the source has been published |
| [TiEmu](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/tiemu/trunk/src/gui/calc/skinops.c) | reads both versions, only for the TI-89, TI-92 and TI-92 Plus |
| SkinEdit, part of the [TiEmu sources](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/skinedit/trunk/src/vti_export.c) | writes both versions |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- TiEmu, [description of the skin format of Virtual TI](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/tiemu/trunk/docs/VTi_skin_format.txt), by Romain Liévin

## Samples

None recorded yet.

## Original software

- [Virtual TI 2.5 beta 4](https://archive.org/details/vti25b4_zip) (1999) at the Internet Archive. It was not opened for this page.

## Related formats

- [TiEmu skin](../t/tiemu-skin.md)

## Technical specification

All numbers have four bytes, low byte first. Places in the file by version:

| 2.1 | 2.5 | Size | Meaning |
|---|---|---|---|
| 0 | 0 | 8 | `VTIv2.1 ` or `VTIv2.5 ` |
| 8 | 8 | 64 | name of the skin; no zero has to end it |
| – | 72 | 64 | author |
| 72 | 136 | 4 | calculator |
| 76 | 140 | 4 | kind of screen colours |
| 80 | 144 | 4 | colour of the light screen |
| 84 | 148 | 4 | colour of the dark dots |
| 88 | 152 | 16 | rectangle of the screen: left, top, right, bottom |
| 104 | 168 | 1280 | 80 rectangles for the keys, in the same order of sides |
| 1384 | 1448 | to the end | the picture, a JPEG file |

- The calculator is the number in its name: 73, 82, 83, 85, 86, 89, 92. The TI-83 Plus has 84 and the TI-92 Plus has 94.
- Kind of screen colours: 0 low contrast, 1 high contrast, 2 the two colours given in the file.
- In a colour the lowest byte is red, then come green and blue. The highest byte is not used.
- Which key belongs to which of the 80 places is listed in the description.
- All rectangles are pixels in the picture. For its small view the program halves the picture and the places.

## Open questions and notes

- The description gives each place in decimal and in hexadecimal. For version 2.5 some hexadecimal ones (white and black) don't fit the others. The table above follows the decimal ones, which agree with the two programs.
- The emulator TilEm is said to read these skins as well. Its source was not opened for this page.

## Sources

- Date: no source
- [TiEmu, VTi_skin_format.txt](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/tiemu/trunk/docs/VTi_skin_format.txt)
- [TiEmu, skinops.c](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/tiemu/trunk/src/gui/calc/skinops.c)
- [SkinEdit, vti_export.c](https://github.com/debrouxl/tiemu/blob/2b8df9280d2054e11ffcf7e57a73899b3ce7a7e5/skinedit/trunk/src/vti_export.c)
- [Virtual TI, rom.cpp](https://github.com/kenjinote/Virtual-TI/blob/9d6dcb2a0a38b7d35b6d799614e4c7e45279f87f/rom.cpp)
