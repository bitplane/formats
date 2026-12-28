---
id: anet-n4-n7-sliced
name: "Anet N4 and N7 sliced model"
also_known_as: [".n4", ".n7"]
kinds: ["raster"]
extensions: ["n4", "n7"]
mime_types: []
platforms: []
developers: ["Anet"]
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

# Anet N4 and N7 sliced model

The print files of the resin 3D printers Anet N4 and N7. Like other files of this group it holds one black and white picture per layer, plus the times and movements of the print. The layout is taken over from version 3 of the job file (`.b9j`) of another printer, the B9Creator.

## How to recognise it

The file starts with 00 00 00 02 00 33: a length of two bytes and the text "3" with 16 bits per character, high byte first. The ending tells the two printers apart.

## Versions and variants

| Ending | Printer | Pixels |
|---|---|---|
| `n4` | Anet N4 | 1440 × 2560 |
| `n7` | Anet N7 | 2560 × 1600 |

A reader's comment calls the layout version 3 of the `.b9j` file.

## What opens it

| Program | What it does |
|---|---|
| [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md) (C#) | reads and writes both |

This comes from the tool's own source, documentation or format list. No files have been opened to test it.

## Documentation

- [AnetFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/AnetFile.cs): the reader and writer in UVtools, with comments

## Samples

None recorded yet.

## Original software

- [N4 Firmware Update & Slicing Software V1.09](https://archive.org/details/n-4-firware-update-slicing-software-v-1.09), the program Alprint for the N4 and N7, by the description of the item, with new firmware for the N4

It was not opened for this page.

## Related formats

- [Chitubox sliced model (CTB, CBDDLP)](../c/chitubox-ctb-cbddlp.md): the same kind of file for other printers

## Technical specification

All numbers are stored high byte first. A text is a length in bytes (32 bits) followed by characters of 16 bits.

| Field | Type |
|---|---|
| version, "3" | text |
| name | text |
| description | text; the reader's comment says that the N4 with firmware 1.65 crashes when it is not empty |
| pixel size in mm | 64-bit float |
| layer height in mm | 64-bit float |
| number of base layers, number of filled base layers | 2 × 32 bits |
| exposure and bottom exposure in seconds | 2 × 32 bits |
| number of bottom layers | 32 bits |
| lift speed in mm/s, lift height in mm | 2 × 32 bits |
| preview width and height, normally 260 × 140 | 2 × 32 bits |
| size of the preview in bytes, normally 72866 | 32 bits |
| preview | a BMP file: 66 bytes of header, then pixels of 16 bits (5 red, 6 green, 5 blue) |
| volume in microlitres | 64-bit float |
| print time in seconds | 32 bits |
| number of layers | 32 bits |

Then the layers follow, and at the end four zero bytes.

**A layer** starts with six 32-bit numbers: the count of white pixels; left, top, right and bottom edge of the used part; and the number of bits of picture data. The data takes that many bits, rounded up to whole bytes.

The bits are taken from each byte starting with the lowest. The numbers that they form have their highest bit first:

- 16 bits width, 16 bits height;
- 1 bit colour of the first pixel, 1 is white;
- then runs, one after the other: 5 bits *n*, then *n* + 1 bits with the length of the run. After each run the colour changes.

The runs go on over the ends of the rows. Pixels are only black or white.

## Open questions and notes

- The header of the BMP preview has some wrong values in the files of the original program, according to the reader's comments.
- No second reader has been compared.
- The `.b9j` file of the B9Creator itself has no page yet.

## Sources

- Date: no source
- [UVtools](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/README.md): list of supported printers, and the source file named above
- [AnetFile.cs](https://github.com/sn4k3/UVtools/blob/4eb28698ad397d59f911b93c8e1d9e914ee6a0cf/UVtools.Core/FileFormats/AnetFile.cs)
