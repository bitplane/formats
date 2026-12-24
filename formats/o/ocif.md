---
id: ocif
name: "OpenComputers Image Format (OCIF)"
also_known_as: ["OCIF"]
kinds: ["raster image"]
extensions: ["pic"]
mime_types: []
platforms: ["Minecraft with the OpenComputers mod"]
developers: ["Igor Timofeev"]
first_released: "<=2018"
date_basis: "the oldest version of the library that was found was published in May 2018"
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

# OpenComputers Image Format (OCIF)

OCIF is the picture format of MineOS, an operating system for the computers that the OpenComputers mod adds to the game Minecraft. The pictures are made of text characters: each cell has a character, a text colour, a background colour and a transparency.

## How to recognise it

The file starts with the four letters `OCIF`. The next byte is the encoding method, a number from 5 to 8. MineOS gives the files the ending `.pic`, which many other formats use too.

## Versions and variants

| Method | Difference |
|---|---|
| 5 | cells one after another, sizes up to 65535 |
| 6 | cells grouped by content, sizes up to 255; the usual choice of the MineOS library |
| 7 | as 6, but every count is stored less 1 |
| 8 | as 7, and width, height and places are also stored less 1, so sizes go up to 256; added to MineOS in September 2021 |

No reader for the methods 1 to 4 was found.

## What opens it

| Program | What it does |
|---|---|
| [OCIFEdit](https://github.com/Smok1e/OCIFEdit) | Windows viewer and editor, reads the methods 6, 7 and 8 and writes 8 |
| [OCIFImageConverter](https://github.com/IgorTimofeev/OCIFImageConverter) | Java program by the maker of the format, turns ordinary pictures into OCIF |
| [ocif-js](https://github.com/dnrovs/ocif-js) | Node.js library, reads and writes 5 to 8 and exports PNG; its own description says that it was written with AI |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Image.lua](https://github.com/IgorTimofeev/MineOS/blob/f47c7fcf29e65f0ac27363dde3f79dae7c24395b/Libraries/Image.lua) in MineOS, the maker's reader and writer for 5 to 8
- [Color.lua](https://github.com/IgorTimofeev/MineOS/blob/f47c7fcf29e65f0ac27363dde3f79dae7c24395b/Libraries/Color.lua) in MineOS, with the 256 colours
- [OCIF.lua](https://github.com/IgorTimofeev/Image/blob/375c225e0d8141722d45c55a65b7fb5a486ab30a/OCIF.lua), an older separate library for 5 and 6
- [OCIF.java](https://github.com/IgorTimofeev/OCIFImageConverter/blob/446a88ba32a713d6f589407c56ce285d2601fa76/src/sample/OCIF.java), the writer of the converter
- [Image.cpp](https://github.com/Smok1e/OCIFEdit/blob/968fa14ee698ebfa98783968ada96f5ea8ddc015/OCIFEdit/Source/OCIF/Image.cpp) of OCIFEdit, an independent reader and writer
- [ocif.ts](https://github.com/dnrovs/ocif-js/blob/0caa70c5bd7f37e8e641d0d48be570a08f95d8b1/src/ocif.ts) of ocif-js

## Samples

The icons of the programs in [MineOS](https://github.com/IgorTimofeev/MineOS) are `.pic` files in this format.

## Original software

MineOS and its picture editor.

## Related formats

None recorded yet.

## Technical specification

Numbers of two bytes are big-endian.

**Header**

| Offset | Size | Content |
|---|---|---|
| 0 | 4 | `OCIF` |
| 4 | 1 | encoding method, 5 to 8 |
| 5 | 2 or 1 | width in cells: 2 bytes for method 5, else 1 byte (method 8: width - 1) |
| 7 or 6 | 2 or 1 | height in cells, stored in the same way |

**Method 5.** The cells follow row by row from the top left. Each cell has:

| Size | Content |
|---|---|
| 1 | background colour |
| 1 | text colour |
| 1 | transparency |
| 1 to 4 | the character in UTF-8 |

**Methods 6, 7 and 8.** Cells that have the same content are stored together. The data is a set of nested lists. Each list starts with a count; methods 7 and 8 store the count less 1.

1. Count of transparency values (1 byte). For each one: the value (1 byte), then
2. count of characters (2 bytes). For each one: the character in UTF-8, then
3. count of background colours (1 byte). For each one: the colour (1 byte), then
4. count of text colours (1 byte). For each one: the colour (1 byte), then
5. count of rows (1 byte). For each one: the row (1 byte), then
6. count of cells in this row (1 byte), then the column of each one (1 byte).

In methods 6 and 7 rows and columns count from 1, in method 8 from 0.

**Transparency.** The byte is a share of 255. MineOS treats 0 as solid; between 0 and 255 it mixes the background colour with what is on the screen; at 255 only the character is drawn.

**Colours.** A colour is a number in a fixed table of 256. Of these, 240 are built from 6 steps of red (0, 51, 102, 153, 204, 255), 8 of green (0, 36, 73, 109, 146, 182, 219, 255) and 5 of blue (0, 64, 128, 191, 255). The other 16 are greys from 15 to 240 in steps of 15. The table is sorted by the 24-bit value, so the greys stand between the colours; the full list is in Color.lua.

**Finer pictures.** The converter gets more points than cells with special characters: a half block gives 1 x 2 points per cell, a Braille character 2 x 4.

## Open questions and notes

- The older separate library writes a file with method 5 wrongly: it stores width and height in one byte each, but reads two. The history of MineOS has a change named "Fixed OCIF5 saving" from March 2021.
- The converter's text says that the screen of the mod has 160 x 50 cells, and that Braille characters raise this to 320 x 200 points.

## Sources

- Date: [history of the older library](https://github.com/IgorTimofeev/Image/commits/master)
- [Image.lua](https://github.com/IgorTimofeev/MineOS/blob/f47c7fcf29e65f0ac27363dde3f79dae7c24395b/Libraries/Image.lua)
- [Color.lua](https://github.com/IgorTimofeev/MineOS/blob/f47c7fcf29e65f0ac27363dde3f79dae7c24395b/Libraries/Color.lua)
- [OCIF.lua](https://github.com/IgorTimofeev/Image/blob/375c225e0d8141722d45c55a65b7fb5a486ab30a/OCIF.lua)
- [OCIF.java](https://github.com/IgorTimofeev/OCIFImageConverter/blob/446a88ba32a713d6f589407c56ce285d2601fa76/src/sample/OCIF.java)
- [Image.cpp](https://github.com/Smok1e/OCIFEdit/blob/968fa14ee698ebfa98783968ada96f5ea8ddc015/OCIFEdit/Source/OCIF/Image.cpp)
- [ocif.ts](https://github.com/dnrovs/ocif-js/blob/0caa70c5bd7f37e8e641d0d48be570a08f95d8b1/src/ocif.ts)
