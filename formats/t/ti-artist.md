---
id: ti-artist
name: "TI Artist picture"
also_known_as: ["TI-Artist"]
kinds: ["raster"]
extensions: ["tiap", "tiac", "tiam"]
mime_types: []
platforms: ["TI-99/4A"]
developers: []
first_released: ">=1981"
date_basis: "sourced limit: the year the computer came out"
registry_ids:
  just_solve: ""
  pronom: []
  wikidata: []
  loc: []
  dexvert: []
opened_by: "open tool"
status: researched
needs: ["date", "original software"]
---

# TI Artist picture

The picture of the paint program TI Artist for the home computer TI-99/4A: 256 × 192 pixels, stored as the two tables of the computer's video chip. Other programs for the computer use it too.

## How to recognise it

There are two files with the same name, one ending in `_P` (pattern) and one in `_C` (colour), each with 6,144 bytes. On other computers a header of 128 bytes often stands in front: one kind starts with a byte 7 and `TIFILES`, the other (V9T9) with the file's name. Convert9918 also takes the endings `.tiap`, `.tiac` and `.tiam`.

## Versions and variants

| Version | What changed | Source |
|---|---|---|
| Two files | pattern and colour | [Ninerpedia](https://ninerpedia.org/wiki/Graphic_file_formats) |
| Only `_P` | one colour: black on white | [Convert9918](https://github.com/tursilion/convert9918/blob/edbdf0f978d93ad4493e0a91ac1380752e8a082c/main.cpp) |
| With a third file `_M` | extra data: 16 colours (32 bytes) or 16 colours for every line (6,144 bytes) for the newer chip F18A, or a second picture in large pixels (2,048 bytes) | as above |
| Packed | both files as runs | as above |

## What opens it

| Program | What it does |
|---|---|
| [Convert9918](https://github.com/tursilion/convert9918) | reads and writes it; it doesn't read the third file with 2,048 bytes |
| [RetroVDP Studio](https://github.com/CiscoGarciaFL/retrovdp-studio) | reads it with the third file; its repository has a file with instructions for AI helpers (`AGENTS.md`) |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats): the two files
- [Convert9918: `main.cpp`](https://github.com/tursilion/convert9918/blob/edbdf0f978d93ad4493e0a91ac1380752e8a082c/main.cpp): the headers, the packed kind and the third file

## Samples

- [TOSEC collection for the TI-99/4A](https://archive.org/details/Texas_Instruments_TI-99_4a_TOSEC_2012_04_23): Tigercub disks with TI-Artist pictures, for example numbers 1202 to 1204 and 1211 to 1213

## Original software

The program itself was not found. TI Artist was looked for in the titles and the full text of archive.org and in the list of the TOSEC collection.

- [TI Artist Plus, manual](https://archive.org/details/inscebot-ti-artist-plus-manual): 1989, by Inscebot

## Related formats

- [MSX BASIC graphics](../m/msx-basic-graphics.md): MSX computers have the same video chip
- [MyArt picture (Geneve 9640)](../m/myart-geneve.md): a painting program for the successor of this computer

## Technical specification

Both files are copies of tables of the video chip TMS9918A in its bitmap mode. A table has 6,144 bytes for 768 squares of 8 × 8 pixels: 32 across, 24 down, row after row from the top left. A square has 8 bytes, one for each line from the top.

- `_P`: one bit for each pixel, the top bit is the left one.
- `_C`: for the same 8 pixels the colour of the set bits in the high half and the colour of the clear bits in the low half. The colours are the 15 fixed ones of the chip; 0 lets the background through.

**Packed kind.** A byte with the top bit set gives a count in its other 7 bits, and the next byte is repeated that often. Without the top bit, that many bytes follow as they are. Nothing is added to the count. Nothing in the file tells that it is packed; Convert9918 has to be told.

**Header `TIFILES`.** Byte 7, `TIFILES`, then the number of sectors of 256 bytes in 2 bytes, high byte first (24 for a picture), then the kind of file.

## Open questions and notes

- Convert9918 says that the `_M` file is never packed.

## Sources

- Date: [Wikipedia: TI-99/4A](https://en.wikipedia.org/wiki/TI-99/4A)
- [Ninerpedia: graphic file formats](https://ninerpedia.org/wiki/Graphic_file_formats)
- [Convert9918: `main.cpp`](https://github.com/tursilion/convert9918/blob/edbdf0f978d93ad4493e0a91ac1380752e8a082c/main.cpp)
